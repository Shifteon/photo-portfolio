import { pgTable, bigint, uuid, text, timestamp, real, date, foreignKey, primaryKey, unique, pgPolicy } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const collections = pgTable.withRLS("collections", {
	name: text().notNull(),
	slug: text().primaryKey(),
	coverPhotoId: bigint("cover_photo_id", { mode: 'number' }),
	order: bigint({ mode: 'number' }),
}, (table) => [
	foreignKey({
		columns: [table.coverPhotoId],
		foreignColumns: [photos.id],
		name: "collections_cover_photo_id_fkey"
	}).onUpdate("cascade").onDelete("set null"),

	pgPolicy("Enable read access for all users", { for: "select", using: sql`true` }),
]);

export const photoCollections = pgTable.withRLS("photo_collections", {
	photoId: bigint("photo_id", { mode: 'number' }).notNull(),
	photoOrder: bigint("photo_order", { mode: 'number' }),
	collectionSlug: text("collection_slug").notNull(),
}, (table) => [
	primaryKey({ columns: [table.photoId, table.collectionSlug], name: "photo_collections_pkey"}),
	foreignKey({
		columns: [table.collectionSlug],
		foreignColumns: [collections.slug],
		name: "photo_collections_collection_slug_fkey"
	}).onUpdate("cascade").onDelete("cascade"),
	foreignKey({
		columns: [table.photoId],
		foreignColumns: [photos.id],
		name: "photo_collections_photo_id_fkey"
	}).onUpdate("cascade").onDelete("cascade"),

	pgPolicy("Enable read access for all users", { for: "select", using: sql`true` }),
]);

export const photos = pgTable.withRLS("photos", {
	id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity(),
	title: text().notNull(),
	storagePath: text("storage_path"),
	width: bigint({ mode: 'number' }),
	height: bigint({ mode: 'number' }),
	aspectRatio: real("aspect_ratio"),
	thumbnailPath: text("thumbnail_path"),
}, (table) => [

	pgPolicy("Enable read access for all users", { for: "select", using: sql`true` }),
]);

export const poems = pgTable.withRLS(
  "poems",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text().notNull(),
    slug: text().notNull(),
    content: text().notNull(),
    date: date().notNull(),
    photoId: bigint("photo_id", { mode: "number" }),
    modifiedAt: timestamp("modified_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
  },
  (table) => [
    unique("poems_slug_key").on(table.slug),
    foreignKey({
      columns: [table.photoId],
      foreignColumns: [photos.id],
      name: "poems_photo_id_fkey",
    })
      .onUpdate("cascade")
      .onDelete("set null"),
    pgPolicy("Enable read access for all users", {
      for: "select",
      using: sql`true`,
    }),
  ],
);
