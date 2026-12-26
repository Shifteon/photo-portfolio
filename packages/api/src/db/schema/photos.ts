import { pgTable, bigint, text, real, pgPolicy } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const photos = pgTable.withRLS(
  "photos",
  {
    id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity(),
    title: text().notNull(),
    storagePath: text("storage_path"),
    width: bigint({ mode: "number" }),
    height: bigint({ mode: "number" }),
    aspectRatio: real("aspect_ratio"),
    thumbnailPath: text("thumbnail_path"),
  },
  () => [
    pgPolicy("Enable read access for all users", {
      for: "select",
      using: sql`true`,
    }),
    pgPolicy("Enable write access for authenticated users", {
      for: "all",
      to: "authenticated",
      using: sql`true`,
      withCheck: sql`true`,
    }),
  ],
);
