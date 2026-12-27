"use client";

import { useMemo, useState, useSyncExternalStore, useTransition } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Send, ShieldCheck, CalendarClock, Calculator } from "lucide-react";
import { submitProjectQuote } from "@/lib/actions";

const TIERS = [
  {
    id: "starter",
    name: "Starter Launchpad",
    range: [490, 1490] as const,
    base: 490,
    weeks: 1,
    blurb: "High-converting website, Shopify replacement, or AI-app rescue — domain, SSL, hosting, full SEO/GEO/AEO.",
  },
  {
    id: "growth",
    name: "Growth Full-Stack Web App",
    range: [1490, 2490] as const,
    base: 1490,
    weeks: 2,
    blurb: "Next.js 16, Prisma ORM, Supabase PostgreSQL, RBAC, Stripe payments, admin dashboard, CI/CD.",
  },
  {
    id: "ai",
    name: "AI, RAG & Lead-Gen SaaS",
    range: [2490, 4900] as const,
    base: 2490,
    weeks: 3,
    blurb: "Multi-tenant SaaS, pgvector RAG pipeline, multi-LLM gateway, automated lead enrichment, usage billing.",
  },
  {
    id: "enterprise",
    name: "Enterprise Rust + Full-Stack Ecosystem",
    range: [4900, 20000] as const,
    base: 4900,
    weeks: 4,
    blurb: "High-concurrency Rust microservices, Docker orchestration, Cloudflare Edge, programmatic SEO (1,000+ pages), optional PySide6 desktop client.",
  },
];

const ADDONS = [
  { id: "rust-microservice", label: "Rust Microservice", price: 1500, weeks: 2 },
  { id: "threejs-scene", label: "Three.js 3D Scene", price: 900, weeks: 1 },
  { id: "rag-pipeline", label: "Custom RAG Pipeline", price: 2000, weeks: 2 },
  { id: "leadgen-automation", label: "Lead-Gen Automation", price: 1800, weeks: 2 },
  { id: "devops-setup", label: "Domain + Cloudflare + DevOps Setup", price: 350, weeks: 1 },
  { id: "seo-geo-pack", label: "Programmatic SEO/GEO Pack", price: 800, weeks: 1 },
];

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

const SCOPE_DRAFT_KEY = "rhasan-scope-draft";

/** The visitor's in-progress scope, persisted to localStorage. */
type ScopeDraft = {
  tierId?: string;
  addons?: string[];
  brief?: string;
};

const EMPTY_DRAFT: ScopeDraft = {};
const draftListeners = new Set<() => void>();
let cachedDraft: ScopeDraft | null = null;

function subscribeDraft(listener: () => void): () => void {
  draftListeners.add(listener);
  return () => draftListeners.delete(listener);
}

/** Client snapshot: the saved draft (stable reference until updated). */
function getDraftSnapshot(): ScopeDraft {
  if (cachedDraft === null) {
    cachedDraft = {};
    try {
      const raw = localStorage.getItem(SCOPE_DRAFT_KEY);
      if (raw) cachedDraft = JSON.parse(raw) as ScopeDraft;
    } catch {
      /* corrupt or blocked: fall back to an empty draft */
    }
  }
  return cachedDraft;
}

/** Server/hydration snapshot: always empty, so SSR and the first client
 *  render are identical: the saved draft swaps in right after mount. */
function getServerDraftSnapshot(): ScopeDraft {
  return EMPTY_DRAFT;
}

function updateDraft(patch: Partial<ScopeDraft>): void {
  const next = { ...getDraftSnapshot(), ...patch };
  cachedDraft = next;
  try {
    localStorage.setItem(SCOPE_DRAFT_KEY, JSON.stringify(next));
  } catch {
    /* storage full/blocked: persistence is best-effort */
  }
  draftListeners.forEach((listener) => listener());
}

/** Reset the draft after a successful submission. */
function clearDraft(): void {
  cachedDraft = {};
  try {
    localStorage.removeItem(SCOPE_DRAFT_KEY);
  } catch {
    /* ignore */
  }
  draftListeners.forEach((listener) => listener());
}

