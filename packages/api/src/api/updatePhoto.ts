import {
  Photo,
  PhotoDbUpdate,
  PhotoSchema,
  PhotoTransformer,
} from "@portfolio/types";
import { getSupabaseClient } from "../utils/getSupabaseClient";

export default async function updatePhoto(
  photo: PhotoDbUpdate,
): Promise<{ success: true; data: Photo } | { success: false }> {
  try {
    const supabase = getSupabaseClient();

    const updatePayload = {
      title: photo.title ?? undefined,
      storage_path: photo.storagePath ?? undefined,
      thumbnail_path: photo.thumbnailPath ?? undefined,
      width: photo.width ?? undefined,
      height: photo.height ?? undefined,
      aspect_ratio: photo.aspectRatio ?? undefined,
    };

    const { data, error } = await supabase
      .from("photos")
      .update(updatePayload)
      .eq("id", photo.id)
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
}
