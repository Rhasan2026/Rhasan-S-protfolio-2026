import { describe, it, expect, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  ip: "198.51.100.20",
}));

vi.mock("z-ai-web-dev-sdk", () => ({
  default: {
    create: async () => ({ images: { generations: { create: mocks.create } } }),
  },
}));

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "cf-connecting-ip": mocks.ip }),
}));

vi.mock("next/server", () => ({
  NextResponse: {
    json: (body: unknown, init?: { status?: number; headers?: Record<string, string> }) =>
      new Response(JSON.stringify(body), { status: init?.status ?? 200, headers: init?.headers }),
  },
}));

import { POST } from "@/app/api/generate-image/route";

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/generate-image", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.ip = `198.51.100.${Math.floor(Math.random() * 200) + 20}`;
  mocks.create.mockResolvedValue({ data: [{ base64: "QUJD" }] });
});

describe("POST /api/generate-image", () => {
  it("rejects an over-long prompt with 400 and never calls the provider", async () => {
    const res = await post({ prompt: "x".repeat(601) });
    expect(res.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("rejects an unknown aspect with 400", async () => {
    const res = await post({ prompt: "a red chair", aspect: "4:3" });
    expect(res.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("returns a data URL for a valid prompt", async () => {
    const res = await post({ prompt: "a red chair", aspect: "1:1" });
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toMatchObject({ ok: true, image: "data:image/png;base64,QUJD" });
    expect(mocks.create).toHaveBeenCalledWith(
      expect.objectContaining({ prompt: expect.stringContaining("a red chair"), size: "1024x1024" }),
    );
  });

  it("does not leak provider errors to the client (502 with a generic message)", async () => {
    mocks.create.mockRejectedValue(new Error("provider internal secret detail"));
    const res = await post({ prompt: "a red chair" });
    expect(res.status).toBe(502);
    const body = await res.json();
    expect(JSON.stringify(body)).not.toContain("secret detail");
  });
});
