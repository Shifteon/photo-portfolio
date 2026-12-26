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
import { requireAdmin } from "@/lib/auth";

export const createPoemAction = async (
  createPoemRequest: CreatePoemRequest,
): Promise<CreatePoemResponse> => {
  const user = await requireAdmin();
  const result = await createPoem(user.id, createPoemRequest);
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
  const user = await requireAdmin();
  const result = await updatePoem(user.id, id, updatePoemRequest);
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
  const user = await requireAdmin();
  const result = await deletePoem(user.id, id);
  if (result.success) {
    revalidatePath("/poems");
  }
  return result;
};
