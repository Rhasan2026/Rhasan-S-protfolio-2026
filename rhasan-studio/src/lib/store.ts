// ── RhasanStudio data store via Prisma ORM (SQLite / PostgreSQL) ───────────
// Production: Supabase / PostgreSQL. Local QA: SQLite (dev.db).
// Preserves model structures 1:1 with prisma/schema.prisma.

import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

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

const MAX_RECORDS = 500;

export class StoreFullError extends Error {
  constructor() {
    super("Store capacity reached — please contact us directly.");
    this.name = "StoreFullError";
  }
}

export const store = {
  async saveProjectQuote(input: ProjectQuoteInput) {
    const count = await prisma.projectQuote.count();
    if (count >= MAX_RECORDS) throw new StoreFullError();
    return prisma.projectQuote.create({
      data: {
        clientName: input.clientName,
        email: input.email,
        whatsapp: input.whatsapp ?? null,
        serviceTier: input.serviceTier,
        selectedModules: JSON.stringify(input.selectedModules),
        estimatedBudget: input.estimatedBudget,
        timelineWeeks: input.timelineWeeks,
        projectBrief: input.projectBrief,
        status: "NEW",
      },
    });
  },

  async saveFreeTrial(input: FreeTrialInput) {
    const count = await prisma.freeTrialImage.count();
    if (count >= MAX_RECORDS) throw new StoreFullError();
    return prisma.freeTrialImage.create({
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
    const count = await prisma.ebookDownload.count();
    if (count >= MAX_RECORDS) throw new StoreFullError();
    return prisma.ebookDownload.create({
      data: {
        email: input.email,
        ebookSlug: input.ebookSlug,
      },
    });
  },
};
