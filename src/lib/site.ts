/**
 * Single source for site-wide identity constants.
 * Used by metadata, sitemap/robots, JSON-LD schema and footer/about
 * contact links so the canonical URL and contact details never drift
 * between copies. (public/llms.txt repeats them in plain text by design:
 * it is a static file for AI crawlers, with no build step.)
 */
export const SITE_URL = "https://rhasanstudio.rakibul-kimi-batch.workers.dev"; // main serving domain (workers.dev); rhasanstudio.is-a.dev pending registration PR #68144 - see docs/free-domain/
export const SITE_NAME = "RhasanStudio";
export const CONTACT_EMAIL = "rbkhan00009@gmail.com";
export const CONTACT_PHONE = "+880-1774-471120";
export const WHATSAPP_URL = "https://wa.me/8801774471120";
