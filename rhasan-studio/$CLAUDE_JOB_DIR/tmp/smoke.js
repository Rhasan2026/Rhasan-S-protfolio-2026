const http = require("http");
const pages = [
  "/",
  "/services",
  "/studio",
  "/growth",
  "/free-tools",
  "/about",
  "/blog",
  "/blog/nextjs-16-production-saas-architecture-2026",
  "/solutions/nextjs-development-agency",
  "/api/health",
];
const done = [];
function get(p) {
  return new Promise((res) => {
    http.get("http://localhost:3000" + p, (r) => {
      done.push(p + " " + r.statusCode);
      r.resume();
      res();
    }).on("error", (e) => {
      done.push(p + " ERR " + e.code);
      res();
    });
  });
}
(async () => {
  for (const p of pages) await get(p);
  console.log(done.join("\n"));
})();