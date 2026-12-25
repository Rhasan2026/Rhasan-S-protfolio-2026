import { NextResponse } from "next/server";
import { z } from "zod";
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
 * Calls a provider-agnostic, OpenAI-compatible image endpoint configured
 * through IMAGE_API_URL / IMAGE_API_KEY (see generateImage above).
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
    const imageBase64 = await generateImage(fullPrompt, size);
    if (!imageBase64) throw new Error("Empty generation response.");
    return NextResponse.json({
      ok: true,
      image: `data:image/png;base64,${imageBase64}`,
      prompt: fullPrompt,
      aspect,
    });
  } catch (err) {
    // No provider configured: 503 signals "not deployed with a provider yet"
    // rather than retrying forever with "gateway busy". The client surfaces
    // the message verbatim, so the visitor gets a real explanation.
    if (!GATEWAY_CONFIGURED) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Image generation isn't connected yet on this deployment — the free trial is temporarily unavailable. Email hello@rhasanstudio.com and we'll get your images edited manually within 6 hours.",
        },
        { status: 503 }
      );
    }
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

/**
 * Image generation via an OpenAI-compatible endpoint.
 *
 * Portable by design: the same call works with any provider exposing
 * `/v1/images/generations` (OpenAI, Azure OpenAI, or a compatible proxy).
 * Only the base URL and key come from the environment, so switching to a
 * production provider later is a config change — no code edits.
 */
const IMAGE_ENDPOINT = process.env.IMAGE_API_URL ?? "";
const IMAGE_API_KEY = process.env.IMAGE_API_KEY ?? "";

/**
 * Unconfigured gateway: fail fast with an honest 503 (not a 502 "busy")
 * so visitors aren't told to retry a service that will never answer, and so
 * a single redeploy with the env wired up immediately restores the free trial.
 */
const GATEWAY_CONFIGURED = Boolean(IMAGE_ENDPOINT && IMAGE_API_KEY);

async function generateImage(prompt: string, size: string): Promise<string | null> {
  if (!GATEWAY_CONFIGURED) {
    // No provider configured: fail fast and loudly in logs rather than
    // silently returning an image (which would have to be fabricated).
    console.warn("[generate-image] IMAGE_API_URL/IMAGE_API_KEY not configured");
    return null;
  }

  const res = await fetch(IMAGE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${IMAGE_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.IMAGE_API_MODEL ?? "gpt-image-1",
      prompt,
      size,
      n: 1,
    }),
  });

  if (!res.ok) {
    console.error("[generate-image] provider returned", res.status, await res.text());
    return null;
  }

  const data = (await res.json()) as { data?: { b64_json?: string }[] };
  return data.data?.[0]?.b64_json ?? null;
}
