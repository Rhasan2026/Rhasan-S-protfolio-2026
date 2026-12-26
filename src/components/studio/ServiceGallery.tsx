"use client";

import { useState } from "react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { Layers, Cpu, Shirt, Gem, PersonStanding } from "lucide-react";

const CATEGORIES = [
  {
    id: "ecom",
    label: "E-commerce",
    icon: Layers,
    desc: "Clean hand-drawn clipping path with pristine white background.",
    beforeImg: "/images/opt/studio-before.webp",
    afterImg: "/images/opt/studio-after.webp",
    beforeLabel: "RAW PHOTO",
    afterLabel: "CLIPPED & CLEAN",
    beforeAlt: "Before: raw sneaker photo on a dull beige background",
    afterAlt: "After: sneakers clipped onto a clean light studio background",
  },
  {
    id: "apparel",
    label: "Apparel / Footwear",
    icon: Shirt,
    desc: "Cluttered workshop shots become clean catalog photos, product untouched.",
    beforeImg: "/images/opt/boots-before.webp",
    afterImg: "/images/opt/boots-after.webp",
    beforeLabel: "WORKSHOP RAW",
    afterLabel: "WHITE-BACKGROUND READY",
    beforeAlt: "Before: suede boots on a cluttered wooden workbench",
    afterAlt: "After: suede boots on a clean white background",
  },
  {
    id: "jewelry",
    label: "Jewelry Masking",
    icon: Gem,
    desc: "Precision alpha masking for complex reflections, diamonds, and fine chains.",
    beforeImg: "/images/opt/earring-before.webp",
    afterImg: "/images/opt/earring-after.webp",
    beforeLabel: "STREET SNAPSHOT",
    afterLabel: "MASKED & RETOUCHED",
    beforeAlt: "Before: emerald earring photographed on a busy street",
    afterAlt: "After: emerald earring on a clean grey background, masked and retouched",
  },
  {
    id: "tech",
    label: "Tech & Products",
    icon: Cpu,
    desc: "Multi-layer color balance, dust cleanup, and custom drop shadow creation.",
    beforeImg: "/images/opt/espresso-before.webp",
    afterImg: "/images/opt/espresso-after.webp",
    beforeLabel: "KITCHEN SNAPSHOT",
    afterLabel: "COLOR-GRADED READY",
    beforeAlt: "Before: espresso machine photographed in a home kitchen",
    afterAlt: "After: espresso machine with professional color correction",
  },
  {
    id: "ghost",
    label: "Ghost Mannequin",
    icon: PersonStanding,
    desc: "Invisible mannequin effect: clean neck joint, removed stand and pure white background.",
    beforeImg: "/images/opt/trench-coat.webp",
    afterImg: "/images/opt/trench-clean.webp",
    beforeLabel: "ON MANNEQUIN STAND",
    afterLabel: "GHOST CLEAN",
    beforeAlt: "Before: trench coat on a mannequin stand against grey",
    afterAlt: "After: trench coat ghost-mannequin style on pure white",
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
                  ? "bg-accent-solid text-obsidian shadow-[0_0_20px_-3px_rgba(6,182,212,0.5)]"
                  : "text-secondary hover:bg-primary/[0.06] hover:text-primary"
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