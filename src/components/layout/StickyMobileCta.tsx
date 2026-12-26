"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

/**
 * Sticky mobile conversion bar (below lg only).
 * Keeps the two highest-intent actions visible at thumb reach on every
 * scrolling page: get a quote, or chat on WhatsApp. Desktop uses the
 * floating WhatsApp button instead. Hidden on /admin screens.
 * The footer grants extra bottom padding on mobile so the bar never
 * covers footer content.
 */
export default function StickyMobileCta() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Quick actions"
      className="dark-island fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-obsidian/85 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto flex max-w-md gap-2.5 px-4">
        <Link
          href="/services#quote"
          className="flex flex-1 items-center justify-center rounded-xl bg-accent-solid px-4 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-400"
        >
          Get a Free Quote
        </Link>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
        >
          <MessageCircle size={16} strokeWidth={2} aria-hidden /> WhatsApp
        </a>
      </div>
    </nav>
  );
}
