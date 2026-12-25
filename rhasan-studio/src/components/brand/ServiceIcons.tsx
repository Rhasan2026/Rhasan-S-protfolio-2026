/**
 * RhasanStudio custom dual-tone agency service icons (24×24 grid).
 * These pillar icons are intentionally distinct from generic lucide UI icons
 * so the six core offerings stand out visually across the platform.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(size?: number) {
  return {
    width: size ?? 28,
    height: size ?? 28,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };
}

/** 1. Rust Systems, Microservices & WebAssembly */
export function RustSystemsIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="8" fill="#F97316" fillOpacity="0.15" stroke="#F97316" strokeWidth="1.75" />
      <path
        d="M12 2V5M12 19V22M2 12H5M19 12H22M4.93 4.93L7.05 7.05M16.95 16.95L19.07 19.07M19.07 4.93L16.95 7.05M7.05 16.95L4.93 19.07"
        stroke="#F97316"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M9.5 15V9H13C14.1 9 15 9.9 15 11C15 12.1 14.1 13 13 13H9.5M13 13L15 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 2. REA — Real-Time Enterprise Architecture & Recommendation Engine Agents */
export function ReaEngineIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <polygon
        points="12,2 21,6.5 21,17.5 12,22 3,17.5 3,6.5"
        fill="#06B6D4"
        fillOpacity="0.14"
        stroke="#06B6D4"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M13 7L9.5 12.5H12.5L11 17L14.5 11.5H11.5L13 7Z"
        fill="#10B981"
        stroke="#10B981"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="2" r="1.5" fill="#6366F1" />
      <circle cx="21" cy="17.5" r="1.5" fill="#6366F1" />
      <circle cx="3" cy="17.5" r="1.5" fill="#6366F1" />
    </svg>
  );
}

/** 3. Full-Stack Next.js, Prisma & PostgreSQL */
export function FullStackIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="2" y="3" width="20" height="7" rx="2" fill="#06B6D4" fillOpacity="0.15" stroke="#06B6D4" strokeWidth="1.75" />
      <rect x="2" y="14" width="20" height="7" rx="2" fill="#6366F1" fillOpacity="0.15" stroke="#6366F1" strokeWidth="1.75" />
      <circle cx="6" cy="6.5" r="1" fill="#06B6D4" />
      <circle cx="6" cy="17.5" r="1" fill="#10B981" />
      <path d="M10 6.5H18M10 17.5H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** 4. AI SaaS & pgvector RAG Pipeline */
export function RagPipelineIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="4" fill="#06B6D4" fillOpacity="0.2" stroke="#06B6D4" strokeWidth="1.75" />
      <circle cx="4" cy="5" r="2" stroke="#6366F1" strokeWidth="1.75" />
      <circle cx="20" cy="5" r="2" stroke="#6366F1" strokeWidth="1.75" />
      <circle cx="4" cy="19" r="2" stroke="#10B981" strokeWidth="1.75" />
      <circle cx="20" cy="19" r="2" stroke="#10B981" strokeWidth="1.75" />
      <path
        d="M5.7 6.5L9.2 9.5M18.3 6.5L14.8 9.5M5.7 17.5L9.2 14.5M18.3 17.5L14.8 14.5"
        stroke="#A1A1AA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 5. Three.js 3D Web & Interactive Experiences */
export function ThreeJsIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <polygon
        points="12,2 21,7 21,17 12,22 3,17 3,7"
        fill="#6366F1"
        fillOpacity="0.15"
        stroke="#6366F1"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <polyline points="3.3,7.2 12,12.2 20.7,7.2" stroke="#06B6D4" strokeWidth="1.75" fill="none" />
      <line x1="12" y1="22" x2="12" y2="12.2" stroke="#06B6D4" strokeWidth="1.75" />
    </svg>
  );
}

/** 6. SEO, GEO & AEO Search Dominance */
export function SeoGrowthIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path
        d="M3 17L9 11L13 15L21 7"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15 7H21V13" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="11" r="2" fill="#09090B" stroke="#06B6D4" strokeWidth="1.75" />
    </svg>
  );
}

/** 7. Pro Image Studio & Pen-Tool Clipping Path */
export function StudioIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path
        d="M12 19L19 12L22 15L15 22L12 19Z"
        fill="#06B6D4"
        fillOpacity="0.2"
        stroke="#06B6D4"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M18 13L16.5 5.5L2 2L5.5 16.5L13 18L18 13Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M2 2L9.5 9.5" stroke="#6366F1" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="11" cy="11" r="1.5" fill="#06B6D4" />
    </svg>
  );
}
