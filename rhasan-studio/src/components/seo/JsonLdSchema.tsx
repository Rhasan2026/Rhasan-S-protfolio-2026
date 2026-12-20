/**
 * JSON-LD structured data for SEO / GEO / AEO.
 * Renders valid application/ld+json scripts: Organization (ProfessionalService),
 * Person (founder grounding) and FAQPage (answer engine optimization).
 */

const SITE = "https://rhasanstudio.com";

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE}/#organization`,
  name: "RhasanStudio",
  alternateName: "Rhasan Studio",
  description:
    "Full-stack web engineering, AI/RAG SaaS, Rust & REA real-time systems, Three.js 3D experiences, SEO/GEO/AEO growth, and high-volume image post-production — from pixel-perfect visuals to production AI.",
  url: SITE,
  email: "rbkhan00009@gmail.com",
  telephone: "+880-1774-471120",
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
    addressLocality: "Dhaka & Chirirbandar, Dinajpur",
    postalCode: "5240",
    addressCountry: "BD",
  },
  areaServed: "Worldwide",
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
      itemOffered: {
        "@type": "Service",
        name: "Professional Image Post-Production",
        offers: { "@type": "Offer", price: "0.25", priceCurrency: "USD" },
      },
    },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE}/about#founder`,
  name: "Rakibul Hasan",
  alternateName: "Rhasan@dev",
  jobTitle: "Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead",
  email: "mailto:rbkhan00009@gmail.com",
  telephone: "+880-1774-471120",
  image: `${SITE}/images/rakibul-hasan.png`,
  url: `${SITE}/about`,
  worksFor: { "@type": "Organization", name: "RhasanStudio" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka & Chirirbandar, Dinajpur",
    postalCode: "5240",
    addressCountry: "BD",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "United International University (UIU), Dhaka — BSc in Computer Science & Engineering",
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
  ],
};

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does the 60-day free maintenance warranty include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every web and software tier includes 2 full months of free post-launch maintenance: bug fixes, uptime monitoring, dependency security patches, and minor content or styling tweaks — at no extra cost.",
      },
    },
    {
      "@type": "Question",
      name: "How much does RhasanStudio charge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Software projects range from $650 (landing pages and 3D experiences) to $20,000 (enterprise Rust + full-stack ecosystems). Image post-production starts at $0.25 per image, and SEO/GEO/AEO growth packages run $299–$950.",
      },
    },
    {
      "@type": "Question",
      name: "Who owns the code after the project is delivered?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You do — 100%. All source code, designs, and infrastructure configuration are handed over in your own Git repositories with full documentation on delivery.",
      },
    },
    {
      "@type": "Question",
      name: "How fast is the turnaround for image post-production?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standard clipping path and background removal orders are delivered within 24 hours. Free trials of up to 3 images are completed in about 6 hours so you can judge quality first.",
      },
    },
    {
      "@type": "Question",
      name: "Can I test the studio quality before paying?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — the studio offers 3 images edited completely free within 6 hours via the free trial form, covering hand-drawn clipping paths, ghost mannequin, or retouching.",
      },
    },
  ],
};

export function JsonLdSchema() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
    </>
  );
}
