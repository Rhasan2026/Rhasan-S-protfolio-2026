/**
 * Hand-rolled SVG/CSS charts for the /work demos.
 * Zero-dependency by design: the site ships no chart library, so donut,
 * line and bar views are computed inline against the obsidian tokens.
 */

export function Donut({
  data,
  size = 168,
  stroke = 22,
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
  stroke?: number;
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const radius = (size - stroke) / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const segments = data.map((segment, i) => {
    const fraction = segment.value / total;
    const dash = fraction * circumference;
    const startOffset =
      (data.slice(0, i).reduce((sum, d) => sum + d.value, 0) / total) * circumference;
    return { ...segment, fraction, dash, startOffset };
  });
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      role="img"
      aria-label={`Donut chart: ${data.map((d) => `${d.label} ${d.value}`).join(", ")}`}
      className="shrink-0"
    >
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(148,163,184,0.25)" strokeWidth={stroke} />
      {segments.map((segment) => (
        <circle
          key={segment.label}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={segment.color}
          strokeWidth={stroke}
          strokeDasharray={`${Math.max(segment.dash - 3, 0)} ${circumference - segment.dash + 3}`}
          strokeDashoffset={-segment.startOffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        >
          <title>{`${segment.label}: ${segment.value} (${Math.round(segment.fraction * 100)}%)`}</title>
        </circle>
      ))}
      <text x="50%" y="47%" textAnchor="middle" className="fill-primary font-display text-[26px] font-extrabold">
        {total}
      </text>
      <text x="50%" y="59%" textAnchor="middle" className="fill-muted font-mono text-[9px] font-bold tracking-[0.2em] uppercase">
        People
      </text>
    </svg>
  );
}

export function LineChart({
  data,
  height = 150,
  color = "#06B6D4",
  label,
}: {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  label: string;
}) {
  const width = 560;
  const padX = 34;
  const padTop = 18;
  const padBottom = 28;
  const values = data.map((d) => d.value);
  const min = Math.floor(Math.min(...values) - 4);
  const max = Math.ceil(Math.max(...values) + 4);
  const scaleX = (i: number) => padX + (i * (width - padX * 2)) / Math.max(data.length - 1, 1);
  const scaleY = (v: number) => padTop + (1 - (v - min) / (max - min || 1)) * (height - padTop - padBottom);
  const points = data.map((d, i) => `${scaleX(i)},${scaleY(d.value)}`).join(" ");
  const area = `${padX},${height - padBottom} ${points} ${width - padX},${height - padBottom}`;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={label}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1={padX}
          x2={width - padX}
          y1={padTop + f * (height - padTop - padBottom)}
          y2={padTop + f * (height - padTop - padBottom)}
          stroke="rgba(148,163,184,0.18)"
          strokeWidth="1"
        />
      ))}
      <polygon points={area} fill="url(#lineFill)" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {data.map((d, i) => (
        <g key={d.label}>
          <circle cx={scaleX(i)} cy={scaleY(d.value)} r="4" className="fill-card" stroke={color} strokeWidth="2.5">
            <title>{`${d.label}: ${d.value}%`}</title>
          </circle>
          <text x={scaleX(i)} y={height - 8} textAnchor="middle" className="fill-muted font-mono text-[10px]">
            {d.label}
          </text>
          <text x={scaleX(i)} y={scaleY(d.value) - 10} textAnchor="middle" className="fill-primary font-mono text-[11px] font-bold">
            {d.value}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function BarRow({
  label,
  value,
  max = 100,
  color = "#06B6D4",
  suffix = "%",
}: {
  label: string;
  value: number;
  max?: number;
  color?: string;
  suffix?: string;
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-medium text-secondary">{label}</span>
        <span className="font-mono text-[13px] font-bold text-primary">
          {value}
          {suffix}
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-primary/[0.08]" role="img" aria-label={`${label}: ${value}${suffix}`}>
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
