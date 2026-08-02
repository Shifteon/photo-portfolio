import z from "zod";
import { CreateWritingSchema, WritingSchema } from "./writing";

// TODO: make sure this does not accept NAN
const PhotoId = z.coerce.number().nullish();

export const PoemSchema = z.object({
  ...WritingSchema.shape,
  photoId: PhotoId,
  poemId: z.string(),
});
export type Poem = z.infer<typeof PoemSchema>;

export const CreatePoemSchema = z.object({
  ...CreateWritingSchema.shape,
  photoId: PhotoId,
})
export type CreatePoemRequest = z.infer<typeof CreatePoemSchema>;
