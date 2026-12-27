import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

export type Crumb = { name: string; href?: string };

/**
 * Breadcrumb trail (visible) + BreadcrumbList JSON-LD (structured data).
 * The last item renders as the current page (aria-current) and is never
 * a link; separators are decorative and hidden from assistive tech.
 */
export default function Breadcrumbs({
  items,
  className = "",
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest">
          {items.map((c, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={`${c.name}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && (
                  <span aria-hidden className="text-muted">
                    ›
                  </span>
                )}
                {c.href && !isLast ? (
                  <Link
                    href={c.href}
                    className="text-secondary transition-colors hover:text-accent"
                  >
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-primary">
                    {c.name}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
