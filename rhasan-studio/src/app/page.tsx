import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoCapabilities from "@/components/home/BentoCapabilities";
import CaseStudies from "@/components/home/CaseStudies";
import ArchitectureSection from "@/components/home/ArchitectureSection";
import FounderSpotlight from "@/components/home/FounderSpotlight";
import DeliveryPipelineFlow from "@/components/flow/DeliveryPipelineFlow";
import { ScrollFadeScale, WordReveal, Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "RhasanStudio — Full-Stack Web, Rust & AI SaaS Engineering + Visual Studio",
  description:
    "Production-grade web apps, Rust & REA real-time systems, AI/RAG SaaS, Three.js 3D experiences, SEO/GEO/AEO and $0.25/image post-production. Fixed prices $650–$20,000 with a 60-day free maintenance warranty.",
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
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The Pipeline, Live
          </p>
        </Reveal>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.03em] text-primary sm:text-4xl">
          <WordReveal text="One brief in. One" />{" "}
          <WordReveal
            text="maintained launch out."
            wordClassName="text-gradient-brand"
            delay={0.45}
          />
        </h2>
        <Reveal delay={0.15}>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            This is how every project actually ships — three parallel
            engineering tracks converging on one hardened deployment. Drag any
            node to rearrange the stages, or drag between the dots to wire your
            own version of the pipeline.
          </p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <DeliveryPipelineFlow />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            INTERACTIVE GRAPH · DRAG NODES · DRAG FROM A DOT TO CONNECT
          </p>
        </Reveal>
      </section>

      <ArchitectureSection />
      <FounderSpotlight />
    </>
  );
}
