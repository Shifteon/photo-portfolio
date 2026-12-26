"use server";

import {
  Photo,
  PhotoDbInsertSchema,
  PhotoFormSchema,
  PhotoSchema,
  PhotoUpdateForm,
  PhotoUpdateFormSchema,
} from "@portfolio/types";
import { insertPhoto, getPhoto, updatePhotoRecord } from "@portfolio/api";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { processAndUploadImage } from "../services/photoService";
import {
  convertStoragePathToFileName,
  deleteFile,
} from "../services/storageService";

export type ActionState = {
  success: boolean;
  status: number;
  data: Photo | null;
  message?: string;
  errors?: any;
};

export const createPhoto = async (
  prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> => {
  try {
    await requireAdmin();
    const parsed = PhotoFormSchema.safeParse({
      title: formData.get("title"),
      file: formData.get("file"),
    });

    if (!parsed.success) {
      return {
        success: false,
        status: 400,
        message: "Invalid form data",
        errors: parsed.error.flatten().fieldErrors,
        data: null,
      };
    }

    const validPhoto = parsed.data;

    const processAndUploadImageResult = await processAndUploadImage(validPhoto);

    if (!processAndUploadImageResult.success) {
      return {
        success: false,
        status: 500,
        message: "Failed to upload photo",
        data: null,
      };
    }

    const { storagePath, thumbnailPath, width, height, aspectRatio } =
      processAndUploadImageResult.data;

    const photoToInsert = PhotoDbInsertSchema.parse({
      title: validPhoto.title,
      storagePath,
      thumbnailPath,
      width,
      height,
      aspectRatio,
    });

    const photoInsertResult = await insertPhoto(photoToInsert);

    if (!photoInsertResult.success) {
      return {
        success: false,
        status: 500,
        message: "Database insertion failed",
        data: null,
      };
    }

    revalidatePath("/");

    return {
      success: true,
      status: 200,
      message: "Photo uploaded successfully",
      data: photoInsertResult.data,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: 500,
      message: "An unexpected error occurred",
      errors: error,
      data: null,
    };
  }
};

const executePhotoUpdate = async (
  newPhoto: PhotoUpdateForm,
  oldPhoto: Photo,
): Promise<{ success: true; data: Photo } | { success: false }> => {
  if (!newPhoto.file) {
    return await updatePhotoRecord({ id: newPhoto.id, title: newPhoto.title });
  }

  const processAndUploadImageResult = await processAndUploadImage({
    file: newPhoto.file,
    title: newPhoto.title,
  });

  if (!processAndUploadImageResult.success) return { success: false };

  const { storagePath, thumbnailPath, width, height, aspectRatio } =
    processAndUploadImageResult.data;

  const updateRecordResult = await updatePhotoRecord({
    id: newPhoto.id,
    title: newPhoto.title,
    storagePath,
    thumbnailPath,
    width,
    height,
    aspectRatio,
  });

  if (!updateRecordResult.success) return { success: false };

  try {
    await Promise.all([
      deleteFile(convertStoragePathToFileName(oldPhoto.storagePath)),
      deleteFile(convertStoragePathToFileName(oldPhoto.thumbnailPath)),
    ]);
  } catch (error) {
    console.warn(
      "Failed to delete one or more files: ",
      oldPhoto.storagePath,
      oldPhoto.thumbnailPath,
      " Error: ",
      error,
    );
  }

  return { success: true, data: updateRecordResult.data };
};

export const updatePhoto = async (
  prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> => {
  try {
    await requireAdmin();
    const parsed = PhotoUpdateFormSchema.safeParse({
      id: Number(formData.get("id")),
      title: formData.get("title"),
      file: formData.get("file"),
    });

    if (!parsed.success) {
      return {
        success: false,
        status: 400,
        message: "Invalid form data",
        errors: parsed.error.flatten().fieldErrors,
        data: null,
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
        message:
          currentPhotoRequest.status === 404
            ? "Photo not found"
            : "Unkown error",
        data: null,
      };
    }
    const photoJson = await currentPhotoRequest.json();
    const parsedPhoto = PhotoSchema.safeParse(photoJson);

    if (!parsedPhoto.success) {
      return {
        success: false,
        status: 500,
        message: "Failed to get photo",
        data: null,
      };
    }

    const oldPhoto = parsedPhoto.data;

    if (!newPhoto.file && oldPhoto.title === newPhoto.title) {
      return {
        success: true,
        status: 200,
        message: "Nothing to change",
        data: null,
      };
    }

    const photoUpdateResult = await executePhotoUpdate(newPhoto, oldPhoto);

    if (!photoUpdateResult.success) {
      return {
        success: false,
        status: 500,
        message: "Failed to perform photo update",
        data: null,
      };
    }

    return {
      success: true,
      status: 200,
      data: photoUpdateResult.data,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: 500,
      message: "An unexpected error occurred",
      errors: error,
      data: null,
    };
  }
};
