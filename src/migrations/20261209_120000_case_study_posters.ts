import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

// Case studies: a "Type" (case study or poster), and the Region field removed (HSN request, Dec 2026).
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$ BEGIN
    CREATE TYPE "public"."enum_case_studies_kind" AS ENUM('case-study', 'poster');
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$;
  ALTER TABLE "case_studies" ADD COLUMN IF NOT EXISTS "kind" "enum_case_studies_kind" DEFAULT 'case-study' NOT NULL;
  ALTER TABLE "case_studies" DROP COLUMN IF EXISTS "region";
  DROP TYPE IF EXISTS "public"."enum_case_studies_region";
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DO $$ BEGIN
    CREATE TYPE "public"."enum_case_studies_region" AS ENUM('India', 'GCC', 'International');
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$;
  ALTER TABLE "case_studies" ADD COLUMN IF NOT EXISTS "region" "enum_case_studies_region";
  ALTER TABLE "case_studies" DROP COLUMN IF EXISTS "kind";
  DROP TYPE IF EXISTS "public"."enum_case_studies_kind";
  `)
}
