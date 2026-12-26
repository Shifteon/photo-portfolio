"use server";

import { CreatePoemRequest, UpdatePoemRequest } from "@portfolio/types";
import {
  createPoem,
  CreatePoemResponse,
  deletePoem,
  DeletePoemResponse,
  updatePoem,
  UpdatePoemResponse,
} from "@portfolio/api";
import { revalidatePath } from "next/cache";

export const createPoemAction = async (
  createPoemRequest: CreatePoemRequest,
): Promise<CreatePoemResponse> => {
  const result = await createPoem(createPoemRequest);
  if (result.success) {
    revalidatePath("/poems");
  }
  return result;
};

export const updatePoemAction = async (
  id: string,
  updatePoemRequest: UpdatePoemRequest,
  previousSlug?: string,
): Promise<UpdatePoemResponse> => {
  const result = await updatePoem(id, updatePoemRequest);
  if (result.success) {
    revalidatePath("/poems");
    revalidatePath(`/poems/poem/${result.poem.slug}`);
    if (previousSlug && previousSlug !== result.poem.slug) {
      revalidatePath(`/poems/poem/${previousSlug}`);
    }
  }
  return result;
};

export const deletePoemAction = async (
  id: string,
): Promise<DeletePoemResponse> => {
  const result = await deletePoem(id);
  if (result.success) {
    revalidatePath("/poems");
  }
  return result;
};
