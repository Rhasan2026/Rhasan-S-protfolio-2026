import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { PrismaClient } from "@prisma/client";
import { submitProjectQuote, submitFreeTrialImage, logEbookDownload } from "./actions";

const prisma = new PrismaClient();

beforeAll(async () => {
  await prisma.$connect();
  // Ensure tables exist (migration applied) and start clean.
  await prisma.projectQuote.deleteMany();
  await prisma.freeTrialImage.deleteMany();
  await prisma.ebookDownload.deleteMany();
});

afterAll(async () => {
  // Tests fill the capacity fixture; always leave the DB clean so the live
  // quote form is never left at capacity by a test run.
  await prisma.projectQuote.deleteMany();
  await prisma.freeTrialImage.deleteMany();
  await prisma.ebookDownload.deleteMany();
  await prisma.$disconnect();
});

const validQuote = {
  clientName: "Test Client",
  email: "test@example.com",
  whatsapp: "+8801234567890",
  serviceTier: "Landing Page",
  selectedModules: ["UI", "Motion"],
  estimatedBudget: 5000,
  timelineWeeks: 4,
  projectBrief: "A marketing landing page with scroll animations.",
};

describe("submitProjectQuote", () => {
  it("saves a valid quote and persists the module list as JSON", async () => {
    const res = await submitProjectQuote(validQuote);
    expect(res.ok).toBe(true);
    const rows = await prisma.projectQuote.findMany();
    expect(rows).toHaveLength(1);
    expect(rows[0].clientName).toBe("Test Client");
    expect(rows[0].status).toBe("NEW");
    expect(JSON.parse(rows[0].selectedModules)).toEqual(["UI", "Motion"]);
    expect(rows[0].whatsapp).toBe("+8801234567890");
  });

  it("rejects a too-short project brief", async () => {
    const res = await submitProjectQuote({ ...validQuote, projectBrief: "short" });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.error).toMatch(/at least 20 characters/);
  });

  it("rejects an invalid email", async () => {
    const res = await submitProjectQuote({ ...validQuote, email: "not-an-email" });
    expect(res.ok).toBe(false);
  });

  it("rejects a budget above the ceiling", async () => {
    const res = await submitProjectQuote({ ...validQuote, estimatedBudget: 2_000_000 });
    expect(res.ok).toBe(false);
  });

  it("treats empty whatsapp as null", async () => {
    await submitProjectQuote({ ...validQuote, whatsapp: "   " });
    const rows = await prisma.projectQuote.findMany({ orderBy: { createdAt: "desc" } });
    expect(rows[0].whatsapp).toBeNull();
  });
});

describe("submitFreeTrialImage", () => {
  const validTrial = {
    clientName: "Trial Person",
    email: "trial@example.com",
    serviceCategory: "RETOUCHING" as const,
    sampleLink: "https://example.com/a.png",
    instructions: "Remove the background and clean the edges.",
  };

  it("saves a valid trial", async () => {
    const res = await submitFreeTrialImage(validTrial);
    expect(res.ok).toBe(true);
    const rows = await prisma.freeTrialImage.findMany();
    expect(rows[0].serviceCategory).toBe("RETOUCHING");
    expect(rows[0].status).toBe("PENDING");
  });

  it("rejects a non-https sample link (stored-XSS surface)", async () => {
    const res = await submitFreeTrialImage({ ...validTrial, sampleLink: "javascript:alert(1)" });
    expect(res.ok).toBe(false);
  });

  it("allows omitting the sample link", async () => {
    const res = await submitFreeTrialImage({
      clientName: "No Link",
      email: "nolink@example.com",
      serviceCategory: "CLIPPING_PATH",
      instructions: "Just simple background removal please.",
    });
    expect(res.ok).toBe(true);
  });

  it("rejects a service category outside the enum", async () => {
    const res = await submitFreeTrialImage({
      ...validTrial,
      serviceCategory: "NOT_A_SERVICE",
    });
    expect(res.ok).toBe(false);
  });
});

describe("logEbookDownload", () => {
  it("logs a valid download", async () => {
    const res = await logEbookDownload({
      email: "reader@example.com",
      ebookSlug: "seo-geo-aeo-dominance",
    });
    expect(res.ok).toBe(true);
    const rows = await prisma.ebookDownload.findMany();
    expect(rows).toHaveLength(1);
    expect(rows[0].ebookSlug).toBe("seo-geo-aeo-dominance");
  });

  it("rejects an unknown ebook slug", async () => {
    const res = await logEbookDownload({
      email: "reader@example.com",
      ebookSlug: "not-a-book",
    });
    expect(res.ok).toBe(false);
  });
});

describe("capacity guard", () => {
  it("throws StoreFullError at capacity and reports ok:false for quotes", async () => {
    // Clear any rows created by earlier tests, then fill to the cap.
    await prisma.projectQuote.deleteMany();
    const batch = Array.from({ length: 500 }, (_, i) => ({
      id: `cap-${i}`,
      clientName: `Cap ${i}`,
      email: `cap${i}@example.com`,
      serviceTier: "Test",
      selectedModules: JSON.stringify([]),
      estimatedBudget: 100,
      timelineWeeks: 1,
      projectBrief: "Capacity filler row for limit testing.",
      status: "NEW",
      createdAt: new Date(),
    }));
    await prisma.projectQuote.createMany({ data: batch });
    expect(await prisma.projectQuote.count()).toBe(500);

    const res = await submitProjectQuote(validQuote);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.error).toMatch(/at capacity/i);

    // Ebook downloads must NOT be blocked by capacity (download keeps working).
    const ebookRes = await logEbookDownload({
      email: "still-reading@example.com",
      ebookSlug: "rust-threejs-web-engineering",
    });
    expect(ebookRes.ok).toBe(true);
  });
});