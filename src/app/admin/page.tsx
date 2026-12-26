import type { Metadata } from "next";
import { getPrisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/auth-actions";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

function fmtDate(d: Date): string {
  return d.toISOString().slice(0, 19).replace("T", " ");
}

function parseModules(json: string): string {
  try {
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.map(String).join(", ") : json;
  } catch {
    return json;
  }
}

const th = "px-3 py-2 text-left font-semibold text-muted";
const td = "px-3 py-2 align-top";

export default async function AdminPage() {
  const session = await requireAdmin();

  const db = await getPrisma();
  const [quotes, trials, downloads, quoteCount, trialCount, downloadCount] = await Promise.all([
    db.projectQuote.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
    db.freeTrialImage.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
    db.ebookDownload.findMany({ orderBy: { downloadedAt: "desc" }, take: 20 }),
    db.projectQuote.count(),
    db.freeTrialImage.count(),
    db.ebookDownload.count(),
  ]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>
          <p className="text-sm text-muted">
            Signed in as {session.email} · {quoteCount} quotes · {trialCount} trials ·{" "}
            {downloadCount} downloads
          </p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-lg border border-border-subtle px-4 py-2 text-sm font-medium transition-colors hover:border-accent"
          >
            Log out
          </button>
        </form>
      </div>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-primary">Latest project quotes</h2>
        {quotes.length === 0 ? (
          <p className="text-sm text-muted">No quote requests yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border-subtle">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className={th}>Date</th><th className={th}>Name</th><th className={th}>Email</th>
                  <th className={th}>Tier</th><th className={th}>Budget</th><th className={th}>Modules</th><th className={th}>Brief</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((q) => (
                  <tr key={q.id} className="border-b border-border-subtle/60 last:border-0">
                    <td className={td}>{fmtDate(q.createdAt)}</td>
                    <td className={td}>{q.clientName}</td>
                    <td className={td}>{q.email}</td>
                    <td className={td}>{q.serviceTier}</td>
                    <td className={td}>${q.estimatedBudget.toLocaleString()}</td>
                    <td className={td}>{parseModules(q.selectedModules)}</td>
                    <td className={td}>{q.projectBrief}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-primary">Latest free-trial requests</h2>
        {trials.length === 0 ? (
          <p className="text-sm text-muted">No trial requests yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border-subtle">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className={th}>Date</th><th className={th}>Name</th><th className={th}>Email</th>
                  <th className={th}>Category</th><th className={th}>Sample</th><th className={th}>Instructions</th>
                </tr>
              </thead>
              <tbody>
                {trials.map((t) => (
                  <tr key={t.id} className="border-b border-border-subtle/60 last:border-0">
                    <td className={td}>{fmtDate(t.createdAt)}</td>
                    <td className={td}>{t.clientName}</td>
                    <td className={td}>{t.email}</td>
                    <td className={td}>{t.serviceCategory}</td>
                    <td className={td}>
                      {t.sampleLink?.startsWith("https://") ? (
                        <a href={t.sampleLink} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                          {t.sampleLink}
                        </a>
                      ) : (
                        ", "
                      )}
                    </td>
                    <td className={td}>{t.instructions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-primary">Latest e-book downloads</h2>
        {downloads.length === 0 ? (
          <p className="text-sm text-muted">No downloads logged yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border-subtle">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className={th}>Date</th><th className={th}>Email</th><th className={th}>E-book</th>
                </tr>
              </thead>
              <tbody>
                {downloads.map((d) => (
                  <tr key={d.id} className="border-b border-border-subtle/60 last:border-0">
                    <td className={td}>{fmtDate(d.downloadedAt)}</td>
                    <td className={td}>{d.email}</td>
                    <td className={td}>{d.ebookSlug}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
