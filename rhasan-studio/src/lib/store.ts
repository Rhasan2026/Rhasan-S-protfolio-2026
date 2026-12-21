// ── RhasanStudio data models (mirrors prisma/schema.prisma) ────────────────
// Production: PostgreSQL via Prisma ORM (see prisma/schema.prisma + Supabase).
// Sandbox/preview: file-backed store so every form works without a DB server.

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

import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILES = {
  quotes: path.join(DATA_DIR, "project-quotes.json"),
  trials: path.join(DATA_DIR, "free-trials.json"),
  ebooks: path.join(DATA_DIR, "ebook-downloads.json"),
};

type Record_ = Record<string, unknown> & { id: string; createdAt: string };

async function read(file: string): Promise<Record_[]> {
  try {
    const raw = await fs.readFile(file, "utf-8");
    return JSON.parse(raw) as Record_[];
  } catch {
    return [];
  }
}

async function write(file: string, rows: Record_[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(file, JSON.stringify(rows, null, 2), "utf-8");
}

function cuid() {
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

async function insert(file: string, row: Omit<Record_, "id" | "createdAt">) {
  const rows = await read(file);
  const record: Record_ = {
    ...row,
    id: cuid(),
    createdAt: new Date().toISOString(),
  };
  rows.push(record);
  await write(file, rows);
  return record;
}

export const store = {
  saveProjectQuote: (input: ProjectQuoteInput) =>
    insert(FILES.quotes, { ...input, status: "NEW" }),
  saveFreeTrial: (input: FreeTrialInput) =>
    insert(FILES.trials, { ...input, status: "PENDING" }),
  saveEbookDownload: (input: EbookDownloadInput) =>
    insert(FILES.ebooks, { ...input }),
};
