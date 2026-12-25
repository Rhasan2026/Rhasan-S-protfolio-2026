import { describe, it, expect, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({
  projectQuoteCreate: vi.fn(),
  projectQuoteCount: vi.fn(),
  freeTrialCreate: vi.fn(),
  freeTrialCount: vi.fn(),
  ebookDownloadCreate: vi.fn(),
  ebookDownloadCount: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  getPrisma: async () => ({
    projectQuote: { create: mocks.projectQuoteCreate, count: mocks.projectQuoteCount },
    freeTrialImage: { create: mocks.freeTrialCreate, count: mocks.freeTrialCount },
    ebookDownload: { create: mocks.ebookDownloadCreate, count: mocks.ebookDownloadCount },
  }),
}));

import { store } from "@/lib/store";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.projectQuoteCount.mockResolvedValue(0);
  mocks.freeTrialCount.mockResolvedValue(0);
  mocks.ebookDownloadCount.mockResolvedValue(0);
});

describe("store (Prisma-backed)", () => {
  it("saves a project quote through Prisma, JSON-encoding selectedModules", async () => {
    mocks.projectQuoteCreate.mockResolvedValue({ id: "q1" });
    await store.saveProjectQuote({
      clientName: "Ada",
      email: "ada@example.com",
      serviceTier: "Growth",
      selectedModules: ["SEO", "RAG"],
      estimatedBudget: 5000,
      timelineWeeks: 6,
      projectBrief: "Build us a thing, please.",
    });
    expect(mocks.projectQuoteCreate).toHaveBeenCalledWith({
      data: expect.objectContaining({
        email: "ada@example.com",
        selectedModules: JSON.stringify(["SEO", "RAG"]),
        whatsapp: null,
        status: "NEW",
      }),
    });
  });

  it("refuses inserts beyond the per-store cap with StoreFullError", async () => {
    mocks.projectQuoteCount.mockResolvedValue(500);
    await expect(
      store.saveProjectQuote({
        clientName: "Ada",
        email: "ada@example.com",
        serviceTier: "Growth",
        selectedModules: [],
        estimatedBudget: 1,
        timelineWeeks: 1,
        projectBrief: "Build us a thing, please.",
      }),
    ).rejects.toThrowError(expect.objectContaining({ name: "StoreFullError" }));
    expect(mocks.projectQuoteCreate).not.toHaveBeenCalled();
  });

  it("saves an ebook download through Prisma", async () => {
    mocks.ebookDownloadCreate.mockResolvedValue({ id: "e1" });
    await store.saveEbookDownload({ email: "ada@example.com", ebookSlug: "seo-geo-aeo-dominance" });
    expect(mocks.ebookDownloadCreate).toHaveBeenCalledWith({
      data: { email: "ada@example.com", ebookSlug: "seo-geo-aeo-dominance" },
    });
  });
});
