/**
 * Clean vector system blueprint for the interactive Architecture showcase.
 * Pure SVG so it stays crisp at any zoom and renders during SSR.
 */
export default function SystemBlueprintSvg() {
  return (
    <svg
      viewBox="0 0 820 340"
      width="100%"
      height="auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="RhasanStudio end-to-end platform architecture: Edge & Presentation, AI SaaS & RAG pipeline, Rust + REA engine, and the data, vector & DevOps layer"
      className="rounded-2xl"
    >
      <rect width="820" height="340" rx="16" fill="var(--color-card)" stroke="var(--border-subtle)" />
      {/* Tier 1: Edge & Next.js */}
      <rect x="24" y="24" width="772" height="58" rx="10" fill="var(--color-card)" stroke="#06B6D4" strokeOpacity="0.45" strokeWidth="1.5" />
      <text x="44" y="50" fill="#06B6D4" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">01 // EDGE &amp; PRESENTATION</text>
      <text x="44" y="69" fill="var(--color-foreground)" fontFamily="Inter, sans-serif" fontSize="13">Cloudflare WAF/SSL • Next.js 16 SSR/ISR • Three.js WebGL • Full SEO/GEO/AEO Schema</text>

      {/* Connectors */}
      <line x1="220" y1="82" x2="220" y2="118" stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="600" y1="82" x2="600" y2="118" stroke="#F97316" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Tier 2A: AI / RAG / FastAPI */}
      <rect x="24" y="118" width="374" height="96" rx="10" fill="var(--color-card)" stroke="#6366F1" strokeOpacity="0.5" strokeWidth="1.5" />
      <text x="44" y="144" fill="#6366F1" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">02A // AI SAAS &amp; RAG PIPELINE</text>
      <text x="44" y="166" fill="var(--color-foreground)" fontFamily="Inter, sans-serif" fontSize="13">Python FastAPI + 26-Model LLM Gateway</text>
      <text x="44" y="186" fill="var(--color-foreground)" fontFamily="Inter, sans-serif" fontSize="12" opacity="0.7">Hybrid RAG Retrieval • B2B Lead Enrichment</text>

      {/* Tier 2B: Rust + REA */}
      <rect x="422" y="118" width="374" height="96" rx="10" fill="var(--color-card)" stroke="#F97316" strokeOpacity="0.55" strokeWidth="1.5" />
      <text x="442" y="144" fill="#F97316" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">02B // RUST + REA ENGINE (&lt;5MS)</text>
      <text x="442" y="166" fill="var(--color-foreground)" fontFamily="Inter, sans-serif" fontSize="13">Rust (Axum/Tokio) + WASM Workers</text>
      <text x="442" y="186" fill="var(--color-foreground)" fontFamily="Inter, sans-serif" fontSize="12" opacity="0.7">REA Real-Time Event Bus &amp; Agent Routing</text>

      {/* Connectors to Data */}
      <line x1="220" y1="214" x2="220" y2="250" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="600" y1="214" x2="600" y2="250" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Tier 3: Data & DevOps */}
      <rect x="24" y="250" width="772" height="66" rx="10" fill="var(--color-card)" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.5" />
      <text x="44" y="276" fill="#10B981" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">03 // DATA, VECTOR &amp; DEVOPS SLA</text>
      <text x="44" y="297" fill="var(--color-foreground)" fontFamily="Inter, sans-serif" fontSize="13">Supabase PostgreSQL + pgvector • Prisma ORM • Docker &amp; GitHub Actions CI/CD • 60-Day Maintenance</text>
    </svg>
  );
}
