import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoCapabilities from "@/components/home/BentoCapabilities";
import CaseStudies from "@/components/home/CaseStudies";
import ArchitectureSection from "@/components/home/ArchitectureSection";
import FounderSpotlight from "@/components/home/FounderSpotlight";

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
      <HeroSection />
      <BentoCapabilities />
      <CaseStudies />
      <ArchitectureSection />
      <FounderSpotlight />
    </>
  );
}
