import {
  pgTable,
  bigint,
  uuid,
  text,
  timestamp,
  date,
  foreignKey,
  unique,
  pgPolicy,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { photos } from "./photos";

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
    pgPolicy("Enable write access for authenticated users", {
      for: "all",
      to: "authenticated",
      using: sql`true`,
      withCheck: sql`true`,
    }),
  ],
);
