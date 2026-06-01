'use server';

import { Photo, PhotoDbInsertSchema, PhotoFormSchema, PhotoSchema, PhotoUpdateForm, PhotoUpdateFormSchema } from "@portfolio/types";
import { insertPhoto, getPhoto, updatePhotoRecord } from "@portfolio/api";
import { revalidatePath } from "next/cache";
import { processAndUploadImage } from "../services/photoService";
import { convertStoragePathToFileName, deleteFile } from "../services/storageService";

export type ActionState = {
  success: boolean;
  status: number;
  message?: string;
  errors?: any;
  data?: any;
};

export const createPhoto = async (prevState: ActionState | null, formData: FormData): Promise<ActionState> => {
  try {
    const parsed = PhotoFormSchema.safeParse({
      title: formData.get("title"),
      file: formData.get("file"),
    });

    if (!parsed.success) {
      return {
        success: false,
        status: 400,
        message: 'Invalid form data',
        errors: parsed.error.flatten().fieldErrors,
      };
    }

    const validPhoto = parsed.data;

    const processAndUploadImageResult = await processAndUploadImage(validPhoto);

    if (!processAndUploadImageResult.success) {
      return {
        success: false,
        status: 500,
        message: "Failed to upload photo",
      };
    }

    const {
      storagePath,
      thumbnailPath,
      width,
      height,
      aspectRatio,
    } = processAndUploadImageResult.data;

    const photoToInsert = PhotoDbInsertSchema.parse({
      title: validPhoto.title,
      storagePath,
      thumbnailPath,
      width,
      height,
      aspectRatio,
    });

    const { photoData, error } = await insertPhoto(photoToInsert);

    if (error) {
      console.log(error);
      return {
        success: false,
        status: 500,
        message: 'Database insertion failed',
        errors: error,
      };
    }

    revalidatePath("/");

    return {
      success: true,
      status: 200,
      message: 'Photo uploaded successfully',
      data: photoData,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: 500,
      message: 'An unexpected error occurred',
      errors: error,
    };
  }
};

const executePhotoUpdate = async (newPhoto: PhotoUpdateForm, oldPhoto: Photo) => {
  if (!newPhoto.file) {
    return await updatePhotoRecord({ id: newPhoto.id, title: newPhoto.title });
  }

  const processAndUploadImageResult = await processAndUploadImage({ file: newPhoto.file, title: newPhoto.title });

  if (!processAndUploadImageResult.success) return false;

  const {
    storagePath,
    thumbnailPath,
    width,
    height,
    aspectRatio,
  } = processAndUploadImageResult.data;

  const updateRecordResult = await updatePhotoRecord({
    id: newPhoto.id,
    title: newPhoto.title,
    storagePath,
    thumbnailPath,
    width,
    height,
    aspectRatio,
  });

  if (!updateRecordResult) return false;

  try {
    await Promise.all([
      deleteFile(convertStoragePathToFileName(oldPhoto.storagePath)),
      deleteFile(convertStoragePathToFileName(oldPhoto.thumbnailPath)),
    ]);
  } catch (error) {
    console.warn("Failed to delete one or more files: ", oldPhoto.storagePath, oldPhoto.thumbnailPath, " Error: ", error);
  }

  return true;
}

export const updatePhoto = async (prevState: ActionState | null, formData: FormData): Promise<ActionState> => {
  try {
    const parsed = PhotoUpdateFormSchema.safeParse({
      id: Number(formData.get("id")),
      title: formData.get("title"),
      file: formData.get("file"),
    });

    if (!parsed.success) {
      return {
        success: false,
        status: 400,
        message: 'Invalid form data',
        errors: parsed.error.flatten().fieldErrors,
      };
    }

    const newPhoto = parsed.data;

    console.log("newPhoto: ", newPhoto);

    // make sure photo exists
    const currentPhotoRequest = await getPhoto(newPhoto.id);
    if (!currentPhotoRequest.ok) {
      return {
        success: false,
        status: currentPhotoRequest.status,
        message: currentPhotoRequest.status === 404 ? "Photo not found" : "Unkown error"
      }
    }
    const photoJson = await currentPhotoRequest.json();
    const parsedPhoto = PhotoSchema.safeParse(photoJson);

    if (!parsedPhoto.success) {
      return {
        success: false,
        status: 500,
        message: 'Failed to get photo',
      };
    }

    const oldPhoto = parsedPhoto.data;

    if (!newPhoto.file && oldPhoto.title === newPhoto.title) {
      return { success: true, status: 200, message: "Nothing to change" };
    }

    const success = await executePhotoUpdate(newPhoto, oldPhoto);

    if (!success) {
      return {
        success: false,
        status: 500,
        message: "Failed to perform photo update"
      };
    }

    return {
      success: true,
      status: 200
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: 500,
      message: 'An unexpected error occurred',
      errors: error,
    }
  }
};
