import { NextResponse } from "next/server";
import { z } from "zod";
import ZAI from "z-ai-web-dev-sdk";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { headers } from "next/headers";

const bodySchema = z.object({
  prompt: z.string().min(3, "Describe what you want to see (min. 3 characters).").max(600),
  style: z.string().max(80).optional(),
  aspect: z.enum(["1:1", "16:9", "9:16"]).default("1:1"),
});

const SIZE_MAP: Record<string, string> = {
  "1:1": "1024x1024",
  "16:9": "1344x768",
  "9:16": "768x1344",
};

const STYLE_SUFFIX: Record<string, string> = {
  "Photorealistic Product": "photorealistic professional product photography, studio lighting, ultra-detailed, clean composition",
  "3D Isometric": "3D isometric render, soft studio lighting, octane render, high detail",
  "Cyberpunk UI": "cyberpunk interface aesthetic, neon cyan and indigo glow, dark obsidian background, futuristic HUD",
  "Minimalist Logo": "minimalist vector logo design, geometric, flat colors, clean negative space",
};

/**
 * Free AI image generation endpoint (multi-model gateway).
 * Uses the configured provider via environment when available and falls back
 * to the built-in sandbox gateway so the tool always works in preview.
 *
 * Abuse guard: 6 generations per 5 minutes per IP — this endpoint proxies a
 * paid API, so per-IP throttling is mandatory (Security Reviewer finding #1).
 */
export async function POST(req: Request) {
  // Same hardened IP derivation as the server actions (spoof-resistant).
  const hdrs = await headers();
  const ip = getClientIp(hdrs);
  if (!rateLimit(`generate-image:${ip}`, 6, 5 * 60 * 1000)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Generation limit reached (6 per 5 minutes) — take a short break, or hire us for unlimited production pipelines.",
      },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  let parsed;
  try {
    parsed = bodySchema.safeParse(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 }
    );
  }

  const { prompt, style, aspect } = parsed.data;
  const fullPrompt = [prompt, STYLE_SUFFIX[style ?? ""]]
    .filter(Boolean)
    .join(", ");
  const size = SIZE_MAP[aspect];

  try {
    const zai = await ZAI.create();
    // Hard 60s deadline — never let a slow provider hang the request. The
    // timer is always cleared so fast generations don't leave dangling
    // timers holding the request context for a full minute.
    let deadline: ReturnType<typeof setTimeout> | undefined;
    const timeoutPromise = new Promise<never>((_, reject) => {
      deadline = setTimeout(() => reject(new Error("Generation timed out.")), 60_000);
    });
    try {
      const response = await Promise.race([
        zai.images.generations.create({
          prompt: fullPrompt,
          size: size as Parameters<typeof zai.images.generations.create>[0]["size"],
        }),
        timeoutPromise,
      ]);
      const imageBase64 = response.data?.[0]?.base64;
      if (!imageBase64) throw new Error("Empty generation response.");
      return NextResponse.json({
        ok: true,
        image: `data:image/png;base64,${imageBase64}`,
        prompt: fullPrompt,
        aspect,
      });
    } finally {
      clearTimeout(deadline);
    }
  } catch (err) {
    // Log details server-side only — never leak provider internals to clients.
    console.error("[generate-image] generation failed:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "The generation gateway is busy right now — please try again in a few seconds.",
      },
      { status: 502 }
    );
  }
}
