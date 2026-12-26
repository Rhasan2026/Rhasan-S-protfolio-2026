"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/growth", label: "Growth" },
  { href: "/free-tools", label: "Free Tools" },
  { href: "/about", label: "About" },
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
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      {/* Gradient hairline shell — a 1px aurora outline that intensifies
          once the user scrolls. The nav floats inside it. */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full max-w-6xl rounded-[18px] p-px transition-all duration-500 ${
          scrolled
            ? "bg-gradient-to-r from-cyan-400/0 via-cyan-400/45 to-indigo-400/0 shadow-[0_10px_50px_-14px_rgba(6,182,212,0.38)]"
            : "bg-gradient-to-r from-white/5 via-white/10 to-white/5"
        }`}
      >
        <nav
          className={`glass-surface flex w-full items-center justify-between rounded-[17px] px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled ? "py-2" : ""
          }`}
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            aria-label="Rhasan@dev (RhasanStudio) — home"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
          >
            <Logo size={32} />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`group relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      active ? "text-primary" : "text-secondary hover:text-primary"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navActivePill"
                        className="absolute inset-0 rounded-xl bg-white/[0.07] ring-1 ring-white/10"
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

          <div className="hidden items-center gap-3 lg:flex">
            <span className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3 py-1.5 font-mono text-[11px] text-accent-emerald">
              <span className="status-pulse relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-emerald" />
              OPEN FOR PROJECTS
            </span>
            <ThemeToggle />
            <Link
              href="/services#quote"
              className="btn-premium group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_24px_-6px_rgba(6,182,212,0.6)]"
            >
              Get a Quote
              <ArrowUpRight
                size={15}
                strokeWidth={2.2}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <ThemeToggle />
          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle text-primary transition-colors hover:bg-white/[0.06] active:scale-95 lg:hidden"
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
              className="fixed inset-0 z-40 cursor-default bg-obsidian/70 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-[76px] z-50 rounded-2xl border border-border-subtle bg-[#111114]/[0.97] p-3 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl lg:hidden"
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
                          : "text-secondary hover:bg-white/[0.06] hover:text-primary"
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
