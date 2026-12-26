import z from "zod";

export const PhotoIdSchema = z.preprocess((val) => {
  if (val === "" || val === undefined || val === null) return null;
  const num = Number(val);
  return Number.isNaN(num) ? val : num;
}, z.number().int().positive().nullable());

export const PoemSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, { error: "Title must be provided" }),
  slug: z.string().min(1, { error: "Slug must be provided" }),
  content: z.string().min(1, { error: "Content must be provided" }),
  date: z.string().min(1, { error: "Date must be provided" }),
  photoId: PhotoIdSchema,
  modifiedAt: z.coerce.date(),
});
export type Poem = z.infer<typeof PoemSchema>;

export const CreatePoemSchema = PoemSchema.pick({
  title: true,
  slug: true,
  content: true,
  date: true,
  photoId: true,
});
export type CreatePoemRequest = z.infer<typeof CreatePoemSchema>;

export const UpdatePoemSchema = CreatePoemSchema.partial();
export type UpdatePoemRequest = z.infer<typeof UpdatePoemSchema>;
