import {
  pgTable,
  bigint,
  text,
  foreignKey,
  primaryKey,
  pgPolicy,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { collections } from "./collections";
import { photos } from "./photos";

export const photoCollections = pgTable.withRLS(
  "photo_collections",
  {
    photoId: bigint("photo_id", { mode: "number" }).notNull(),
    photoOrder: bigint("photo_order", { mode: "number" }),
    collectionSlug: text("collection_slug").notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.photoId, table.collectionSlug],
      name: "photo_collections_pkey",
    }),
    foreignKey({
      columns: [table.collectionSlug],
      foreignColumns: [collections.slug],
      name: "photo_collections_collection_slug_fkey",
    })
      .onUpdate("cascade")
      .onDelete("cascade"),
    foreignKey({
      columns: [table.photoId],
      foreignColumns: [photos.id],
      name: "photo_collections_photo_id_fkey",
    })
      .onUpdate("cascade")
      .onDelete("cascade"),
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
