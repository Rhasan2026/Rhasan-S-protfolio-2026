import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Clock, Check } from "lucide-react";
import { BLOG_POSTS, getPost } from "@/lib/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import FinalCta from "@/components/ui/FinalCta";
import TrustStrip from "@/components/ui/TrustStrip";
import { Reveal, WordReveal } from "@/components/dynamic/DynamicLayouts";

const SITE = "https://rhasanstudio.com";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — RhasanStudio`,
    description: post.description,
    keywords: [post.title, ...post.tags, "RhasanStudio"],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.description, url: `/blog/${post.slug}` },
  };
}

async function BlogContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "RhasanStudio", url: SITE },
    mainEntityOfPage: `${SITE}/blog/${slug}`,
  };

  const others = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-dot-grid">
      <JsonLd data={articleJsonLd} />
      <section className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
        >
          <ArrowLeft size={14} /> Back to blog
        </Link>
        <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
          / Blog · {post.date} · <Clock size={11} className="inline" /> {post.readMinutes} min
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
          <WordReveal text={post.title} />
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-secondary">{post.description}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <span key={t} className="rounded-md border border-border-subtle bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
              {t}
            </span>
          ))}
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="space-y-8">
          {post.content.map((block, i) => (
            <Reveal key={i} delay={i * 0.06} y={16} blur={6}>
              <div>
                {block.heading && (
                  <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary">
                    {block.heading}
                  </h2>
                )}
                {block.body && (
                  <p className="mt-3 text-[15px] leading-relaxed text-secondary">{block.body}</p>
                )}
                {block.bullets && block.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {block.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-secondary">
                        <span aria-hidden className="mt-[0.6em] inline-block h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-12">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
              / FAQ
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              Frequently asked.
            </h2>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {post.faqs.map((f) => (
                <div key={f.q} className="bento-card rounded-2xl p-5">
                  <h3 className="flex items-start gap-2 text-[14px] font-semibold leading-snug text-primary">
                    <Check size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent" />
                    {f.q}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-secondary">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
          More posts
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/blog/${o.slug}`}
              className="rounded-xl border border-border-subtle bg-card px-4 py-2.5 text-[13px] font-medium text-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              {o.title} →
            </Link>
          ))}
        </div>
      </section>

      <FinalCta />
      <TrustStrip />
    </div>
  );
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense>
      <BlogContent params={params} />
    </Suspense>
  );
}