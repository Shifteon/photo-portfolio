"use server";

import { CreatePoemRequest } from "@portfolio/types";
import { createPoem, CreatePoemResponse, deletePoem, DeletePoemResponse } from "@portfolio/api";

export const createPoemAction = async (createPoemRequest: CreatePoemRequest): Promise<CreatePoemResponse> => {
  return createPoem(createPoemRequest);
};

export const deletePoemAction = async (writingId: string): Promise<DeletePoemResponse> => {
  return deletePoem(writingId);
};
