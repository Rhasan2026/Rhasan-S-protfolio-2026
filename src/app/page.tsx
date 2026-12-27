import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoCapabilities from "@/components/home/BentoCapabilities";
import CaseStudies from "@/components/home/CaseStudies";
import ArchitectureSection from "@/components/home/ArchitectureSection";
import FounderSpotlight from "@/components/home/FounderSpotlight";
import FaqSection from "@/components/home/FaqSection";
import { FlagshipSoftwareJsonLd } from "@/components/seo/JsonLdSchema";
import TrustStrip from "@/components/ui/TrustStrip";
import BentoPipeline, { type BentoStage } from "@/components/flow/BentoPipeline";
import { Compass, Palette, Code, Plug, ShieldCheck, Rocket } from "lucide-react";
import { ScrollFadeScale } from "@/components/dynamic/DynamicLayouts";

export const metadata: Metadata = {
  title: "RhasanStudio (Rhasan@dev) | Full-Stack SaaS & Photo Studio",
  description:
    "Full-stack developer studio in Chirirbandar, Dinajpur, Bangladesh. Next.js & AI RAG SaaS engineering plus studio-grade photo retouching from $490.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "RhasanStudio | From Pixel-Perfect Visuals to Production AI, Rust & REA Systems",
    description:
        "Next.js & AI RAG SaaS engineering plus studio-grade photo retouching. Fixed-price builds from $490 with a 60-day warranty, remote worldwide.",
    url: "/",
  },
};

const HOME_STAGES: BentoStage[] = [
  { icon: Compass, title: "Discover", wide: true, text: "Goals, users and constraints mapped in a working session before anything is designed. You get a fixed-price proposal within 24 hours of scoping.", output: "Output · Brief + success metrics" },
  { icon: Palette, title: "Design", text: "Wireframes to a design system in code, accessibility-first from the first component.", output: "Output · UI kit + prototype" },
  { icon: Code, title: "Build", text: "Next.js, React and Rust built type-safe end to end, from Prisma schema to interface.", output: "Output · Working software" },
  { icon: Plug, title: "Integrate", text: "AI/RAG pipelines, payments, analytics and third-party APIs wired in and observable.", output: "Output · Connected systems" },
  { icon: ShieldCheck, title: "Quality gate", text: "Automated tests, accessibility and performance budgets must pass before anything ships. No exceptions, no manual heroics.", output: "Output · Green pipeline" },
  { icon: Rocket, title: "Ship & grow", wide: true, text: "Deployed through CI/CD to Cloudflare with monitoring and uptime checks, then maintained free for 60 days while SEO/GEO/AEO compounds. The same pipeline this website runs on, on every push.", output: "Output · Live + monitored" },
];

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

      {/* Delivery pipeline (bento, zero-dependency) */}
      <BentoPipeline
        layout="pipeline4"
        heading={{
          eyebrow: "/ Delivery Pipeline",
          title: "One brief in. One",
          accentTitle: "maintained launch out.",
          description:
            "From first call to launch day and beyond, every project travels the same six-stage line. No account managers, no handoffs: you work directly with the person building it. Here is exactly what happens to your brief.",
        }}
        stages={HOME_STAGES}
      />
      <p className="mt-4 text-center font-mono text-[11px] text-muted">
        EVERY STAGE GATED · TESTS ON EVERY PUSH · YOU TALK TO THE ARCHITECT DIRECTLY
      </p>

      <ArchitectureSection />
      <FounderSpotlight />
      <FaqSection />
      <FlagshipSoftwareJsonLd />
    </>
  );
}
