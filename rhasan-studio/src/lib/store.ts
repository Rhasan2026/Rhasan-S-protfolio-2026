// ── RhasanStudio data models (mirrors prisma/schema.prisma) ────────────────
// Production: PostgreSQL via Prisma ORM (see prisma/schema.prisma + Supabase).
// Sandbox/preview: file-backed store so every form works without a DB server.
//
// Hardening notes (Security Reviewer):
// - writes are atomic (tmp file + rename) so a crash can never leave a torn file
// - a per-file write mutex serializes read-modify-write cycles (no lost records)
// - a corrupt store file surfaces as an error instead of silently resetting
// - each store is capped (MAX_RECORDS) so abuse cannot grow files unboundedly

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

/** Refuse inserts beyond this per-store cap — leads belong in PostgreSQL. */
const MAX_RECORDS = 500;

type Record_ = Record<string, unknown> & { id: string; createdAt: string };

class StoreFullError extends Error {
  constructor() {
    super("Store capacity reached — persist to PostgreSQL.");
    this.name = "StoreFullError";
  }
}

async function read(file: string): Promise<Record_[]> {
  let raw: string;
  try {
    raw = await fs.readFile(file, "utf-8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Store root is not an array.");
    return parsed as Record_[];
  } catch {
    // Corrupt store: fail loudly rather than silently erasing history on next write.
    throw new Error("Data store file is corrupt; refusing to overwrite.");
  }
}

/** Serialize read-modify-write per file so concurrent actions never drop rows. */
const locks = new Map<string, Promise<unknown>>();

function withLock<T>(file: string, fn: () => Promise<T>): Promise<T> {
  const prev = locks.get(file) ?? Promise.resolve();
  const next = prev.then(fn, fn);
  locks.set(
    file,
    next.catch(() => undefined)
  );
  return next;
}

async function write(file: string, rows: Record_[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(rows, null, 2), "utf-8");
  await fs.rename(tmp, file); // atomic on POSIX
}

function recordId() {
  return crypto.randomUUID();
}

async function insert(file: string, row: Omit<Record_, "id" | "createdAt">) {
  return withLock(file, async () => {
    const rows = await read(file);
    if (rows.length >= MAX_RECORDS) throw new StoreFullError();
    const record: Record_ = {
      ...row,
      id: recordId(),
      createdAt: new Date().toISOString(),
    };
    rows.push(record);
    await write(file, rows);
    return record;
  });
}

export const store = {
  saveProjectQuote: (input: ProjectQuoteInput) =>
    insert(FILES.quotes, { ...input, status: "NEW" }),
  saveFreeTrial: (input: FreeTrialInput) =>
    insert(FILES.trials, { ...input, status: "PENDING" }),
  saveEbookDownload: (input: EbookDownloadInput) =>
    // `downloadedAt` mirrors the Prisma model field for 1:1 portability.
    insert(FILES.ebooks, { ...input, downloadedAt: new Date().toISOString() }),
};
