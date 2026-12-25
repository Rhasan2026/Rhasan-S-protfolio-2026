export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="rhasanGrad"
          x1="4"
          y1="4"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient
          id="glassFill"
          x1="0"
          y1="0"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {/* Outer Hexagonal Frame */}
      <path
        d="M22 3L38.5 12.5V31.5L22 41L5.5 31.5V12.5L22 3Z"
        fill="url(#glassFill)"
        stroke="url(#rhasanGrad)"
        strokeWidth="1.75"
      />
      {/* Geometric R + H Architectural Monogram */}
      <path
        d="M14 14H22.5C25.2614 14 27.5 16.2386 27.5 19C27.5 21.7614 25.2614 24 22.5 24H14V14Z"
        stroke="#FAFAFA"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 14V30M21.5 24L27.5 30M30 14V30M24 22H30"
        stroke="#FAFAFA"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Neural Accent Node */}
      <circle cx="30" cy="14" r="2.5" fill="#06B6D4" />
    </svg>
  );
}

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-primary">
          Rhasan<span className="text-accent">@dev</span>
        </span>
        <span className="mt-1 block font-mono text-[9px] font-bold tracking-[0.28em] text-muted uppercase">
          RhasanStudio
        </span>
      </span>
    </span>
  );
}
