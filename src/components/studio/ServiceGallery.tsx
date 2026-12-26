"use client";

import { useState } from "react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { Layers, Sparkles, Shirt, Gem } from "lucide-react";

const CATEGORIES = [
  {
    id: "ecom",
    label: "E-commerce",
    icon: Layers,
    desc: "Clean hand-drawn clipping path with pristine white background.",
    beforeImg: "/images/studio-before.jpg",
    afterImg: "/images/studio-after.jpg",
    beforeLabel: "RAW PHOTO",
    afterLabel: "CLIPPED & CLEAN",
    beforeAlt: "Before: raw e-commerce product photo with messy background",
    afterAlt: "After: clean white background, clipped and color corrected",
  },
  {
    id: "apparel",
    label: "Apparel / Ghost",
    icon: Shirt,
    desc: "Clean neck joint and hollow mannequin removal for fashion catalogs.",
    beforeImg: "/images/studio-before.jpg", // dynamic fallback
    afterImg: "/images/studio-after.jpg",
    beforeLabel: "MANNEQUIN",
    afterLabel: "GHOST NECK JOINT",
    beforeAlt: "Before: apparel photo on a cluttered mannequin",
    afterAlt: "After: ghost mannequin with clean neck joint on white background",
  },
  {
    id: "jewelry",
    label: "Jewelry Masking",
    icon: Gem,
    desc: "Precision alpha masking for complex reflections, diamonds, and fine chains.",
    beforeImg: "/images/studio-before.jpg",
    afterImg: "/images/studio-after.jpg",
    beforeLabel: "UNTOUCHED RAW",
    afterLabel: "HIGH-END RETOUCHED",
    beforeAlt: "Before: unedited jewelry photo with dull reflections",
    afterAlt: "After: retouched jewelry with precision alpha masking",
  },
  {
    id: "tech",
    label: "Tech & Products",
    icon: Sparkles,
    desc: "Multi-layer color balance, dust cleanup, and custom drop shadow creation.",
    beforeImg: "/images/studio-before.jpg",
    afterImg: "/images/studio-after.jpg",
    beforeLabel: "STUDIO SHOT",
    afterLabel: "MARKETPLACE READY",
    beforeAlt: "Before: raw product photo with harsh lighting",
    afterAlt: "After: studio product shot with balanced color and drop shadow",
  },
];

export default function ServiceGallery() {
  const [activeTab, setActiveTab] = useState("ecom");

  const currentCategory = CATEGORIES.find((c) => c.id === activeTab) || CATEGORIES[0];

  return (
    <div className="space-y-6">
      {/* Category selector */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-border-subtle bg-elevated/40 p-1.5 backdrop-blur">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = cat.id === activeTab;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-accent text-obsidian shadow-[0_0_20px_-3px_rgba(6,182,212,0.5)]"
                  : "text-secondary hover:bg-white/5 hover:text-primary"
              }`}
            >
              <Icon size={15} strokeWidth={2} />
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Description hint */}
      <p className="text-xs text-muted">
        <span className="font-semibold text-accent">{currentCategory.label}:</span>{" "}
        {currentCategory.desc}
      </p>

      {/* Dynamic slider */}
      <BeforeAfterSlider
        beforeImg={currentCategory.beforeImg}
        afterImg={currentCategory.afterImg}
        beforeLabel={currentCategory.beforeLabel}
        afterLabel={currentCategory.afterLabel}
        beforeAlt={currentCategory.beforeAlt}
        afterAlt={currentCategory.afterAlt}
      />
    </div>
  );
}