export default function ScopeCalculator() {
 // The in-progress scope lives in the localStorage-backed store above:
 // SSR renders defaults (empty server snapshot) and the saved draft
 // swaps in right after hydration: no mismatch, no cascading restore
 // effect, and every change is persisted the moment it happens.
  const draft = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    getServerDraftSnapshot,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const tierId = TIERS.some((t) => t.id === draft.tierId) ? draft.tierId! : TIERS[0].id;
  const addons = useMemo(
    () => new Set((draft.addons ?? []).filter((id) => ADDONS.some((a) => a.id === id))),
    [draft.addons]
  );
  const brief = typeof draft.brief === "string" ? draft.brief : "";
  const setTierId = (id: string) => updateDraft({ tierId: id });
  const setBrief = (value: string) => updateDraft({ brief: value });

  const tier = TIERS.find((t) => t.id === tierId)!;

  const { total, weeks, selected } = useMemo(() => {
    const selected = [...addons]
      .map((id) => ADDONS.find((a) => a.id === id)!)
      .filter(Boolean);
    const total = tier.base + selected.reduce((s, a) => s + a.price, 0);
    const weeks = tier.weeks + selected.reduce((s, a) => s + a.weeks, 0);
    return { total, weeks, selected };
  }, [tier, addons]);

  const toggleAddon = (id: string) => {
    const next = new Set(addons);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updateDraft({ addons: [...next] });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    startTransition(async () => {
      try {
        const res = await submitProjectQuote({
          clientName: name,
          email,
          whatsapp,
          serviceTier: tier.name,
          selectedModules: selected.map((a) => a.label),
          estimatedBudget: total,
          timelineWeeks: weeks,
          projectBrief: brief,
        });
        if (res.ok) {
          setFeedback({
            ok: true,
            msg: "Quote received. You'll hear back within 24 hours with a fixed-price proposal.",
          });
          setName("");
          setEmail("");
          setWhatsapp("");
          clearDraft();
        } else {
          setFeedback({ ok: false, msg: res.error });
        }
      } catch {
        setFeedback({
          ok: false,
          msg: "Network error, your quote could not be sent. Please try again or email us directly.",
        });
      }
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      {/* Configuration */}
      <div className="space-y-6">
        <fieldset>
          <legend className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
            01 // Base Tier
          </legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {TIERS.map((t) => {
              const active = t.id === tierId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTierId(t.id)}
                  aria-pressed={active}
                  className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                    active
                      ? "border-accent/60 bg-accent/[0.08] shadow-[0_0_28px_-10px_rgba(6,182,212,0.45)]"
                      : "border-border-subtle bg-card hover:border-primary/25"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-primary">{t.name}</span>
                    {active && <Check size={15} strokeWidth={2.5} className="text-accent" />}
                  </span>
                  <span className="mt-1 block font-mono text-[12px] text-accent">
                    {money(t.range[0])} – {money(t.range[1])}
                  </span>
                  <span className="mt-2 block text-xs leading-relaxed text-secondary">{t.blurb}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
            02 // Add-Ons
          </legend>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {ADDONS.map((a) => {
              const active = addons.has(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => toggleAddon(a.id)}
                  aria-pressed={active}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? "border-accent-rust/60 bg-accent-rust/[0.08] text-primary"
                      : "border-border-subtle bg-card text-secondary hover:border-primary/25"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`flex h-4.5 w-4.5 items-center justify-center rounded border ${
                        active ? "border-accent-rust bg-accent-rust/20" : "border-primary/20"
                      }`}
                    >
                      {active && <Check size={12} strokeWidth={3} className="text-accent-rust" />}
                    </span>
                    {a.label}
                  </span>
                  <span className="font-mono text-[12px] text-accent-rust">+{money(a.price)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Contact + brief */}
        <form onSubmit={onSubmit} className="space-y-3">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
            03 // Send the brief
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="scope-name" className="mb-1.5 block text-[13px] font-medium text-primary">Your name</label>
              <input
              id="scope-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-label="Your name"
              className="rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none"
            />
            </div>
            <div>
              <label htmlFor="scope-email" className="mb-1.5 block text-[13px] font-medium text-primary">Email address</label>
              <input
              id="scope-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              className="rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="scope-whatsapp" className="mb-1.5 block text-[13px] font-medium text-primary">WhatsApp / phone (optional)</label>
            <input
            id="scope-whatsapp"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="WhatsApp / phone (optional)"
            aria-label="WhatsApp or phone number, optional"
            className="w-full rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="scope-brief" className="mb-1.5 block text-[13px] font-medium text-primary">Project brief</label>
            <textarea
            id="scope-brief"
            required
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Project brief, goals, features, references (min. 20 characters)"
            aria-label="Project brief"
            rows={4}
            className="w-full resize-none rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none"
          />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)] disabled:opacity-60 sm:w-auto"
          >
            {pending ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                <Send size={15} strokeWidth={2.2} /> Send quote request
              </>
            )}
          </button>
          {feedback && (
            <p
              role="status"
              className={`rounded-xl border px-4 py-3 text-[13px] ${
                feedback.ok
                  ? "border-accent-emerald/40 bg-accent-emerald/10 text-accent-emerald"
                  : "border-accent-rust/40 bg-accent-rust/10 text-accent-rust"
              }`}
            >
              {feedback.msg}
            </p>
          )}
        </form>
      </div>

      {/* Live summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="bento-card rounded-2xl p-6">
          <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
            <Calculator size={14} strokeWidth={1.75} /> Live estimate
          </p>
          <motion.p
            key={total}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 font-mono text-4xl font-bold text-primary"
          >
            {money(total)}
          </motion.p>
          <p className="mt-1 text-xs text-muted">
            Tier base {money(tier.base)} + {selected.length} add-on
            {selected.length === 1 ? "" : "s"}
          </p>

          <div className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-sm">
            <p className="flex justify-between text-secondary">
              <span>Base, {tier.name}</span>
              <span className="font-mono text-primary">{money(tier.base)}</span>
            </p>
            {selected.map((a) => (
              <p key={a.id} className="flex justify-between text-secondary">
                <span>{a.label}</span>
                <span className="font-mono text-primary">+{money(a.price)}</span>
              </p>
            ))}
            <p className="flex items-center justify-between border-t border-border-subtle pt-3 text-secondary">
              <span className="flex items-center gap-2">
                <CalendarClock size={15} strokeWidth={1.75} /> Estimated delivery
              </span>
              <span className="font-mono font-bold text-primary">~{weeks} weeks</span>
            </p>
          </div>

          <p className="mt-5 flex items-start gap-2 rounded-xl border border-accent-emerald/25 bg-accent-emerald/10 px-3.5 py-3 text-xs leading-relaxed text-accent-emerald">
            <ShieldCheck size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            Includes the 60-day free maintenance warranty, bug fixes, uptime
            monitoring, security patches &amp; minor tweaks.
          </p>
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
            * Final fixed price confirmed in your proposal after the brief review.
          </p>
        </div>
      </aside>
    </div>
  );
}
