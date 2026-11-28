/*
# Create cv_submissions table (CV builder review requests)

1. New Tables
- `cv_submissions`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `full_name` (text, not null) — name the learner typed in the CV builder
  - `email` (text, nullable) — optional contact email
  - `phone` (text, nullable) — optional contact phone (WhatsApp)
  - `cv_data` (jsonb, not null, default '{}') — the full CV content as entered (education, experience, languages, skills, etc.) so the team can review the actual CV
  - `created_at` (timestamptz, not null, default now())

2. Security
- Enable RLS on `cv_submissions`.
- This is a single-tenant, no-auth lead table (same model as `join_us_submissions`): the public site writes requests, nobody reads them through the Data API.
- Grant INSERT only to `anon` + `authenticated`; add an INSERT-only policy. No SELECT/UPDATE/DELETE policies, so submitted CVs cannot be read or modified through the public API.

3. Notes
- Write-only table: staff review submissions via the database/service role, not the public API.
- Safe to re-run: uses IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS cv_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text,
  phone text,
  cv_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE cv_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON cv_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_cv_submissions" ON cv_submissions;
CREATE POLICY "anon_insert_cv_submissions"
ON cv_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (true);
