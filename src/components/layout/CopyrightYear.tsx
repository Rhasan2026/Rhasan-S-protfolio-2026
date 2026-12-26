"use client";

import { useSyncExternalStore } from "react";

/**
 * Current year for the footer copyright line.
 * Computed only on the client via useSyncExternalStore: Next.js
 * prerendering (cacheComponents) rejects `new Date()` during static
 * generation, while the server snapshot intentionally stays empty,
 * so the year fills in after hydration.
 */
const emptySubscribe = () => () => {};
const getYear = () => String(new Date().getFullYear());
const getServerYear = () => "";

export default function CopyrightYear() {
  const year = useSyncExternalStore(emptySubscribe, getYear, getServerYear);
  return <>{year}</>;
}
