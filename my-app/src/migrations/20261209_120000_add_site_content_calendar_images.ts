import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

// 「各種リンク等」にカレンダー画像（calendarImages）を足す。何度流しても同じ結果になる書き方にしている
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "site_content_calendar_images" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "title" varchar,
      "image_id" integer NOT NULL
    );

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'site_content_calendar_images_parent_id_fk'
      ) THEN
        ALTER TABLE "site_content_calendar_images"
          ADD CONSTRAINT "site_content_calendar_images_parent_id_fk"
          FOREIGN KEY ("_parent_id") REFERENCES "public"."site_content"("id") ON DELETE cascade ON UPDATE no action;
      END IF;
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'site_content_calendar_images_image_id_media_id_fk'
      ) THEN
        ALTER TABLE "site_content_calendar_images"
          ADD CONSTRAINT "site_content_calendar_images_image_id_media_id_fk"
          FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
      END IF;
    END
    $$;

    CREATE INDEX IF NOT EXISTS "site_content_calendar_images_order_idx" ON "site_content_calendar_images" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "site_content_calendar_images_parent_id_idx" ON "site_content_calendar_images" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "site_content_calendar_images_image_idx" ON "site_content_calendar_images" USING btree ("image_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "site_content_calendar_images" CASCADE;
  `)
}
