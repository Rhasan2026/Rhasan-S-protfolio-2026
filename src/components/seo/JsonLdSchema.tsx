/**
 * JSON-LD structured data for SEO / GEO / AEO.
 * Renders valid application/ld+json scripts: Organization (ProfessionalService),
 * Person (founder grounding) and FAQPage (answer engine optimization).
 */

import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, SITE_NAME, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

const SITE = SITE_URL;

export const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE}/#organization`,
  name: SITE_NAME,
  alternateName: "Rhasan Studio",
  description:
    "Full-stack web engineering, AI/RAG SaaS, Rust & REA real-time systems, Three.js 3D experiences, SEO/GEO/AEO growth, and high-volume image post-production, from pixel-perfect visuals to production AI.",
  url: SITE,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE,
  priceRange: "$0.25 - $20000",
  founder: {
    "@type": "Person",
    "@id": `${SITE}/about#founder`,
    name: "Rakibul Hasan",
    alternateName: "Rhasan@dev",
    jobTitle: "Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chirirbandar",
    addressRegion: "Rangpur",
    postalCode: "5240",
    addressCountry: "BD",
  },
  geo: {
    "@type": "GeoCoordinates",
 // Business pin: DevVortex Global (Bangladesh), Chirirbandar, Dinajpur.
    latitude: 25.64583,
    longitude: 88.77866,
  },
  hasMap: "https://www.google.com/maps/search/?api=1&query=Chirirbandar%2C%20Dinajpur%2C%20Bangladesh",
  areaServed: [
    // Home hub + all 13 Dinajpur upazilas
    { "@type": "City", name: "Chirirbandar", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Ranirbandar", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Dinajpur Sadar", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Parbatipur", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Fulbari", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Birampur", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Birganj", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Bochaganj", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Hakimpur", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Khansama", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Kaharole", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Birol", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Ghoraghat", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    { "@type": "City", name: "Nawabganj", containedInPlace: { "@type": "AdministrativeArea", name: "Dinajpur District" } },
    // All 8 Rangpur upazilas + Saidpur
    { "@type": "City", name: "Rangpur Sadar", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "City", name: "Saidpur", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur Division" } },
    { "@type": "City", name: "Mithapukur", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "City", name: "Pirganj", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "City", name: "Badarganj", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "City", name: "Gangachara", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "City", name: "Kaunia", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "City", name: "Taraganj", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "City", name: "Pirgachha", containedInPlace: { "@type": "AdministrativeArea", name: "Rangpur District" } },
    { "@type": "AdministrativeArea", name: "Dinajpur District" },
    { "@type": "AdministrativeArea", name: "Rangpur Division" },
    // National & global markets
    { "@type": "Country", name: "Bangladesh" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "Australia" },
    { "@type": "Place", name: "Worldwide" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: CONTACT_PHONE,
      email: CONTACT_EMAIL,
      contactType: "sales",
      areaServed: ["BD", "US", "GB", "CA", "AU", "AE", "SA"],
      availableLanguage: ["en", "bn"],
    },
  ],
  sameAs: [
    "https://github.com/rbkhan007",
    "https://rhasan-dev-bd-com.vercel.app/",
    "https://www.facebook.com/rakibul.hassan.269825",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Full-Stack Web & SaaS Development" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "AI SaaS, RAG Pipelines & Lead Generation" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Rust & REA Real-Time Backend Engineering" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Three.js 3D Interactive Web Experiences" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "SEO, GEO & AEO Search Dominance" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "HRM & CRM Business Platforms" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "B2B Lead Generation Systems" },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Professional Image Post-Production",
        offers: { "@type": "Offer", price: "0.25", priceCurrency: "USD" },
      },
    },
  ],
};

export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE}/about#founder`,
  name: "Rakibul Hasan",
  alternateName: "Rhasan@dev",
  jobTitle: "Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead",
  email: `mailto:${CONTACT_EMAIL}`,
  telephone: CONTACT_PHONE,
  image: `${SITE}/images/opt/rakibul-hasan.webp`,
  url: `${SITE}/about`,
  worksFor: { "@type": "Organization", name: SITE_NAME },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chirirbandar",
    addressRegion: "Rangpur",
    postalCode: "5240",
    addressCountry: "BD",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "United International University (UIU), Dhaka, BSc in Computer Science & Engineering",
  },
  sameAs: [
    "https://github.com/rbkhan007",
    "https://rhasan-dev-bd-com.vercel.app/",
    "https://www.facebook.com/rakibul.hassan.269825",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Rust",
    "Python FastAPI",
    "Prisma ORM",
    "Supabase PostgreSQL",
    "pgvector RAG Pipelines",
    "Three.js",
    "Docker",
    "Technical SEO",
    "Generative Engine Optimization",
    "Answer Engine Optimization (AEO)",
    "Conversion Rate Optimization (CRO)",
    "HRM Systems",
    "CRM Development",
    "B2B Lead Generation",
    "Next.js 16 Development",
    "Rust Axum API Development",
    "Fixed-Price SaaS MVP Development",
    "School Management Software",
    "Clipping Path Services",
  ],
};

