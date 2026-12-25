import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoCapabilities from "@/components/home/BentoCapabilities";
import CaseStudies from "@/components/home/CaseStudies";
import ArchitectureSection from "@/components/home/ArchitectureSection";
import FounderSpotlight from "@/components/home/FounderSpotlight";
import DeliveryPipeline from "@/components/flow/DeliveryPipeline";
import FinalCta from "@/components/ui/FinalCta";
import { ScrollFadeScale, SectionShell } from "@/components/dynamic/DynamicLayouts";

export const metadata: Metadata = {
  title: "RhasanStudio — Full-Stack Web, Rust & AI SaaS Engineering + Visual Studio",
  description:
    "Production-grade web apps, Rust & REACT real-time systems, AI/RAG SaaS, Three.js 3D experiences, SEO/GEO/AEO and $0.25/image post-production. Fixed prices $650–$20,000 with a 60-day free maintenance warranty.",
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
        <DeliveryPipeline />
        <p className="mt-3 text-center font-mono text-[11px] text-muted">
          BENTO PIPELINE · THREE PARALLEL TRACKS · ONE HARDENED LAUNCH
        </p>
      </SectionShell>

      <ArchitectureSection />
      <FounderSpotlight />
      <FinalCta />
    </>
  );
}
