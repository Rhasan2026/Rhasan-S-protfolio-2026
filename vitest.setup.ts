import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Vitest globals are off in this project, so RTL auto-cleanup doesn't run —
// unmount between tests to keep renders isolated.
afterEach(() => {
  cleanup();
});
