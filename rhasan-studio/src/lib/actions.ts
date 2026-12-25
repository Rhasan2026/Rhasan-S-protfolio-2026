"use server";

import { z } from "zod";
import { store } from "@/lib/store";
import { rateLimitByIp } from "@/lib/rate-limit";

export type ActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

/** Shared guard: 8 submissions per 10 minutes per IP, per form bucket. */
async function guard(bucket: string): Promise<string | null> {
  const allowed = await rateLimitByIp(`actions:${bucket}`, 8, 10 * 60 * 1000);
  return allowed
    ? null
    : "Too many submissions from your network — please try again later or contact us directly by email.";
}

/* ── Quote calculator ──────────────────────────────────────────────────── */

const quoteSchema = z.object({
  clientName: z.string().min(2, "Please enter your name.").max(120),
  email: z
    .string()
    .email("Please enter a valid email address.")
    .max(254),
  whatsapp: z
    .string()
    .max(40)
    .optional()
    .or(z.literal("")),
  serviceTier: z.string().min(1).max(120),
  selectedModules: z.array(z.string().max(120)).max(20),
  estimatedBudget: z.number().int().min(0).max(1000000),
  timelineWeeks: z.number().int().min(1).max(104),
  projectBrief: z
    .string()
    .min(20, "Please describe your project in at least 20 characters.")
    .max(5000),
});

export type QuoteFormData = {
  clientName: string;
  email: string;
  whatsapp?: string;
  serviceTier: string;
  selectedModules: string[];
  estimatedBudget: number;
  timelineWeeks: number;
  projectBrief: string;
};

export async function submitProjectQuote(
  data: QuoteFormData
): Promise<ActionResult> {
  try {
    const limited = await guard("quote");
    if (limited) return { ok: false, error: limited };
    const parsed = quoteSchema.safeParse({
      ...data,
      whatsapp: data.whatsapp?.trim() || undefined,
    });
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
    }
    await store.saveProjectQuote({
      ...parsed.data,
      whatsapp: parsed.data.whatsapp ?? undefined,
    });
    return { ok: true };
  } catch (err) {
    console.error("[submitProjectQuote] ERROR:", err);
    if (err instanceof Error && err.name === "StoreFullError") {
      return { ok: false, error: "We are at capacity for new quote requests right now — please email us directly at rbkhan00009@gmail.com." };
    }
    return { ok: false, error: "Something went wrong while saving your quote. Please retry." };
  }
}

/* ── Studio free trial ──────────────────────────────────────────────────── */

const trialSchema = z.object({
  clientName: z.string().min(2, "Please enter your name.").max(120),
  email: z
    .string()
    .email("Please enter a valid email address.")
    .max(254),
  serviceCategory: z.enum(["CLIPPING_PATH", "GHOST_MANNEQUIN", "RETOUCHING"], {
    message: "Pick a service category.",
  }),
  // http(s) only — never accept javascript:/data:/file: schemes that an admin
  // dashboard might later render as a link (stored-XSS surface).
  sampleLink: z
    .string()
    .max(500)
    .url("Sample link must be a valid URL (https://…).")
    .regex(/^https:\/\//, "Sample link must start with https://")
    .optional()
    .or(z.literal("")),
  instructions: z
    .string()
    .min(10, "Tell us briefly what you need (at least 10 characters).")
    .max(3000),
});

export type TrialFormData = {
  clientName: string;
  email: string;
  serviceCategory: string;
  sampleLink?: string;
  instructions: string;
};

export async function submitFreeTrialImage(
  data: TrialFormData
): Promise<ActionResult> {
  try {
    const limited = await guard("trial");
    if (limited) return { ok: false, error: limited };
    const parsed = trialSchema.safeParse({
      ...data,
      sampleLink: data.sampleLink?.trim() || undefined,
    });
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
    }
    await store.saveFreeTrial({
      ...parsed.data,
      sampleLink: parsed.data.sampleLink ?? undefined,
    });
    return { ok: true };
  } catch (err) {
    if (err instanceof Error && err.name === "StoreFullError") {
      return { ok: false, error: "Trial slots are full right now — please email us directly at rbkhan00009@gmail.com." };
    }
    return { ok: false, error: "Could not submit your trial request. Please retry." };
  }
}

/* ── E-book download logging ────────────────────────────────────────────── */

const EBOOK_SLUGS = [
  "fullstack-rag-saas-playbook",
  "seo-geo-aeo-dominance",
  "rust-threejs-web-engineering",
] as const;

const ebookSchema = z.object({
  email: z.string().email("Please enter a valid email address.").max(254),
  ebookSlug: z.enum(EBOOK_SLUGS, { message: "Unknown e-book." }),
});

export async function logEbookDownload(data: {
  email: string;
  ebookSlug: string;
}): Promise<ActionResult> {
  try {
    const limited = await guard("ebook");
    if (limited) return { ok: false, error: limited };
    const parsed = ebookSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
    }
    await store.saveEbookDownload(parsed.data);
    return { ok: true };
  } catch (err) {
    if (err instanceof Error && err.name === "StoreFullError") {
      // Never block the download itself on telemetry capacity.
      return { ok: true };
    }
    return { ok: false, error: "Could not log the download. Please retry." };
  }
}
