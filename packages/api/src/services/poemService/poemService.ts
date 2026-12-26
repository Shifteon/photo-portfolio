import {
  CreatePoemRequest,
  Poem,
  UpdatePoemRequest,
} from "@portfolio/types";
import { desc, eq } from "drizzle-orm";
import { getDb, withRls } from "../../db";
import { poems } from "../../db/schema";

interface PoemSuccessResponse {
  success: true;
  poem: Poem;
}

interface PoemErrorResponse {
  success: false;
  error?: string;
}

export type CreatePoemResponse = PoemSuccessResponse | PoemErrorResponse;
export type GetPoemResponse = PoemSuccessResponse | PoemErrorResponse;
export type UpdatePoemResponse = PoemSuccessResponse | PoemErrorResponse;
export type ListPoemResponse =
  | {
      success: true;
      poems: Poem[];
    }
  | PoemErrorResponse;
export type DeletePoemResponse = {
  success: boolean;
};

export const createPoem = async (
  userId: string,
  createPoemRequest: CreatePoemRequest,
): Promise<CreatePoemResponse> => {
  try {
    const poem = await withRls(userId, async (tx) => {
      const [inserted] = await tx
        .insert(poems)
        .values({
          title: createPoemRequest.title,
          slug: createPoemRequest.slug,
          content: createPoemRequest.content,
          date: createPoemRequest.date,
          photoId: createPoemRequest.photoId ?? null,
        })
        .returning();
      return inserted;
    });

    if (!poem) {
      return { success: false, error: "Failed to create poem" };
    }

    return { success: true, poem };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to create poem" };
  }
};

export const getPoem = async (id: string): Promise<GetPoemResponse> => {
  try {
    const db = getDb();
    const [poem] = await db.select().from(poems).where(eq(poems.id, id));

    if (!poem) {
      return { success: false, error: "Poem not found" };
    }

    return { success: true, poem };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to fetch poem" };
  }
};

export const getPoemBySlug = async (slug: string): Promise<GetPoemResponse> => {
  try {
    const db = getDb();
    const [poem] = await db.select().from(poems).where(eq(poems.slug, slug));

    if (!poem) {
      return { success: false, error: "Poem not found" };
    }

    return { success: true, poem };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to fetch poem" };
  }
};

export const listPoems = async (): Promise<ListPoemResponse> => {
  try {
    const db = getDb();
    const rows = await db.select().from(poems).orderBy(desc(poems.date));

    return { success: true, poems: rows };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to list poems" };
  }
};

export const updatePoem = async (
  userId: string,
  id: string,
  updatePoemRequest: UpdatePoemRequest,
): Promise<UpdatePoemResponse> => {
  try {
    const poem = await withRls(userId, async (tx) => {
      const [updated] = await tx
        .update(poems)
        .set({
          ...updatePoemRequest,
          modifiedAt: new Date(),
        })
        .where(eq(poems.id, id))
        .returning();
      return updated;
    });

    if (!poem) {
      return { success: false, error: "Poem not found" };
    }

    return { success: true, poem };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to update poem" };
  }
};

export const deletePoem = async (
  userId: string,
  id: string,
): Promise<DeletePoemResponse> => {
  try {
    const deleted = await withRls(userId, async (tx) => {
      const [row] = await tx
        .delete(poems)
        .where(eq(poems.id, id))
        .returning({ id: poems.id });
      return row;
    });

    return { success: Boolean(deleted) };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
};
