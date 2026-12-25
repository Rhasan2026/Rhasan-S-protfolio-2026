import { describe, it, expect, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({
  saveProjectQuote: vi.fn(),
  saveFreeTrial: vi.fn(),
  saveEbookDownload: vi.fn(),
  ip: "203.0.113.10",
}));

vi.mock("@/lib/store", () => ({
  store: {
    saveProjectQuote: mocks.saveProjectQuote,
    saveFreeTrial: mocks.saveFreeTrial,
    saveEbookDownload: mocks.saveEbookDownload,
  },
}));

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "cf-connecting-ip": mocks.ip }),
}));

import { submitProjectQuote, submitFreeTrialImage } from "@/lib/actions";

const validQuote = {
  clientName: "Ada Lovelace",
  email: "ada@example.com",
  whatsapp: "",
  serviceTier: "Growth",
  selectedModules: ["SEO"],
  estimatedBudget: 5000,
  timelineWeeks: 6,
  projectBrief: "Please build a marketing site with SEO.",
};

beforeEach(() => {
  vi.clearAllMocks();
  mocks.ip = `203.0.113.${Math.floor(Math.random() * 200) + 20}`;
  mocks.saveProjectQuote.mockResolvedValue({ id: "q1" });
  mocks.saveFreeTrial.mockResolvedValue({ id: "t1" });
});

describe("submitProjectQuote", () => {
  it("rejects an invalid email without touching the store", async () => {
    const result = await submitProjectQuote({ ...validQuote, email: "not-an-email" });
    expect(result.ok).toBe(false);
    expect(mocks.saveProjectQuote).not.toHaveBeenCalled();
  });

  it("rejects a too-short project brief", async () => {
    const result = await submitProjectQuote({ ...validQuote, projectBrief: "too short" });
    expect(result.ok).toBe(false);
    expect(mocks.saveProjectQuote).not.toHaveBeenCalled();
  });

  it("saves a valid quote (empty whatsapp normalized to undefined)", async () => {
    const result = await submitProjectQuote(validQuote);
    expect(result.ok).toBe(true);
    expect(mocks.saveProjectQuote).toHaveBeenCalledWith(
      expect.objectContaining({ email: "ada@example.com", whatsapp: undefined }),
    );
  });
});

describe("submitFreeTrialImage", () => {
  it("rejects a non-https sample link (stored-XSS guard)", async () => {
    const result = await submitFreeTrialImage({
      clientName: "Ada",
      email: "ada@example.com",
      serviceCategory: "CLIPPING_PATH",
      sampleLink: "http://example.com/sample.jpg",
      instructions: "Please clip this product photo.",
    });
    expect(result.ok).toBe(false);
    expect(mocks.saveFreeTrial).not.toHaveBeenCalled();
  });
});
