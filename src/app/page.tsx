import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoCapabilities from "@/components/home/BentoCapabilities";
import CaseStudies from "@/components/home/CaseStudies";
import ArchitectureSection from "@/components/home/ArchitectureSection";
import FounderSpotlight from "@/components/home/FounderSpotlight";
import FaqSection from "@/components/home/FaqSection";
import TrustStrip from "@/components/ui/TrustStrip";
import DeliveryPipelineBento from "@/components/home/DeliveryPipelineBento";
import { ScrollFadeScale } from "@/components/dynamic/DynamicLayouts";

export const metadata: Metadata = {
  title: "RhasanStudio | Full-Stack Web, Rust & AI SaaS Engineering + Visual Studio",
  alternates: { canonical: "/" },
  openGraph: {
    title: "RhasanStudio | From Pixel-Perfect Visuals to Production AI, Rust & REA Systems",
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

      {/* Delivery pipeline (bento, zero-dependency) */}
      <DeliveryPipelineBento />

      <ArchitectureSection />
      <FounderSpotlight />
      <FaqSection />
    </>
  );
}
