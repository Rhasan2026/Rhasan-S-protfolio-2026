"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import RhLogo from "@/components/ui/RhLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/dashboard", label: "HRM & CRM" },
  { href: "/studio", label: "Studio" },
  { href: "/auth", label: "Sign In" },
  { href: "/growth", label: "Growth" },
  { href: "/free-tools", label: "Free Tools" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A11y: Escape dismisses the mobile drawer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close the drawer whenever the route changes — adjusted during render
  // (React's recommended pattern; avoids a cascading effect render).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-2 sm:px-6 lg:px-8">
      {/* Gradient hairline shell — a 1px aurora outline that intensifies
          once the user scrolls. The nav floats inside it. */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full max-w-[1270px] rounded-[16px] p-px transition-all duration-500 ${
          scrolled
            ? "bg-gradient-to-r from-cyan-400/0 via-cyan-400/45 to-indigo-400/0 shadow-[0_10px_50px_-14px_rgba(6,182,212,0.38)]"
            : "bg-gradient-to-r from-white/5 via-white/10 to-white/5"
        }`}
      >
        <nav
          className={`glass-surface flex w-full items-center justify-between rounded-[15px] px-3 transition-all duration-500 sm:px-4 ${
            scrolled ? "py-1 sm:py-1.5" : "py-1.5 sm:py-2"
          }`}
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            aria-label="RhasanStudio — home"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
          >
            <RhLogo size={28} className="text-accent" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`group relative whitespace-nowrap rounded-xl px-2 py-1.5 text-sm font-medium transition-colors duration-200 sm:px-2.5 xl:px-3.5 ${
                      active ? "text-primary" : "text-secondary hover:text-primary"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navActivePill"
                        className="absolute inset-0 rounded-xl bg-foreground/[0.07] ring-1 ring-foreground/10"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                    {/* Hover glow dot — pops in beneath inactive links */}
                    {!active && (
                      <span
                        aria-hidden
                        className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent opacity-0 shadow-[0_0_8px_rgba(6,182,212,0.9)] transition-all duration-300 group-hover:opacity-100"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <span className="hidden items-center gap-2 rounded-full border border-border-subtle bg-elevated px-2.5 py-1.5 font-mono text-[10px] text-accent-emerald xl:flex">
              <span className="status-pulse relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-emerald" />
              OPEN FOR PROJECTS
            </span>
            <ThemeToggle />
            <Link
              href="/services#quote"
              className="btn-premium group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-accent px-3 py-1.5 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_24px_-6px_rgba(6,182,212,0.6)] sm:px-3.5"
            >
              Get a Quote
              <ArrowUpRight
                size={15}
                strokeWidth={2.2}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle text-primary transition-colors hover:bg-foreground/[0.06] active:scale-95 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.div>

      {/* Mobile drawer — scrim + glass panel with staggered link entrance */}
      <AnimatePresence>
        {open && (
          <>
            {/* Full-screen scrim — isolates the drawer from page content */}
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="fixed inset-0 z-40 cursor-default bg-black/50 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-[62px] z-50 rounded-2xl border border-border-subtle bg-card/[0.97] p-3 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.5)] backdrop-blur-2xl md:hidden"
            >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.28 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                        active
                          ? "bg-accent/10 text-primary ring-1 ring-accent/25"
                          : "text-secondary hover:bg-foreground/[0.06] hover:text-primary"
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span
                          aria-hidden
                          className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(6,182,212,0.9)]"
                        />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <Link
              href="/services#quote"
              onClick={() => setOpen(false)}
              className="btn-premium relative mt-2 flex items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-obsidian"
            >
              Get a Quote <ArrowUpRight size={15} strokeWidth={2.2} />
            </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
