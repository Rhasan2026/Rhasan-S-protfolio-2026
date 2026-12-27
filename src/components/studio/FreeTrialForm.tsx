"use client";

import { useState, useTransition } from "react";
import { Loader2, Send, Clock } from "lucide-react";
import { submitFreeTrialImage } from "@/lib/actions";

const CATEGORIES = [
  { id: "CLIPPING_PATH", label: "Clipping Path & Background Removal" },
  { id: "GHOST_MANNEQUIN", label: "Ghost Mannequin / Neck Joint" },
  { id: "RETOUCHING", label: "Color Correction & Retouching" },
];

export default function FreeTrialForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [link, setLink] = useState("");
  const [instructions, setInstructions] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    startTransition(async () => {
      try {
        const res = await submitFreeTrialImage({
          clientName: name,
          email,
          serviceCategory: category,
          sampleLink: link,
          instructions,
        });
        if (res.ok) {
          setFeedback({
            ok: true,
            msg: "Trial received, upload instructions are on the way. Your 3 edited images will arrive within 6 hours.",
          });
          setName("");
          setEmail("");
          setLink("");
          setInstructions("");
        } else {
          setFeedback({ ok: false, msg: res.error });
        }
      } catch {
        setFeedback({
          ok: false,
          msg: "Network error, your trial request could not be sent. Please try again or email us directly.",
        });
      }
    });
  };

  const inputCls =
    "w-full rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="bento-card rounded-2xl p-6 sm:p-8">
      <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-primary">
        Test our quality first, 3 images, 100% free.
      </h3>
      <p className="mt-2 flex items-center gap-2 text-[13px] text-secondary">
        <Clock size={14} strokeWidth={1.75} className="text-accent" />
        Delivered within 6 hours. No card, no commitment.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="trial-name" className="mb-1.5 block text-[13px] font-medium text-primary">Your name</label>
          <input
          id="trial-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-label="Your name"
          className={inputCls}
        />
        </div>
        <div>
          <label htmlFor="trial-email" className="mb-1.5 block text-[13px] font-medium text-primary">Email address</label>
          <input
          id="trial-email"
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          aria-label="Email address"
          className={inputCls}
          />
        </div>
      </div>

      <fieldset className="mt-3">
        <legend className="sr-only">Service category</legend>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {CATEGORIES.map((c) => {
            const active = c.id === category;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                aria-pressed={active}
                className={`rounded-xl border px-3.5 py-3 text-left text-[12.5px] font-medium leading-snug transition-all duration-200 ${
                  active
                    ? "border-accent/60 bg-accent/[0.08] text-primary"
                    : "border-border-subtle bg-card text-secondary hover:border-primary/25"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-3">
        <label htmlFor="trial-link" className="mb-1.5 block text-[13px] font-medium text-primary">Sample image link (optional)</label>
        <input
        id="trial-link"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder="Sample image link (Drive / WeTransfer, optional)"
        aria-label="Sample image link, optional"
        className={inputCls}
        />
      </div>
      <div className="mt-3">
        <label htmlFor="trial-instructions" className="mb-1.5 block text-[13px] font-medium text-primary">Instructions</label>
        <textarea
        id="trial-instructions"
        required
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        placeholder="Instructions, background color, deadline, marketplace (Amazon / Shopify…)"
        aria-label="Instructions"
        rows={3}
        className={`resize-none ${inputCls}`}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)] disabled:opacity-60 sm:w-auto"
      >
        {pending ? (
          <>
            <Loader2 size={15} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send size={15} strokeWidth={2.2} /> Claim my 3 free edits
          </>
        )}
      </button>

      {feedback && (
        <p
          role="status"
          className={`mt-4 rounded-xl border px-4 py-3 text-[13px] ${
            feedback.ok
              ? "border-accent-emerald/40 bg-accent-emerald/10 text-accent-emerald"
              : "border-accent-rust/40 bg-accent-rust/10 text-accent-rust"
          }`}
        >
          {feedback.msg}
        </p>
      )}
    </form>
  );
}
