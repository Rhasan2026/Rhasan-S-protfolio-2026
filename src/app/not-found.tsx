import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-dot-grid relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
      {/* Ambient aurora glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[640px] -translate-x-1/2 rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(closest-side, rgba(6,182,212,0.16), rgba(99,102,241,0.08), transparent)",
        }}
      />
      <p className="relative font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
        / 404, Route Not Found
      </p>
      <h1
        aria-label="404"
        className="text-gradient-aurora relative mt-4 font-display text-[22vw] font-extrabold leading-none tracking-[-0.05em] sm:text-[10rem]"
      >
        404
      </h1>
      <h2 className="relative mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-primary sm:text-3xl">
        Lost in the graph.
      </h2>
      <p className="relative mt-3 max-w-md text-sm leading-relaxed text-secondary">
        This node doesn&apos;t exist, but the engineering does. Head back to
        the conversion hub and take it from there.
      </p>
      <Link
        href="/"
        className="btn-premium group relative mt-8 inline-flex items-center gap-2 overflow-hidden rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-all hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
      >
        Back to home
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
