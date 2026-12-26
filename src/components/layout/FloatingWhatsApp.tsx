"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

/**
 * Floating WhatsApp entry point (desktop/tablet).
 * Mobile visitors get the sticky CTA bar instead (StickyMobileCta), so
 * the two never overlap. Hidden on /admin: signed-out admin screens
 * should not advertise chat shortcuts to the operator's own console.
 */
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-[max(1.25rem,env(safe-area-inset-left))] z-40 hidden h-12 w-12 items-center justify-center rounded-full bg-accent-emerald-solid text-obsidian shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] transition-transform hover:scale-105 active:scale-95 lg:flex"
    >
      <MessageCircle size={22} strokeWidth={2} aria-hidden />
    </a>
  );
}
