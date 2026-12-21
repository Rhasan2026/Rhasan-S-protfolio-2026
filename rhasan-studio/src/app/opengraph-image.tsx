import { ImageResponse } from "next/og";

/**
 * Site-wide Open Graph / Twitter card (app-root level → inherited by every
 * route unless a segment defines its own). Rendered once at build time.
 */

export const alt = "RhasanStudio — From Pixel-Perfect Visuals to Production AI, Rust & REA Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0A0A0E 0%, #0D0D13 55%, #10101A 100%)",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Aurora glow accents */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background:
              "radial-gradient(closest-side, rgba(6,182,212,0.28), rgba(99,102,241,0.12), transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            left: -80,
            width: 480,
            height: 480,
            borderRadius: 9999,
            background:
              "radial-gradient(closest-side, rgba(99,102,241,0.20), rgba(249,115,22,0.08), transparent)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "linear-gradient(135deg, #06b6d4, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
              color: "#09090B",
            }}
          >
            R
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>
            RhasanStudio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: -2,
              maxWidth: 960,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Production-grade web apps,</span>
            <span style={{ color: "#22D3EE" }}>Rust & AI SaaS engineering.</span>
          </div>
          <div style={{ fontSize: 27, color: "#A1A1AA", maxWidth: 860 }}>
            Next.js · Rust & REA systems · AI/RAG SaaS · Three.js 3D · SEO/GEO/AEO
            · $0.25/image post-production
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: "#5EEAD4",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 9999,
              background: "#10B981",
              marginRight: 4,
            }}
          />
          Open for projects · Fixed prices $650–$20,000 · 60-day free maintenance
        </div>
      </div>
    ),
    size
  );
}
