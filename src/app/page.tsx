import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoCapabilities from "@/components/home/BentoCapabilities";
import CaseStudies from "@/components/home/CaseStudies";
import ArchitectureSection from "@/components/home/ArchitectureSection";
import FounderSpotlight from "@/components/home/FounderSpotlight";
import FaqSection from "@/components/home/FaqSection";
import TrustStrip from "@/components/ui/TrustStrip";
import DeliveryPipelineFlow from "@/components/flow/DeliveryPipelineFlow";
import { ScrollFadeScale, SectionShell } from "@/components/dynamic/DynamicLayouts";

export const metadata: Metadata = {
  title: "RhasanStudio — Full-Stack Web, Rust & AI SaaS Engineering + Visual Studio",
  description:
    "Full-stack developer studio in Chirirbandar, Dinajpur, Bangladesh (Rhasan@dev). Next.js web apps, AI/RAG SaaS, Rust, Three.js, SEO/GEO/AEO and $0.25/image editing from $650 — 60-day warranty.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "RhasanStudio — From Pixel-Perfect Visuals to Production AI, Rust & REA Systems",
    description:
      "Fixed-price builds from $650 to $20,000 with 2 months free maintenance.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Apple-style: the hero gently scales + fades away as you scroll past */}
      <ScrollFadeScale scaleTo={0.93}>
        <HeroSection />
      </ScrollFadeScale>
      <TrustStrip />

      <BentoCapabilities />
      <CaseStudies />

      {/* Interactive delivery pipeline — n8n-style node graph */}
      <SectionShell
        eyebrow="/ The Pipeline, Live"
        title="One brief in. One"
        accentTitle="maintained launch out."
        description={
          <>
            This is how every project actually ships — three parallel
            engineering tracks converging on one hardened deployment. Drag any
            node to rearrange the stages, or drag between the dots to wire your
            own version of the pipeline.
          </>
        }
      >
        <DeliveryPipelineFlow />
        <p className="mt-3 text-center font-mono text-[11px] text-muted">
          INTERACTIVE GRAPH · DRAG NODES · DRAG FROM A DOT TO CONNECT
        </p>
      </SectionShell>

      <ArchitectureSection />
      <FounderSpotlight />
      <FaqSection />
    </>
  );
}
