import { z } from "zod";

export const PhotoDbSchema = z.object({
  id: z.number(),
  title: z.string(),
  storage_path: z.string(),
  thumbnail_path: z.string(),
  width: z.number(),
  height: z.number(),
  aspect_ratio: z.number(),
  photo_order: z.number().nullable().optional(),
});

export const PhotoSchema = z.object({
  id: z.number(),
  title: z.string(),
  storagePath: z.string(),
  thumbnailPath: z.string(),
  width: z.number(),
  height: z.number(),
  aspectRatio: z.number(),
  order: z.number().nullable().optional(),
});

export const PhotoTransformer = PhotoDbSchema.transform((photo) => ({
  id: photo.id,
  title: photo.title,
  storagePath: photo.storage_path,
  thumbnailPath: photo.thumbnail_path,
  width: photo.width,
  height: photo.height,
  aspectRatio: photo.aspect_ratio,
  order: photo.photo_order,
}));

const allowedFileTypes = ["image/jpg", "image/jpeg"];
const PhotoFileSchema = z
  .instanceof(File)
  .refine((val) => val.size > 0 && allowedFileTypes.includes(val.type), {
    message: "File must not be empty and must be a jpg or a jpeg",
  });

export const PhotoFormSchema = z.object({
  title: z.string(),
  file: PhotoFileSchema,
});

export const PhotoUpdateFormSchema = z.object({
  id: z.number(),
  title: z.string(),
  file: PhotoFileSchema.optional(),
});

export const PhotoDbInsertSchema = z.object({
  title: z.string(),
  storagePath: z.string(),
  thumbnailPath: z.string(),
  width: z.number(),
  height: z.number(),
  aspectRatio: z.number(),
});

export const PhotoDbUpdateSchema = PhotoDbInsertSchema.partial().extend({
  id: z.number(),
});

export type Photo = z.infer<typeof PhotoSchema>;
export type PhotoForm = z.infer<typeof PhotoFormSchema>;
export type PhotoUpdateForm = z.infer<typeof PhotoUpdateFormSchema>;
export type PhotoDbInsert = z.infer<typeof PhotoDbInsertSchema>;
export type PhotoDbUpdate = z.infer<typeof PhotoDbUpdateSchema>;
