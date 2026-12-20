import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-dot-grid flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
        / 404 — Route Not Found
      </p>
      <h1 className="mt-3 font-display text-5xl font-extrabold tracking-[-0.03em] text-primary">
        Lost in the graph.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-secondary">
        This page doesn&apos;t exist — but the engineering does. Head back to
        the conversion hub and take it from there.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-obsidian transition-all hover:bg-cyan-400"
      >
        Back to home
      </Link>
    </div>
  );
}
