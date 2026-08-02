"use server";

import { CreatePoemSchema, Poem } from "@portfolio/types";
import { createPoem } from "@portfolio/api";

export interface CreatePoemState {
  success: boolean;
  status: number;
  data: Poem | null;
  message?: string;
  errors?: any;
}

export const createPoemAction = async (_prevState: CreatePoemState, formData: FormData): Promise<CreatePoemState> => {
  const poemParseResult = CreatePoemSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    slug: formData.get('slug'),
    date: formData.get('date'),
    photoId: formData.get('photoId'),
  });
  if (!poemParseResult.success) {
    console.error(poemParseResult.error);
    return {
      success: false,
      status: 400,
      data: null,
      message: "Invalid poem",
    }
  }
  const poem = poemParseResult.data;

  const poemInsertResult = await createPoem(poem);
  if (!poemInsertResult.success) {
    return {
      success: false,
      status: 500,
      data: null,
      message: "Failed to insert poem to DB"
    }
  }

  return {
    success: true,
    status: 201,
    data: poemInsertResult.poem,
    message: "Sucessfully inserted poem",
  };
};
