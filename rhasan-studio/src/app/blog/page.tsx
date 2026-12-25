import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog";
import TrustStrip from "@/components/ui/TrustStrip";
import FinalCta from "@/components/ui/FinalCta";
import { Reveal } from "@/components/dynamic/DynamicLayouts";

export const metadata: Metadata = {
  title: "Blog — RhasanStudio",
  description:
    "Engineering notes, SEO/GEO/AEO playbooks, and post-production workflows from RhasanStudio.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <div className="bg-dot-grid">
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
          / Blog
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
          Notes from the studio.
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-secondary">
          Engineering architecture, SEO/GEO/AEO strategy, and high-volume
          post-production workflows.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} y={20} blur={8}>
              <article className="bento-card h-full rounded-2xl p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {p.date} · <Clock size={10} className="inline" /> {p.readMinutes} min
                </p>
                <h2 className="mt-3 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-primary">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border-subtle bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  Read post <ArrowRight size={14} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <TrustStrip />

      <FinalCta />
    </div>
  );
}