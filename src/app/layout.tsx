import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import SiteBackground from "@/components/background/SiteBackground";
import { BackToTop } from "@/components/dynamic/DynamicLayouts";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import StickyMobileCta from "@/components/layout/StickyMobileCta";
import { JsonLdSchema } from "@/components/seo/JsonLdSchema";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RhasanStudio, Full-Stack Web, Rust & AI SaaS Engineering + Visual Studio",
    template: "%s | RhasanStudio",
  },
  description:
    "Full-stack developer studio in Chirirbandar, Dinajpur, Bangladesh (Rhasan@dev). Next.js web apps, AI/RAG SaaS, Rust, Three.js, HRM/CRM systems, SEO/GEO/AEO and $0.25/image editing from $650, 60-day warranty.",
  keywords: [
    "full-stack development agency",
    "Next.js agency",
    "Rust development",
    "AI SaaS development",
    "RAG pipeline",
    "pgvector",
    "Three.js 3D web",
    "clipping path service",
    "image post-production",
    "SEO GEO AEO",
    "Bangladesh software agency",
    "Rhasan@dev",
    "Rakibul Hasan",
    "Full Stack Developer Bangladesh",
    "Full Stack Developer Dinajpur",
    "Web Developer Chirirbandar",
    "Freelance Full Stack Developer Bangladesh",
    "Next.js Developer Bangladesh",
    "Hire Full Stack Developer in Bangladesh",
    "Website Design Bangladesh",
    "UI UX Design Bangladesh",
    "Web Development Bangladesh",
    "DevOps Services Bangladesh",
    "CI/CD Pipeline Development",
    "Cloudflare Workers Development",
    "HRM Software Development Bangladesh",
    "CRM Development Bangladesh",
    "B2B Lead Generation Services",
    "Business Dashboard Development",
  ],
  authors: [{ name: "Rakibul Hasan" }],
  creator: "Rakibul Hasan (Rhasan@dev)",
  openGraph: {
    type: "website",
    siteName: "RhasanStudio",
    title: "RhasanStudio | From Pixel-Perfect Visuals to Production AI, Rust & REA Systems",
    description:
      "Full-stack web, Rust high-concurrency backends, AI/RAG SaaS, 3D experiences, SEO/GEO/AEO & high-volume image post-production, backed by a 60-day free maintenance guarantee.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "RhasanStudio | Web, Rust, AI SaaS & Visual Studio",
    description:
      "Fixed-price builds from $650 to $20,000 with 2 months free maintenance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body id="top" className="relative flex min-h-full flex-col">
        {/* Living 3D sky behind every page: stars, aurora seas, meteors */}
        <SiteBackground />
        <ScrollProgress />
        <JsonLdSchema />
        <Navbar />
        <main className="relative z-10 flex-1 pt-[72px] lg:pt-20">{children}</main>
        <div className="relative z-10">
          <Footer />
        </div>
        <BackToTop />
        <FloatingWhatsApp />
        <StickyMobileCta />
      </body>
    </html>
  );
}
