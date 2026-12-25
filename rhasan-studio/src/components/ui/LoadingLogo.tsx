"use client";

const CSS = `
@keyframes rhStrokeDraw {
  0% { stroke-dashoffset: 1; }
  100% { stroke-dashoffset: 0; }
}
@keyframes rhNodePulse {
  0%, 100% { opacity: 0.35; r: 2.4; }
  50% { opacity: 1; r: 3.6; }
}
@keyframes rhFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
}
@keyframes rhShimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.rh-loader-stroke {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: rhStrokeDraw 1.6s ease-in-out infinite alternate;
}
.rh-loader-node {
  animation: rhNodePulse 1.6s ease-in-out infinite;
}
.rh-loading-wrap {
  animation: rhFloat 3s ease-in-out infinite;
}
.rh-shimmer-bar {
  position: relative;
  overflow: hidden;
}
.rh-shimmer-bar::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
  animation: rhShimmer 1.8s linear infinite;
}
`;

export default function LoadingLogo() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="flex flex-col items-center justify-center gap-6 py-24">
        <div className="rh-loading-wrap">
          <svg
            id="svg-loading-logo"
            width="104"
            height="104"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="RhasanStudio Loading Logo"
          >
            <defs>
              <linearGradient id="loadRhGrad" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="50%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <linearGradient id="loadRhGlass" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#6366F1" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.16" />
              </linearGradient>
            </defs>
            <path className="rh-loader-stroke" d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z" fill="url(#loadRhGlass)" stroke="url(#loadRhGrad)" strokeWidth="2.8" strokeLinejoin="round" />
            <path className="rh-loader-stroke" style={{ animationDelay: "0.25s" }} d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z" fill="url(#loadRhGlass)" stroke="url(#loadRhGrad)" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z" fill="#09090B" stroke="url(#loadRhGrad)" strokeWidth="2" strokeLinejoin="round" />
            <path className="rh-loader-stroke" style={{ animationDelay: "0.5s" }} d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z" fill="url(#loadRhGlass)" stroke="url(#loadRhGrad)" strokeWidth="2.8" strokeLinejoin="round" />
            <circle className="rh-loader-node" cx="50" cy="31" r="3.4" fill="#22D3EE" />
            <circle className="rh-loader-node" style={{ animationDelay: "0.35s" }} cx="31.5" cy="62" r="2.8" fill="#22D3EE" />
            <circle className="rh-loader-node" style={{ animationDelay: "0.7s" }} cx="66" cy="72" r="3" fill="#22D3EE" />
            <circle className="rh-loader-node" style={{ animationDelay: "1.05s" }} cx="88.5" cy="59" r="3" fill="#22D3EE" />
          </svg>
        </div>
        <div className="rh-shimmer-bar h-1.5 w-40 rounded-full bg-foreground/10" />
      </div>
    </>
  );
}