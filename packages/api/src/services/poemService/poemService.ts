import { CreatePoemRequest, CreateWritingRequest, Poem, PoemSchema, Writing, WritingSchema } from "@portfolio/types";
import { getSupabaseClient } from "../../utils/getSupabaseClient";
import { transformSnakeCaseToCamelCase } from "../../utils/objectKeyTransforms";
import { SupabaseClient } from "@supabase/supabase-js";
import { flattenObject } from "../../utils/flattenObject";

interface PoemSuccessResponse {
  success: true;
  poem: Poem;
}

interface PoemErrorResponse {
  success: false;
}

type CreatePoemResponse = PoemSuccessResponse | PoemErrorResponse;
type GetPoemResponse = CreatePoemResponse;
type ListPoemResponse =
  | {
    success: true;
    poems: Poem[];
  }
  | PoemErrorResponse;

const POEM_TABLE_NAME = "poems";
const WRITING_TABLE_NAME = "writing";

const createWriting = async (
  createWritingRequest: CreateWritingRequest, supabaseClient: SupabaseClient
): Promise<Writing | null> => {
  const { title, slug, content, date } = createWritingRequest;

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

export const createPoem = async (
  createPoemRequest: CreatePoemRequest,
): Promise<CreatePoemResponse> => {
  const { title, slug, content, photoId, date } = createPoemRequest;

  try {
    const supabaseClient = getSupabaseClient();

    const writing = await createWriting({ title, slug, content, date }, supabaseClient);

    if (!writing) {
      return {
        success: false,
      }
    }

    const { data, error } = await supabaseClient
      .from(POEM_TABLE_NAME)
      .insert({
        writing_id: writing.writingId,
        photo_id: photoId || null,
      })
      .select()
      .single();

    if (error || !data.id) {
      console.error(error);
      return {
        success: false,
      };
    }

    const poemRequest = await getPoem(data.id);
    // TODO: handle this better
    if (!poemRequest.success) {
      return {
        success: false,
      }
    }

    return {
      success: true,
      poem: poemRequest.poem,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
    };
  }
};

export const getPoem = async (poemId: string): Promise<GetPoemResponse> => {
  try {
    const supabaseClient = getSupabaseClient();

    const { data: dbPoem, error } = await supabaseClient
      .from(POEM_TABLE_NAME)
      .select(`
        *,
        ${WRITING_TABLE_NAME} (
          *
        )  
      `)
      .eq("id", poemId)
      .single();

    if (error) {
      console.error(error);
      return {
        success: false,
      };
    }

    const poemParseResult = PoemSchema.safeParse(
      transformSnakeCaseToCamelCase(flattenObject(dbPoem)),
    );
    if (poemParseResult.error) {
      return {
        success: false,
      };
    }

    return {
      success: true,
      poem: poemParseResult.data,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
    };
  }
};

export const listPoems = async (): Promise<ListPoemResponse> => {
  try {
    const supabaseClient = getSupabaseClient();

    const { data: dbPoems, error } = await supabaseClient
      .from(POEM_TABLE_NAME)
      .select(`
        *,
        ${WRITING_TABLE_NAME} (
          *
        )
      `);

    if (error) {
      console.error(error);
      return {
        success: false,
      };
    }

    console.log("data: ", {
      dbPoems
    });

    console.log("flattened: ", flattenObject(dbPoems[0]));

    const poems = dbPoems.map((dbPoem) => {
      return PoemSchema.parse(transformSnakeCaseToCamelCase(flattenObject(dbPoem)));
    });

    return {
      success: true,
      poems,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
    };
  }
};
