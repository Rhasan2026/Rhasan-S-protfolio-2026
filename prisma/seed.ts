/**
 * Database seed — run with `npm run db:seed` (tsx prisma/seed.ts).
 *
 * Seeds the CATALOG tables from the canonical code data:
 *   - `Solution` from SOLUTIONS (src/lib/solutions.ts, 8 entries)
 *   - `Ebook`    from EBOOKS    (src/lib/ebooks.ts, 3 entries)
 *
 * Idempotent: rows are upserted by slug, so re-running after content edits
 * updates the database in place (stale content is overwritten, no dupes).
 *
 * Deliberately does NOT insert rows into the transactional tables
 * (ProjectQuote / FreeTrialImage / EbookDownload) — those hold real user
 * submissions (leads, trials, download telemetry) and must never be faked
 * in a shared/production database. Their counts are only reported.
 */
import { PrismaClient, type Prisma } from "@prisma/client";
import { SOLUTIONS } from "../src/lib/solutions";
import { EBOOKS } from "../src/lib/ebooks";

const prisma = new PrismaClient();

async function main() {
  for (const [index, s] of SOLUTIONS.entries()) {
    const data = {
      keyword: s.keyword,
      h1: s.h1,
      title: s.title,
      description: s.description,
      intro: s.intro,
      sections: s.sections as unknown as Prisma.InputJsonValue,
      faqs: s.faqs as unknown as Prisma.InputJsonValue,
      primaryCta: s.primaryCta as unknown as Prisma.InputJsonValue,
      services: s.services as unknown as Prisma.InputJsonValue,
      sortOrder: index,
      isPublished: true,
    };
    await prisma.solution.upsert({
      where: { slug: s.slug },
      update: data,
      create: { slug: s.slug, ...data },
    });
  }

  for (const [index, e] of EBOOKS.entries()) {
    const data = {
      title: e.title,
      subtitle: e.subtitle,
      toc: e.toc as unknown as Prisma.InputJsonValue,
      sortOrder: index,
      isPublished: true,
    };
    await prisma.ebook.upsert({
      where: { slug: e.slug },
      update: data,
      create: { slug: e.slug, ...data },
    });
  }

  const [solutions, ebooks, quotes, trials, downloads] = await Promise.all([
    prisma.solution.count(),
    prisma.ebook.count(),
    prisma.projectQuote.count(),
    prisma.freeTrialImage.count(),
    prisma.ebookDownload.count(),
  ]);
  console.log(
    `Seed complete: Solution=${solutions} Ebook=${ebooks} ` +
      `(transactional, untouched: ProjectQuote=${quotes} FreeTrialImage=${trials} EbookDownload=${downloads})`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
