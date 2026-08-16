import { CreateWritingRequest, Writing, WritingSchema } from "@portfolio/types";
import { SupabaseClient } from "@supabase/supabase-js";
import { transformSnakeCaseToCamelCase } from "../../utils/objectKeyTransforms";
import { getSupabaseClient } from "../../utils/getSupabaseClient";

export const WRITING_TABLE_NAME = "writing";

export const createWriting = async (
  createWritingRequest: CreateWritingRequest, supabaseClient?: SupabaseClient
): Promise<Writing | null> => {
  const { title, slug, content, date } = createWritingRequest;

  if (!supabaseClient) {
    supabaseClient = getSupabaseClient();
  }

  try {
    const { data: writingData, error: writingError } = await supabaseClient
      .from(WRITING_TABLE_NAME)
      .insert({
        title: title,
        slug: slug,
        content: content,
        date: date,
      })
      .select()
      .single();

    if (writingError) {
      console.error(writingError);
      return null;
    }

    const writingParseResult = WritingSchema.safeParse(
      transformSnakeCaseToCamelCase(writingData),
    );

    if (writingParseResult.error) {
      console.error(writingParseResult.error);
      return null;
    }

    return writingParseResult.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const deleteWriting = async (writingId: string): Promise<boolean> => {
  const supabaseClient = getSupabaseClient();

  try {
    const { error } = await supabaseClient.from(WRITING_TABLE_NAME).delete().eq('writing_id', writingId);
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
