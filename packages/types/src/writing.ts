import z from "zod";

export const WritingSchema = z.object({
  title: z.string().min(1, {
    error: "Title must be provided",
  }),
  content: z.string().min(1, {
    error: "Poem content must be provided",
  }),
  slug: z.string().min(1, {
    error: "Slug must be provided",
  }),
  date: z.coerce.date({
    error: "Date must be provided"
  }),
  writingId: z.string(),
  modifiedAt: z.coerce.date(),
})

export type Writing = z.infer<typeof WritingSchema>;

export const CreateWritingSchema = WritingSchema.pick({
  title: true,
  content: true,
  slug: true,
  date: true,
});

export type CreateWritingRequest = z.infer<typeof CreateWritingSchema>;
