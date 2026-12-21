"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Download, X, Loader2, Check } from "lucide-react";
import { logEbookDownload } from "@/lib/actions";

const EBOOKS = [
  {
    slug: "fullstack-rag-saas-playbook",
    title: "The 2026 Full-Stack + RAG SaaS Architecture Playbook",
    subtitle: "Next.js, Prisma, Supabase pgvector",
    accent: "text-accent",
    border: "hover:border-accent/50",
    toc: [
      "Why Full-Stack + RAG is the 2026 default stack",
      "The layered reference architecture",
      "Designing the pgvector layer the right way",
      "The multi-LLM gateway pattern",
      "Prisma + Supabase production rules",
      "Evaluation, guardrails & quality",
      "Shipping & the 60-day maintenance mindset",
      "Your 30-day implementation roadmap",
    ],
  },
  {
    slug: "seo-geo-aeo-dominance",
    title: "SEO, GEO & AEO Dominance",
    subtitle: "Ranking in Google & AI search engines",
    accent: "text-accent-emerald",
    border: "hover:border-accent-emerald/50",
    toc: [
      "The three-layer search universe of 2026",
      "Technical SEO foundations (score 99+)",
      "GEO: how AI engines decide to cite you",
      "AEO: winning snippets & voice",
      "Programmatic SEO at scale",
      "Measurement: what to track in 2026",
      "The 90-day dominance plan",
    ],
  },
  {
    slug: "rust-threejs-web-engineering",
    title: "High-Performance Web Engineering",
    subtitle: "Pairing Rust & Three.js with Next.js",
    accent: "text-accent-indigo",
    border: "hover:border-accent-indigo/50",
    toc: [
      "Why Rust + Next.js belong in one stack",
      "The Axum + Tokio service blueprint",
      "REA: real-time event & recommendation agents",
      "WebAssembly: Rust in the browser",
      "Three.js: 60fps with a Lighthouse budget",
      "A reference deployment",
      "When NOT to use Rust (honest engineering)",
    ],
  },
];

export default function EbookVault() {
  const [open, setOpen] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const active = EBOOKS.find((b) => b.slug === open);
  const emailRef = useRef<HTMLInputElement>(null);

  // A11y: Escape closes the dialog; background scroll locks while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Move focus into the dialog for keyboard users.
    requestAnimationFrame(() => emailRef.current?.focus());
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const onDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await logEbookDownload({ email, ebookSlug: active.slug });
        if (res.ok) {
          setDone(active.slug);
          // Trigger the actual file download
          const a = document.createElement("a");
          a.href = `/ebooks/${active.slug}.pdf`;
          a.download = `${active.slug}.pdf`;
          a.click();
        } else {
          setError(res.error);
        }
      } catch {
        setError(
          "Network error — the download could not be prepared. Please try again."
        );
      }
    });
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {EBOOKS.map((b) => (
          <article key={b.slug} className={`bento-card group flex flex-col rounded-2xl p-6 ${b.border}`}>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-elevated">
              <BookOpen size={22} strokeWidth={1.75} className={b.accent} />
            </span>
            <h3 className="mt-4 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-primary">
              {b.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-muted">{b.subtitle}</p>
            <p className="mt-3 flex-1 text-[13px] leading-relaxed text-secondary">
              {b.toc.length} chapters of production-tested engineering knowledge —
              distilled from 20+ shipped applications.
            </p>
            <button
              onClick={() => {
                setOpen(b.slug);
                setDone(null);
                setEmail("");
                setError(null);
              }}
              className={`mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm font-semibold text-primary transition-colors duration-200 ${b.border}`}
            >
              <Download size={15} strokeWidth={2.2} className={b.accent} />
              Free PDF download
            </button>
          </article>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Download ${active.title}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface w-full max-w-lg rounded-2xl border border-border-subtle p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
                    / Free E-Book
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-primary">
                    {active.title}
                  </h3>
                </div>
                <button
                  onClick={() => setOpen(null)}
                  aria-label="Close"
                  className="rounded-lg border border-border-subtle p-1.5 text-secondary transition-colors hover:text-primary"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                Table of contents
              </p>
              <ol className="mt-2 max-h-40 space-y-1.5 overflow-y-auto pr-2 text-[13px] text-secondary">
                {active.toc.map((t, i) => (
                  <li key={t} className="flex gap-2.5">
                    <span className={`font-mono text-[11px] ${active.accent}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t}
                  </li>
                ))}
              </ol>

              {done === active.slug ? (
                <p className="mt-6 flex items-center gap-2.5 rounded-xl border border-accent-emerald/40 bg-accent-emerald/10 px-4 py-3.5 text-[13.5px] text-accent-emerald">
                  <Check size={17} strokeWidth={2.2} />
                  Download started — check your browser downloads. Enjoy the read!
                </p>
              ) : (
                <form onSubmit={onDownload} className="mt-6">
                  <label
                    htmlFor="ebook-email"
                    className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted"
                  >
                    Where should we send updates?
                  </label>
                  <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="ebook-email"
                      ref={emailRef}
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="flex-1 rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={pending}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-400 disabled:opacity-60"
                    >
                      {pending ? (
                        <>
                          <Loader2 size={15} className="animate-spin" /> Preparing…
                        </>
                      ) : (
                        <>
                          <Download size={15} strokeWidth={2.2} /> Download PDF
                        </>
                      )}
                    </button>
                  </div>
                  {error && <p className="mt-2 text-[13px] text-accent-rust">{error}</p>}
                  <p className="mt-2.5 text-[11.5px] text-muted">
                    No spam — one email when the next edition ships. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
