-- CreateTable
CREATE TABLE "Solution" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "keyword" TEXT NOT NULL,
    "h1" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "intro" TEXT NOT NULL,
    "sections" JSONB NOT NULL,
    "faqs" JSONB NOT NULL,
    "primaryCta" JSONB NOT NULL,
    "services" JSONB NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Solution_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ebook" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT NOT NULL,
    "toc" JSONB NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Ebook_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Solution_slug_key" ON "Solution"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Ebook_slug_key" ON "Ebook"("slug");

-- CreateIndex
CREATE INDEX "EbookDownload_email_idx" ON "EbookDownload"("email");

-- CreateIndex
CREATE INDEX "EbookDownload_ebookSlug_idx" ON "EbookDownload"("ebookSlug");

-- CreateIndex
CREATE INDEX "EbookDownload_downloadedAt_idx" ON "EbookDownload"("downloadedAt");

-- CreateIndex
CREATE INDEX "FreeTrialImage_email_idx" ON "FreeTrialImage"("email");

-- CreateIndex
CREATE INDEX "FreeTrialImage_status_idx" ON "FreeTrialImage"("status");

-- CreateIndex
CREATE INDEX "FreeTrialImage_createdAt_idx" ON "FreeTrialImage"("createdAt");

-- CreateIndex
CREATE INDEX "ProjectQuote_email_idx" ON "ProjectQuote"("email");

-- CreateIndex
CREATE INDEX "ProjectQuote_status_idx" ON "ProjectQuote"("status");

-- CreateIndex
CREATE INDEX "ProjectQuote_createdAt_idx" ON "ProjectQuote"("createdAt");

-- Enable Row Level Security on the new catalog tables (Supabase baseline;
-- see 20261225074342_enable_rls). App access via Prisma `postgres` role
-- (BYPASSRLS) is unaffected. No policies = anon/authenticated get 0 rows.
ALTER TABLE "Solution" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Ebook" ENABLE ROW LEVEL SECURITY;
