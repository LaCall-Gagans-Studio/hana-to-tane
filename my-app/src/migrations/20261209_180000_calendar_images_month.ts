import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

// カレンダー画像を「タイトル」から「対象月（年月）」に変える。何度流しても同じ結果になる書き方にしている
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "freeschool_schedule_calendar_images" ADD COLUMN IF NOT EXISTS "month" timestamp(3) with time zone;

    -- 既に登録済みの「N月」タイトルは 2026 年の N 月として引き継ぐ
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'freeschool_schedule_calendar_images' AND column_name = 'title'
      ) THEN
        UPDATE "freeschool_schedule_calendar_images"
          SET "month" = make_timestamptz(2026, substring("title" from '^(\d{1,2})月')::int, 1, 12, 0, 0, 'UTC')
          WHERE "month" IS NULL AND "title" ~ '^\d{1,2}月';
      END IF;
    END
    $$;

    -- 年月を決められない行は捨てずに、登録日の月にしておく
    UPDATE "freeschool_schedule_calendar_images" SET "month" = date_trunc('month', now()) WHERE "month" IS NULL;

    ALTER TABLE "freeschool_schedule_calendar_images" ALTER COLUMN "month" SET NOT NULL;
    ALTER TABLE "freeschool_schedule_calendar_images" DROP COLUMN IF EXISTS "title";
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "freeschool_schedule_calendar_images" ADD COLUMN IF NOT EXISTS "title" varchar;
    ALTER TABLE "freeschool_schedule_calendar_images" DROP COLUMN IF EXISTS "month";
  `)
}
