"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Download, Loader2, AlertTriangle, Wand2 } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const STYLES = ["Photorealistic Product", "3D Isometric", "Cyberpunk UI", "Minimalist Logo"] as const;
const ASPECTS = ["1:1", "16:9", "9:16"] as const;

export default function AiImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState<string>(STYLES[0]);
  const [aspect, setAspect] = useState<string>("1:1");
  const [image, setImage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim().length < 3) {
      setError("Describe what you want to see (min. 3 characters).");
      return;
    }
    setBusy(true);
    setError(null);
    setImage(null);
    // Client-side 70s deadline — the spinner can never run forever.
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), 70_000);
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style, aspect }),
        signal: ctrl.signal,
      });
      clearTimeout(timeout);
      const data = (await res.json()) as { ok?: boolean; image?: string; error?: string };
      if (data.ok && data.image) {
        setImage(data.image);
      } else {
        setError(data.error ?? "Generation failed — please try again.");
      }
    } catch {
      setError(
        "The generation took too long or the network dropped — please try again."
      );
    } finally {
      clearTimeout(timeout);
      setBusy(false);
    }
  };

  const download = () => {
    if (!image) return;
    const a = document.createElement("a");
    a.href = image;
    a.download = `rhasanstudio-${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      {/* Controls */}
      <form onSubmit={generate} className="bento-card rounded-2xl p-6">
        <label htmlFor="prompt" className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
          Prompt
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. A floating glass sneaker with glowing cyan circuits"
          rows={3}
          className="mt-2 w-full resize-none rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none"
        />

        <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-muted">Style preset</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {STYLES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              aria-pressed={style === s}
              className={`rounded-xl border px-3 py-2 text-[12.5px] font-medium transition-all duration-200 ${
                style === s
                  ? "border-accent/60 bg-accent/[0.08] text-primary"
                  : "border-border-subtle bg-card text-secondary hover:border-white/20"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-muted">Aspect ratio</p>
        <div className="mt-2 flex gap-2">
          {ASPECTS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAspect(a)}
              aria-pressed={aspect === a}
              className={`rounded-xl border px-4 py-2 font-mono text-[12.5px] transition-all duration-200 ${
                aspect === a
                  ? "border-accent/60 bg-accent/[0.08] text-primary"
                  : "border-border-subtle bg-card text-secondary hover:border-white/20"
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={busy}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)] disabled:opacity-60"
        >
          {busy ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Generating…
            </>
          ) : (
            <>
              <Wand2 size={16} strokeWidth={2.2} /> Generate image — free
            </>
          )}
        </button>
        {error && (
          <p role="alert" className="mt-3 flex items-start gap-2 rounded-xl border border-accent-rust/40 bg-accent-rust/10 px-3.5 py-2.5 text-[13px] text-accent-rust">
            <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}
      </form>

      {/* Canvas / result */}
      <div className="bento-card flex min-h-[340px] flex-col rounded-2xl p-6">
        <AnimatePresence mode="wait">
          {image ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 flex-col"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={`AI-generated result for prompt: ${prompt}`}
                className={`w-full rounded-xl border border-border-subtle ${
                  aspect === "9:16" ? "max-h-[380px] object-contain" : "object-contain"
                }`}
              />
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  onClick={download}
                  className="inline-flex items-center gap-2 rounded-xl border border-accent/50 bg-accent/10 px-4 py-2.5 text-[13px] font-semibold text-accent transition-colors hover:bg-accent/20"
                >
                  <Download size={15} strokeWidth={2.2} /> Download PNG
                </button>
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-1.5 text-right text-[12.5px] font-medium text-secondary transition-colors hover:text-accent"
                >
                  Need manual studio retouching at $0.25/img?
                  <ArrowRight size={14} strokeWidth={2} />
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 flex-col items-center justify-center gap-4 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border-subtle bg-elevated">
                {busy ? (
                  <Loader2 size={26} className="animate-spin text-accent" />
                ) : (
                  <Sparkles size={26} strokeWidth={1.75} className="text-accent" />
                )}
              </span>
              <p className="max-w-xs text-sm text-muted">
                {busy
                  ? "Routing through the multi-model gateway…"
                  : "Your generated image appears here — free, no sign-up required."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
