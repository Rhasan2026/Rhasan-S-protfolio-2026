import { describe, test, expect } from "vitest";
import { person, organization, FAQ_ITEMS } from "./JsonLdSchema";

describe("Person JSON-LD Schema", () => {
  const SITE = "https://rhasan.pages.dev";

  test("has required Schema.org Person fields", () => {
    expect(person["@context"]).toBe("https://schema.org");
    expect(person["@type"]).toBe("Person");
    expect(person["@id"]).toBe(`${SITE}/about#founder`);
    expect(person.name).toBe("Rakibul Hasan");
    expect(person.alternateName).toBe("Rhasan@dev");
    expect(person.jobTitle).toBe(
      "Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead"
    );
  });

  test("organization has geo coordinates + Google Maps link (local visibility)", () => {
    expect(organization.geo).toEqual({
      "@type": "GeoCoordinates",
      latitude: 25.64583,
      longitude: 88.77866,
    });
    expect(organization.hasMap).toContain("google.com/maps");
    expect(organization.hasMap).toContain("Chirirbandar");
  });

  test("has contact information", () => {
    expect(person.email).toBe("mailto:rbkhan00009@gmail.com");
    expect(person.telephone).toBe("+880-1774-471120");
  });

  test("has image and url from user's version", () => {
    expect(person.image).toBe(`${SITE}/images/opt/rakibul-hasan.webp`);
    expect(person.url).toBe(`${SITE}/about`);
  });

  test("has worksFor with RhasanStudio", () => {
    expect(person.worksFor).toEqual({
      "@type": "Organization",
      name: "RhasanStudio",
    });
  });

  test("has address with postalCode", () => {
    expect(person.address).toEqual({
      "@type": "PostalAddress",
      addressLocality: "Chirirbandar",
      addressRegion: "Rangpur",
      postalCode: "5240",
      addressCountry: "BD",
    });
  });

  test("has alumniOf from existing version", () => {
    expect(person.alumniOf).toEqual({
      "@type": "CollegeOrUniversity",
      name: "United International University (UIU), Dhaka, BSc in Computer Science & Engineering",
    });
  });

  test("has sameAs with GitHub, portfolio, and Facebook", () => {
    expect(person.sameAs).toEqual([
      "https://github.com/rbkhan007",
      "https://rhasan-dev-bd-com.vercel.app/",
      "https://www.facebook.com/rakibul.hassan.269825",
    ]);
  });

  test("FAQ items include the location/entity answer (AEO local intent)", () => {
    expect(FAQ_ITEMS.length).toBeGreaterThanOrEqual(6);
    const location = FAQ_ITEMS.find((f) => f.q.includes("located"));
    expect(location).toBeDefined();
    expect(location?.a).toContain("Chirirbandar");
    expect(location?.a).toContain("Dinajpur");
    expect(location?.a).toContain("Rhasan@dev");
    for (const item of FAQ_ITEMS) {
      expect(item.q.length).toBeGreaterThan(10);
      expect(item.a.length).toBeGreaterThan(40);
    }
  });

  test("has detailed knowsAbout from existing version", () => {
    expect(person.knowsAbout).toEqual([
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
    ]);
  });
});