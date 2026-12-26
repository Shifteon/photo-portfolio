ALTER TABLE "poems" DROP CONSTRAINT "poems_photo_id_fkey1";--> statement-breakpoint
ALTER TABLE "poems" DROP CONSTRAINT "poems_writing_id_fkey";--> statement-breakpoint
DROP TABLE "writing";--> statement-breakpoint
ALTER TABLE "poems" DROP CONSTRAINT "poems_pkey1";--> statement-breakpoint
ALTER TABLE "poems" ADD COLUMN "id" uuid DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "poems" ADD COLUMN "title" text NOT NULL;--> statement-breakpoint
ALTER TABLE "poems" ADD COLUMN "slug" text NOT NULL;--> statement-breakpoint
ALTER TABLE "poems" ADD COLUMN "content" text NOT NULL;--> statement-breakpoint
ALTER TABLE "poems" ADD COLUMN "date" date NOT NULL;--> statement-breakpoint
ALTER TABLE "poems" ADD COLUMN "modified_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "poems" ADD PRIMARY KEY ("id");--> statement-breakpoint
ALTER TABLE "poems" DROP COLUMN "poem_id";--> statement-breakpoint
ALTER TABLE "poems" DROP COLUMN "writing_id";--> statement-breakpoint
ALTER TABLE "poems" ADD CONSTRAINT "poems_slug_key" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "poems" ADD CONSTRAINT "poems_photo_id_fkey" FOREIGN KEY ("photo_id") REFERENCES "photos"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
CREATE POLICY "Enable read access for all users" ON "poems" AS PERMISSIVE FOR SELECT TO public USING (true);