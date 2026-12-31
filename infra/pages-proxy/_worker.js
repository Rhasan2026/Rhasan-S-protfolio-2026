// rhasan.pages.dev edge proxy → Cloudflare Workers origin.
// Canonical host for RhasanStudio; forwards every request to the
// rhasanstudio Workers deployment and rewrites host-scoped cookies /
// origin redirect targets back to this host so sessions and links
// stay on rhasan.pages.dev.
const ORIGIN = "https://rhasanstudio.rakibul-kimi-batch.workers.dev";
const PUBLIC_HOST = "rhasan.pages.dev";

const worker = {
  async fetch(request) {
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, ORIGIN);
    const init = {
      method: request.method,
      headers: request.headers,
      body:
        request.method === "GET" || request.method === "HEAD"
          ? undefined
          : request.body,
      redirect: "manual",
    };
    const res = await fetch(target.toString(), init);

    const headers = new Headers(res.headers);

    // Keep redirects on the public host.
    const location = headers.get("Location");
    if (location && location.startsWith(ORIGIN)) {
      headers.set("Location", location.replace(ORIGIN, `https://${PUBLIC_HOST}`));
    }

    // Make host-only cookies bind to the public host: drop any Domain
    // attribute so the browser stores them for rhasan.pages.dev.
    const setCookies =
      typeof res.headers.getSetCookie === "function"
        ? res.headers.getSetCookie()
        : [];
    if (setCookies.length > 0) {
      headers.delete("Set-Cookie");
      for (const cookie of setCookies) {
        headers.append(
          "Set-Cookie",
          cookie.replace(/;\s*Domain=[^;]*/i, ""),
        );
      }
    }

    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers,
    });
  },
};

export default worker;
