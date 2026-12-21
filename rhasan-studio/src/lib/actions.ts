"use server";

import { z } from "zod";
import { store } from "@/lib/store";

export type ActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

/* ── Quote calculator ──────────────────────────────────────────────────── */

const quoteSchema = z.object({
  clientName: z.string().min(2, "Please enter your name.").max(120),
  email: z.string().email("Please enter a valid email address."),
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
  } catch {
    return { ok: false, error: "Something went wrong while saving your quote. Please retry." };
  }
}

/* ── Studio free trial ──────────────────────────────────────────────────── */

const trialSchema = z.object({
  clientName: z.string().min(2, "Please enter your name.").max(120),
  email: z.string().email("Please enter a valid email address."),
  serviceCategory: z.enum(["CLIPPING_PATH", "GHOST_MANNEQUIN", "RETOUCHING"], {
    message: "Pick a service category.",
  }),
  sampleLink: z.string().max(500).optional().or(z.literal("")),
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
  } catch {
    return { ok: false, error: "Could not submit your trial request. Please retry." };
  }
}

/* ── E-book download logging ────────────────────────────────────────────── */

const ebookSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  ebookSlug: z.string().min(1).max(120),
});

export async function logEbookDownload(data: {
  email: string;
  ebookSlug: string;
}): Promise<ActionResult> {
  try {
    const parsed = ebookSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
    }
    await store.saveEbookDownload(parsed.data);
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not log the download. Please retry." };
  }
}
