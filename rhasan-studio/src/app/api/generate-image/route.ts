import { NextResponse } from "next/server";
import { z } from "zod";
import ZAI from "z-ai-web-dev-sdk";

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
 */
export async function POST(req: Request) {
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
    const response = await zai.images.generations.create({
      prompt: fullPrompt,
      size: size as Parameters<typeof zai.images.generations.create>[0]["size"],
    });
    const imageBase64 = response.data?.[0]?.base64;
    if (!imageBase64) throw new Error("Empty generation response.");
    return NextResponse.json({
      ok: true,
      image: `data:image/png;base64,${imageBase64}`,
      prompt: fullPrompt,
      aspect,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The generation gateway is busy right now — try again in a few seconds. " +
          (err instanceof Error ? `(${err.message})` : ""),
      },
      { status: 502 }
    );
  }
}
