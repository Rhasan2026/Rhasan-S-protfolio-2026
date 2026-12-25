"use client";

import { useState } from "react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { Layers, Shirt, Gem, Palette } from "lucide-react";

const CATEGORIES = [
  {
    id: "ecom",
    label: "E-commerce",
    icon: Layers,
    desc: "Clean hand-drawn clipping path with pristine white background.",
    beforeImg: "/images/trench-before.jpg",
    afterImg: "/images/trench-after.jpg",
    beforeLabel: "MANNEQUIN SHOT",
    afterLabel: "CLIPPED & CLEAN",
  },
  {
    id: "apparel",
    label: "Apparel / Ghost",
    icon: Shirt,
    desc: "Seamless neck joint and hollow mannequin removal for fashion catalogs.",
    beforeImg: "/images/boots-before.jpg",
    afterImg: "/images/boots-after.jpg",
    beforeLabel: "WORKBENCH RAW",
    afterLabel: "STUDIO CLEAN",
  },
  {
    id: "jewelry",
    label: "Jewelry Masking",
    icon: Gem,
    desc: "Precision alpha masking for complex reflections, diamonds, and fine chains.",
    beforeImg: "/images/earring-before.jpg",
    afterImg: "/images/earring-after.jpg",
    beforeLabel: "PLAIN BACKDROP",
    afterLabel: "STYLED SCENE",
  },
  {
    id: "tech",
    label: "Tech & Products",
    icon: Palette,
    desc: "Multi-layer color balance, dust cleanup, and custom drop shadow creation.",
    beforeImg: "/images/espresso-before.jpg",
    afterImg: "/images/espresso-after.jpg",
    beforeLabel: "STUDIO SHOT",
    afterLabel: "COLOR CORRECTED",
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
                  : "text-secondary hover:bg-foreground/5 hover:text-primary"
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
      />
    </div>
  );
}