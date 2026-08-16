"use server";

import { CreatePoemRequest } from "@portfolio/types";
import { createPoem, CreatePoemResponse } from "@portfolio/api";

export const createPoemAction = async (createPoemRequest: CreatePoemRequest): Promise<CreatePoemResponse> => {
  return createPoem(createPoemRequest);
};
