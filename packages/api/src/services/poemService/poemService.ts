import { CreatePoemRequest, Poem, PoemSchema } from "@portfolio/types";
import { getSupabaseClient } from "../../utils/getSupabaseClient";
import { transformSnakeCaseToCamelCase } from "../../utils/objectKeyTransforms";
import { flattenObject } from "../../utils/flattenObject";
import { createWriting, deleteWriting, WRITING_TABLE_NAME } from "./writingService";

interface PoemSuccessResponse {
  success: true;
  poem: Poem;
}

interface PoemErrorResponse {
  success: false;
}

export type CreatePoemResponse = PoemSuccessResponse | PoemErrorResponse;
export type GetPoemResponse = CreatePoemResponse;
export type ListPoemResponse =
  | {
    success: true;
    poems: Poem[];
  }
  | PoemErrorResponse;
export type DeletePoemResponse = {
  success: boolean;
};

const POEM_TABLE_NAME = "poems";

export const createPoem = async (
  createPoemRequest: CreatePoemRequest,
): Promise<CreatePoemResponse> => {
  const { title, slug, content, photoId, date } = createPoemRequest;

  try {
    const supabaseClient = getSupabaseClient();

    const writing = await createWriting({ title, slug, content, date }, supabaseClient);
    console.log("writing: ", writing);

    if (!writing) {
      console.error("Failed to get writing");
      return {
        success: false,
      }
    }

    const { error } = await supabaseClient
      .from(POEM_TABLE_NAME)
      .insert({
        writing_id: writing.writingId,
        photo_id: photoId || null,
      });

    if (error) {
      console.error(error);
      return {
        success: false,
      };
    }

    const poemRequest = await getPoemBySlug(writing.slug);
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

export const getPoemBySlug = async (slug: string): Promise<GetPoemResponse> => {
  try {
    const supabaseClient = getSupabaseClient();

    const { data, error } = await supabaseClient
      .from(POEM_TABLE_NAME)
      .select(`
        *,
        ${WRITING_TABLE_NAME}!inner (
          *
        )  
      `)
      .eq("writing.slug", slug)
      .single();

    if (error) {
      console.error(error);
      return {
        success: false,
      };
    }

    const poemParseResult = PoemSchema.safeParse(
      transformSnakeCaseToCamelCase(flattenObject(data)),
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
    }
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

export const deletePoem = async (writingId: string): Promise<DeletePoemResponse> => {
  const deleteRequest = await deleteWriting(writingId);
  return {
    success: deleteRequest,
  };
}
