import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "rhasan-studio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-25",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      // Supabase PostgreSQL via Hyperdrive (origin: session pooler).
      // Local dev: set CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE
      // or .dev.vars.example value — never commit a real connection string.
      HYPERDRIVE: bindings.hyperdrive({ id: "73b413360e1e4ed5965ecffeffc9213e" }),
      // Secret values are set outside the config (`cf workers secrets update`);
      // declaring them here makes vinext pass them into the Worker's env.
      ADMIN_EMAIL: bindings.secret(),
      ADMIN_PASSWORD_HASH: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      DATABASE_URL: bindings.secret(),
    },
  }),
});