/**
 * FAQ items: single source for the FAQPage structured data below AND the
 * visible FAQ section on the home page (src/components/home/FaqSection.tsx).
 * Google requires FAQ rich results to mirror visible content, so the two
 * must never diverge.
 */
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "What does the 60-day free maintenance warranty include?",
    a: "Every web and software tier includes 2 full months of free post-launch maintenance: bug fixes, uptime monitoring, dependency security patches, and minor content or styling tweaks, at no extra cost.",
  },
  {
    q: "How much does RhasanStudio charge?",
    a: "Software projects range from $490 (landing pages and 3D experiences) to $20,000 (enterprise Rust + full-stack ecosystems). Image post-production starts at $0.25 per image, and SEO/GEO/AEO growth packages run $299–$950.",
  },
  {
    q: "Who owns the code after the project is delivered?",
    a: "You do, 100%. All source code, designs, and infrastructure configuration are handed over in your own Git repositories with full documentation on delivery.",
  },
  {
    q: "How fast is the turnaround for image post-production?",
    a: "Standard clipping path and background removal orders are delivered within 24 hours. Free trials of up to 3 images are completed in about 6 hours so you can judge quality first.",
  },
  {
    q: "Can I test the studio quality before paying?",
    a: "Yes, the studio offers 3 images edited completely free within 6 hours via the free trial form, covering hand-drawn clipping paths, ghost mannequin, or retouching.",
  },
  {
    q: "Where is RhasanStudio located, and who is Rhasan@dev?",
    a: "RhasanStudio is led by Rakibul Hasan (Rhasan@dev), a full-stack developer based in Chirirbandar, Dinajpur 5240, Bangladesh. He works directly with clients in Bangladesh and worldwide remotely, no middlemen, no handoffs.",
  },
  {
    q: "Can I hire RhasanStudio remotely from the US, UK, Europe, Canada, Australia or the Middle East?",
    a: "Yes. RhasanStudio is remote-first from Bangladesh and works with founders and teams in the United States, Canada, the United Kingdom, Europe, Australia and the GCC (UAE/Saudi Arabia) — fixed USD pricing, direct access to the lead architect, async daily updates plus scheduled calls in your time zone, and a 60-day free maintenance warranty on every build.",
  },
  {
    q: "How much does an AI SaaS MVP cost?",
    a: "Fixed-price tiers: Starter Launchpad $490 (3–5 days), Growth Full-Stack Web App $1,490 (7–14 days), AI/RAG SaaS from $2,490 (14–21 days), and Enterprise Rust ecosystems from $4,900 (custom scope). The scope calculator gives an instant estimate with optional add-ons, and every tier includes 2 months of free maintenance.",
  },
  {
    q: "Do you take white-label or overflow work from other agencies?",
    a: "Yes — agencies hire us for overflow Next.js/Rust builds and bulk clipping-path retouching under their own brand. Engagements are fixed-price with NDA-friendly direct-architect delivery; start by scoping the first release in the quote calculator.",
  },
];

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export function JsonLdSchema() {
  return (
    <>
      <JsonLd data={organization} />
      <JsonLd data={person} />
      <JsonLd data={faq} />
    </>
  );
}

/**
 * Flagship live products (home page): SoftwareApplication entities so
 * answer engines can ground OllamoMUI / GradBridge as real, free,
 * deployed web applications by the studio. Facts mirror CaseStudies.
 */
export function FlagshipSoftwareJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "SoftwareApplication",
            name: "OllamoMUI",
            url: "https://ollamomui.vercel.app/",
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            description:
              "Free local LLM proxy and RAG workspace routing 26+ AI models with PostgreSQL pgvector retrieval, persistent memory and a live analytics dashboard.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@id": `${SITE}/#organization` },
          },
          {
            "@type": "SoftwareApplication",
            name: "GradBridge",
            url: "https://grad-bridge-beta.vercel.app/",
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            description:
              "Multi-user AI agent workspace for CS graduates with RAG-powered chat, diff-approved file editing and persistent career memory.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@id": `${SITE}/#organization` },
          },
        ],
      }}
    />
  );
}
