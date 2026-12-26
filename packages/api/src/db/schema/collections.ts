import { pgTable, bigint, text, foreignKey, pgPolicy } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { photos } from "./photos";

export const collections = pgTable.withRLS(
  "collections",
  {
    name: text().notNull(),
    slug: text().primaryKey(),
    coverPhotoId: bigint("cover_photo_id", { mode: "number" }),
    order: bigint({ mode: "number" }),
  },
  (table) => [
    foreignKey({
      columns: [table.coverPhotoId],
      foreignColumns: [photos.id],
      name: "collections_cover_photo_id_fkey",
    })
      .onUpdate("cascade")
      .onDelete("set null"),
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
