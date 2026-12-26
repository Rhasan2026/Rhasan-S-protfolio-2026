import Link from "next/link";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/components/seo/JsonLdSchema";
import { WHATSAPP_URL } from "@/lib/site";

/**
 * Visible FAQ + conversion CTA band (AEO/CRO).
 * Questions mirror the FAQPage structured data emitted site-wide from
 * FAQ_ITEMS (src/components/seo/JsonLdSchema.tsx): Google requires FAQ
 * rich results to match visible content, so both read the same source.
 * Native <details> accordions: accessible, no client JS needed.
 */
export default function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
        / Answers, upfront
      </p>
      <h2 id="faq-heading" className="mt-3 text-3xl font-bold sm:text-4xl">
        Questions clients ask
      </h2>
      <p className="mt-3 max-w-2xl text-secondary">
        Straight answers on pricing, code ownership, turnaround and where we&apos;re
        based, before you spend a minute on a sales call.
      </p>

      <div className="mt-8 space-y-3">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-border-subtle bg-elevated/60 px-5 py-4 open:border-accent/50"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:hidden [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown
                size={18}
                strokeWidth={2}
                className="shrink-0 text-accent transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-secondary">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-border-subtle bg-elevated/60 p-6 text-center sm:p-8">
        <h3 className="text-xl font-bold">Ready to start your project?</h3>
        <p className="mx-auto mt-2 max-w-xl text-sm text-secondary">
          Tell us what you&apos;re building and get a fixed-price estimate, or test the
          studio with 3 images edited free, no payment required.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-400"
          >
            Get a free quote <ArrowRight size={16} strokeWidth={2.25} />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent"
          >
            <MessageCircle size={16} strokeWidth={2} /> Chat on WhatsApp
          </a>
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent"
          >
            Try 3 images free <ArrowRight size={16} strokeWidth={2.25} />
          </Link>
        </div>
      </div>
    </section>
  );
}
