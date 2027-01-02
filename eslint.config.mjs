import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Tooling worktrees and raw uploaded assets are not app source —
    // linting their stale copies made `npm run lint` fail on non-src files.
    ".claude/**",
    ".cloudflare/**",
    "dist/**",
    "pages-dist/**",
    ".vinext/**",
    "upload/**",
    "download/**",
    "tool-results/**",
  ]),
]);

export default eslintConfig;
