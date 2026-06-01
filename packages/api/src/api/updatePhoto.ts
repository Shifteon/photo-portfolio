import { PhotoDbUpdate } from "@portfolio/types";
import { getSupabaseClient } from "../utils/getSupabaseClient";

export default async function updatePhoto(photo: PhotoDbUpdate): Promise<boolean> {
  try {
    const supabase = getSupabaseClient();

    const updatePayload = {
      title: photo.title ?? undefined,
      storage_path: photo.storagePath ?? undefined,
      thumbnail_path: photo.thumbnailPath ?? undefined,
      width: photo.width ?? undefined,
      height: photo.height ?? undefined,
      aspect_ratio: photo.aspectRatio ?? undefined,
    }

    const { error } = await supabase.from('photos').update(updatePayload).eq('id', photo.id);

    if (error) {
      console.error(error);
      return false;
    }

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}