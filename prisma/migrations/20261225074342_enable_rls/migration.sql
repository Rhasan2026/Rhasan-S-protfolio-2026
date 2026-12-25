-- Enable Row Level Security on all public tables (Supabase security
-- baseline: tables in exposed schemas must have RLS enabled so the Data
-- API can never expose rows anonymously). No policies are created: with
-- RLS on and no policies, anon/authenticated get zero rows. The app itself
-- connects via Prisma as the `postgres` role (BYPASSRLS), so server-side
-- queries are unaffected.
ALTER TABLE "ProjectQuote" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "FreeTrialImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "EbookDownload" ENABLE ROW LEVEL SECURITY;
