"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Upload, Loader2, Download, Trash2, Zap } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Item = {
  id: string;
  name: string;
  originalSize: number;
  blobUrl: string;
  outputSize: number;
  width: number;
  height: number;
  type: string;
};

function fmt(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

/**
 * 100% client-side HTML5 Canvas image compressor & PNG/JPG → WebP converter.
 * Zero server cost — everything runs in your browser.
 */
export default function ImageCompressor() {
  const [items, setItems] = useState<Item[]>([]);
  const [quality, setQuality] = useState(0.82);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<Item[]>([]);

  // Keep the ref in sync via effect (no ref access during render).
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  // Revoke every remaining blob URL when the tool unmounts (no leaks).
  useEffect(() => {
    return () => {
      itemsRef.current.forEach((i) => URL.revokeObjectURL(i.blobUrl));
    };
  }, []);

  const processFiles = async (files: FileList | File[]) => {
    setBusy(true);
    const next: Item[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      try {
        const bitmap = await createImageBitmap(file);
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;
        ctx.drawImage(bitmap, 0, 0);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/webp", quality)
        );
        if (!blob) continue;
        next.push({
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name.replace(/\.[^.]+$/, "") + ".webp",
          originalSize: file.size,
          blobUrl: URL.createObjectURL(blob),
          outputSize: blob.size,
          width: bitmap.width,
          height: bitmap.height,
          type: "image/webp",
        });
        bitmap.close?.();
      } catch {
        // skip unreadable file
      }
    }
    setItems((prev) => [...next, ...prev]);
    setBusy(false);
  };

  const onPick = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) void processFiles(e.target.files);
    e.target.value = "";
  };

  const remove = (id: string) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.blobUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const totalSaved =
    items.reduce((s, i) => s + (i.originalSize - i.outputSize), 0) || 0;
  const avgReduction =
    items.length > 0
      ? Math.max(
          0,
          Math.round(
            (totalSaved / items.reduce((s, i) => s + i.originalSize, 0)) * 100
          )
        )
      : 0;

  return (
    <div className="space-y-5">
      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          void processFiles(e.dataTransfer.files);
        }}
        className={`bento-card flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-dashed p-10 text-center transition-all duration-200 ${
          dragOver ? "border-accent/70 bg-accent/[0.06]" : ""
        }`}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        aria-label="Upload images to compress into WebP"
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
      >
        {busy ? (
          <Loader2 size={28} className="animate-spin text-accent" />
        ) : (
          <Upload size={28} strokeWidth={1.75} className="text-accent" />
        )}
        <p className="text-sm font-semibold text-primary">
          Drop images here, or click to browse
        </p>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          PNG &amp; JPG → WebP, converted 100% in your browser. Nothing is ever
          uploaded to a server.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={onPick}
        />
      </div>

      {/* Quality + stats */}
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border-subtle bg-card px-5 py-4">
        <label htmlFor="webp-quality" className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
          Quality · {Math.round(quality * 100)}%
        </label>
        <input
          id="webp-quality"
          type="range"
          min={0.3}
          max={0.95}
          step={0.01}
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="h-1.5 w-44 cursor-pointer appearance-none rounded-full bg-elevated accent-[#06B6D4]"
        />
        {items.length > 0 && (
          <span className="ml-auto flex items-center gap-2 font-mono text-[12px] text-accent-emerald">
            <Zap size={13} strokeWidth={2.2} />
            {avgReduction}% smaller · {fmt(totalSaved)} saved
          </span>
        )}
      </div>

      {/* Results */}
      {items.length > 0 && (
        <ul className="space-y-2.5">
          {items.map((i) => (
            <li
              key={i.id}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-border-subtle bg-card px-4 py-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.blobUrl} alt="" className="h-11 w-11 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-primary">{i.name}</p>
                <p className="font-mono text-[11px] text-muted">
                  {i.width}×{i.height} · {fmt(i.originalSize)} → {fmt(i.outputSize)}
                </p>
              </div>
              <span className="rounded-lg border border-accent-emerald/30 bg-accent-emerald/10 px-2.5 py-1 font-mono text-[11px] text-accent-emerald">
                −{Math.max(0, Math.round((1 - i.outputSize / i.originalSize) * 100))}%
              </span>
              <a
                href={i.blobUrl}
                download={i.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent/50 bg-accent/10 px-3 py-1.5 text-[12.5px] font-semibold text-accent transition-colors hover:bg-accent/20"
              >
                <Download size={13} strokeWidth={2.2} /> Save
              </a>
              <button
                onClick={() => remove(i.id)}
                aria-label={`Remove ${i.name}`}
                className="rounded-lg border border-border-subtle p-1.5 text-muted transition-colors hover:text-accent-rust"
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Funnel CTA */}
      <Link
        href="/studio"
        className="group flex items-center justify-between gap-4 rounded-2xl border border-accent/30 bg-accent/[0.06] px-5 py-4 text-sm transition-colors hover:bg-accent/[0.12]"
      >
        <span className="text-secondary">
          Running an e-commerce store? Get <span className="font-semibold text-primary">3 images professionally edited free</span> — hand-drawn clipping paths included.
        </span>
        <ArrowRight size={17} strokeWidth={2.2} className="shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
