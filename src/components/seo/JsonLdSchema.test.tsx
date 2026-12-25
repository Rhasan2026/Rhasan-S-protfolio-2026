import { describe, test, expect } from "vitest";
import { person } from "./JsonLdSchema";

describe("Person JSON-LD Schema", () => {
  const SITE = "https://rhasanstudio.com";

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

  test("has contact information", () => {
    expect(person.email).toBe("mailto:rbkhan00009@gmail.com");
    expect(person.telephone).toBe("+880-1774-471120");
  });

  test("has image and url from user's version", () => {
    expect(person.image).toBe(`${SITE}/images/rakibul-hasan.png`);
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
      addressLocality: "Dhaka & Chirirbandar, Dinajpur",
      postalCode: "5240",
      addressCountry: "BD",
    });
  });

  test("has alumniOf from existing version", () => {
    expect(person.alumniOf).toEqual({
      "@type": "CollegeOrUniversity",
      name: "United International University (UIU), Dhaka — BSc in Computer Science & Engineering",
    });
  });

  test("has sameAs with GitHub, portfolio, and Facebook", () => {
    expect(person.sameAs).toEqual([
      "https://github.com/rbkhan007",
      "https://rhasan-dev-bd-com.vercel.app/",
      "https://www.facebook.com/rakibul.hassan.269825",
    ]);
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
    ]);
  });
});