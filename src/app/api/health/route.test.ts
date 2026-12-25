import { describe, it, expect, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({ queryRaw: vi.fn() }));

vi.mock("@/lib/prisma", () => ({
  getPrisma: async () => ({ $queryRaw: mocks.queryRaw }),
}));

vi.mock("next/server", () => ({
  connection: async () => undefined,
  NextResponse: {
    json: (body: unknown, init?: { status?: number; headers?: Record<string, string> }) =>
      new Response(JSON.stringify(body), { status: init?.status ?? 200, headers: init?.headers }),
  },
}));

import { GET } from "@/app/api/health/route";

beforeEach(() => vi.clearAllMocks());

describe("GET /api/health", () => {
  it("reports ok when the database answers", async () => {
    mocks.queryRaw.mockResolvedValue([{ "1": 1 }]);
    const res = await GET();
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toMatchObject({ status: "ok", checks: { dataStore: "ok", server: "ok" } });
  });

  it("reports degraded (503) when the database is unreachable", async () => {
    mocks.queryRaw.mockRejectedValue(new Error("connection refused"));
    const res = await GET();
    expect(res.status).toBe(503);
    await expect(res.json()).resolves.toMatchObject({ status: "degraded" });
  });
});
