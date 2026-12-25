// ── RhasanStudio data access (Prisma) ───────────────────────────────────────
// Supabase PostgreSQL: runtime queries go through DATABASE_URL (transaction
// pooler, pgbouncer=true); migrations use DIRECT_URL (session pooler) — see
// prisma/schema.prisma. Replaces the previous JSON-file store, which lost
// leads on ephemeral / serverless filesystems. Models mirror the schema 1:1.

import { getPrisma } from "@/lib/prisma";

export type ProjectQuoteInput = {
  clientName: string;
  email: string;
  whatsapp?: string;
  serviceTier: string;
  selectedModules: string[];
  estimatedBudget: number;
  timelineWeeks: number;
  projectBrief: string;
};

export type FreeTrialInput = {
  clientName: string;
  email: string;
  serviceCategory: string;
  sampleLink?: string;
  instructions: string;
};

export type EbookDownloadInput = {
  email: string;
  ebookSlug: string;
};

/** Refuse inserts beyond this per-store cap — leads belong in a managed DB/admin UI. */
const MAX_RECORDS = 500;

class StoreFullError extends Error {
  constructor() {
    super("Store capacity reached.");
    this.name = "StoreFullError";
  }
}

/**
 * Abuse guard, not a hard consistency invariant: two concurrent requests at
 * the cap boundary could both pass the count check. That is acceptable here
 * (the cap exists to stop unbounded growth, not to bill by the row), and
 * avoids serializing every write through the datastore.
 */
function assertCapacity(count: number) {
  if (count >= MAX_RECORDS) throw new StoreFullError();
}

export const store = {
  async saveProjectQuote(input: ProjectQuoteInput) {
    const db = await getPrisma();
    assertCapacity(await db.projectQuote.count());
    return db.projectQuote.create({
      data: {
        clientName: input.clientName,
        email: input.email,
        whatsapp: input.whatsapp ?? null,
        serviceTier: input.serviceTier,
        // String column in Prisma (SQLite has no array type): JSON-encode.
        selectedModules: JSON.stringify(input.selectedModules),
        estimatedBudget: input.estimatedBudget,
        timelineWeeks: input.timelineWeeks,
        projectBrief: input.projectBrief,
        status: "NEW",
      },
    });
  },

  async saveFreeTrial(input: FreeTrialInput) {
    const db = await getPrisma();
    assertCapacity(await db.freeTrialImage.count());
    return db.freeTrialImage.create({
      data: {
        clientName: input.clientName,
        email: input.email,
        serviceCategory: input.serviceCategory,
        sampleLink: input.sampleLink ?? null,
        instructions: input.instructions,
        status: "PENDING",
      },
    });
  },

  async saveEbookDownload(input: EbookDownloadInput) {
    const db = await getPrisma();
    assertCapacity(await db.ebookDownload.count());
    return db.ebookDownload.create({
      data: { email: input.email, ebookSlug: input.ebookSlug },
    });
  },
};
