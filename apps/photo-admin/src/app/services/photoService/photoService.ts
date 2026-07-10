import { uploadFile } from "../storageService";
import { PhotoForm } from "@portfolio/types";
import { resizeImage, getPhotoDimensions } from "./imageUtils";

const PHOTO_WIDTH = 3840; // 4k
export const THUMBNAIL_WIDTH = 800;

type ProcessAndUploadImageData = {
  storagePath: string;
  thumbnailPath: string;
  width: number;
  height: number;
  aspectRatio: number;
};

export type ProcessAndUploadImageError = {
  type: "STORAGE_UPLOAD_FAILED";
  message: string;
};

export type ProcessAndUploadImageResult =
  | {
      success: true;
      data: ProcessAndUploadImageData;
    }
  | {
      success: false;
      error: ProcessAndUploadImageError;
    };

export const processAndUploadImage = async (
  photo: PhotoForm,
): Promise<ProcessAndUploadImageResult> => {
  try {
    const arrayBuffer = await photo.file.arrayBuffer();
    const contentType = photo.file.type;

    const resizedImage = await resizeImage(arrayBuffer, PHOTO_WIDTH);
    const thumbnailImage = await resizeImage(arrayBuffer, THUMBNAIL_WIDTH);

    const fileName =
      photo.title.replace(/\s/g, "_") + "." + photo.file.name.split(".").pop();
    const thumbnailFileName =
      photo.title.replace(/\s/g, "_") +
      "_thumbnail." +
      photo.file.name.split(".").pop();

    const storagePath = await uploadFile(resizedImage, fileName, contentType);
    const thumbnailPath = await uploadFile(
      thumbnailImage,
      thumbnailFileName,
      contentType,
    );

    const dimensions = await getPhotoDimensions(resizedImage);
    const aspectRatio = Number(
      Number(dimensions.width / dimensions.height).toFixed(2),
    );

    return {
      success: true,
      data: {
        storagePath,
        thumbnailPath,
        width: dimensions.width,
        height: dimensions.height,
        aspectRatio,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: {
        type: "STORAGE_UPLOAD_FAILED",
        message: "",
      },
    };
  }
};
