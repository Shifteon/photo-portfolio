import {
  PhotoDbInsertSchema,
  PhotoDbInsert,
  Photo,
  PhotoTransformer,
} from "@portfolio/types";
import { getSupabaseClient } from "./getSupabaseClient";

export const insertPhoto = async (
  photo: PhotoDbInsert,
): Promise<{ success: true; data: Photo } | { success: false }> => {
  try {
    const supabase = getSupabaseClient();

    const { data, error } = await supabase
      .from("photos")
      .insert({
        title: photo.title,
        storage_path: photo.storagePath,
        thumbnail_path: photo.thumbnailPath,
        width: photo.width,
        height: photo.height,
        aspect_ratio: photo.aspectRatio,
      })
      .select()
      .single();

    if (error) {
      console.error(error);
      return { success: false };
    }

    const photoData = PhotoTransformer.safeParse(data);

    if (!photoData.success) {
      console.error(photoData.error);
      return { success: false };
    }

    return { success: true, data: photoData.data };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
};
