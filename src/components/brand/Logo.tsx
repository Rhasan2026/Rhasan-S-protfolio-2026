export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="rhasanGrad"
          x1="20"
          y1="18"
          x2="100"
          y2="102"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient
          id="glassFill"
          x1="20"
          y1="18"
          x2="100"
          y2="102"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#6366F1" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      {/* Top isometric bridge */}
      <path
        d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z"
        fill="url(#glassFill)"
        stroke="url(#rhasanGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Left R face */}
      <path
        d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z"
        fill="url(#glassFill)"
        stroke="url(#rhasanGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z"
        fill="#09090B"
        stroke="url(#rhasanGrad)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Right H face */}
      <path
        d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z"
        fill="url(#glassFill)"
        stroke="url(#rhasanGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Circuit nodes */}
      <circle cx="50" cy="31" r="3.4" fill="#22D3EE" />
      <circle cx="31.5" cy="62" r="2.8" fill="#22D3EE" />
      <circle cx="66" cy="72" r="3" fill="#22D3EE" />
      <circle cx="88.5" cy="59" r="3" fill="#22D3EE" />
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
