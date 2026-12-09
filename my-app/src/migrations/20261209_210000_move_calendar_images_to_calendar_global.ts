import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

// カレンダー画像を「フリースクール > スケジュール」から、独立したグローバル「カレンダー」(calendar) に移す。
// 登録済みの画像は新しいテーブルへ引き継ぎ、古いテーブルを削除する。何度流しても同じ結果になる書き方にしている
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "calendar" (
      "id" serial PRIMARY KEY NOT NULL,
      "updated_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone
    );

    CREATE TABLE IF NOT EXISTS "calendar_images" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "month" timestamp(3) with time zone NOT NULL,
      "image_id" integer NOT NULL
    );

    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'calendar_images_parent_id_fk') THEN
        ALTER TABLE "calendar_images" ADD CONSTRAINT "calendar_images_parent_id_fk"
          FOREIGN KEY ("_parent_id") REFERENCES "public"."calendar"("id") ON DELETE cascade ON UPDATE no action;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'calendar_images_image_id_media_id_fk') THEN
        ALTER TABLE "calendar_images" ADD CONSTRAINT "calendar_images_image_id_media_id_fk"
          FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
      END IF;
    END
    $$;

    CREATE INDEX IF NOT EXISTS "calendar_images_order_idx" ON "calendar_images" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "calendar_images_parent_id_idx" ON "calendar_images" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "calendar_images_image_idx" ON "calendar_images" USING btree ("image_id");

    -- 古いテーブルに登録済みの画像を引き継ぐ
    DO $$
    DECLARE
      parent integer;
    BEGIN
      IF to_regclass('public.freeschool_schedule_calendar_images') IS NOT NULL
         AND EXISTS (SELECT 1 FROM "freeschool_schedule_calendar_images")
         AND NOT EXISTS (SELECT 1 FROM "calendar_images") THEN
        SELECT "id" INTO parent FROM "calendar" ORDER BY "id" LIMIT 1;
        IF parent IS NULL THEN
          INSERT INTO "calendar" ("updated_at", "created_at") VALUES (now(), now()) RETURNING "id" INTO parent;
        END IF;
        INSERT INTO "calendar_images" ("_order", "_parent_id", "id", "month", "image_id")
          SELECT "_order", parent, "id", "month", "image_id"
          FROM "freeschool_schedule_calendar_images"
          WHERE "month" IS NOT NULL AND "image_id" IS NOT NULL;
      END IF;
    END
    $$;

    DROP TABLE IF EXISTS "freeschool_schedule_calendar_images" CASCADE;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "calendar_images" CASCADE;
    DROP TABLE IF EXISTS "calendar" CASCADE;
  `)
}
