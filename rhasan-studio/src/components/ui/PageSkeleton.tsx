/**
 * Route-level loading skeletons — every route gets its own shimmer
 * layout mirroring the real page structure, so navigation always
 * feels instant and intentional (no blank flash, ever).
 */

function Bone({ className }: { className?: string }) {
  return <div className={`shimmer rounded-xl ${className ?? ""}`} aria-hidden />;
}

export function SkeletonChip({ className }: { className?: string }) {
  return <Bone className={`h-8 w-28 rounded-full ${className ?? ""}`} />;
}

/** Home — hero stack, tab pills, bento grid */
export function HomeSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <SkeletonChip />
        <Bone className="mt-6 h-14 w-full max-w-3xl" />
        <Bone className="mt-4 h-14 w-full max-w-2xl" />
        <Bone className="mt-6 h-5 w-full max-w-xl" />
        <div className="mt-10 flex gap-3">
          {[0, 1, 2].map((i) => (
            <SkeletonChip key={i} />
          ))}
        </div>
        <Bone className="mt-8 h-72 w-full max-w-4xl rounded-3xl" />
      </div>
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Bone key={i} className="h-44 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

/** Services — pricing tiers + calculator panel */
export function ServicesSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Bone className="mx-auto h-5 w-40 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-2xl" />
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} className="h-64 rounded-2xl" />
        ))}
      </div>
      <Bone className="mt-10 h-96 w-full rounded-3xl" />
    </div>
  );
}

/** Studio — before/after stage + rate cards */
export function StudioSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Bone className="mx-auto h-5 w-36 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-xl" />
      <Bone className="mt-12 h-80 w-full rounded-3xl" />
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Bone key={i} className="h-52 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

/** Growth — funnel tiers + metrics */
export function GrowthSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Bone className="mx-auto h-5 w-44 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-2xl" />
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        <Bone className="h-80 rounded-2xl" />
        <Bone className="h-80 rounded-2xl" />
        <Bone className="h-80 rounded-2xl" />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

/** Free tools — tool cards + e-book vault grid */
export function FreeToolsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Bone className="mx-auto h-5 w-40 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-xl" />
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <Bone className="h-96 rounded-2xl" />
        <Bone className="h-96 rounded-2xl" />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} className="h-48 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

/** About — founder profile + timeline */
export function AboutSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center">
        <Bone className="h-28 w-28 rounded-full" />
        <Bone className="mt-6 h-10 w-72" />
        <Bone className="mt-4 h-5 w-full max-w-lg" />
      </div>
      <div className="mt-14 space-y-4">
        {[0, 1, 2].map((i) => (
          <Bone key={i} className="h-32 w-full rounded-2xl" />
        ))}
      </div>
      <Bone className="mt-8 h-64 w-full rounded-3xl" />
    </div>
  );
}
