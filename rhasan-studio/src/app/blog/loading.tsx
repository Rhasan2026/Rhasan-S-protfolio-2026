import { Bone, FluidGrid } from "@/components/dynamic/DynamicLayouts";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Bone className="mx-auto h-5 w-40 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-xl" />
      <FluidGrid cols={3} className="mt-12">
        {Array.from({ length: 6 }).map((_, i) => (
          <Bone key={i} className="h-64 rounded-2xl" />
        ))}
      </FluidGrid>
    </div>
  );
}