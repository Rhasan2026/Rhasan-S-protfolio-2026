"use client";

import * as THREE from "three";

/**
 * Surgical console filter for three.js.
 *
 * three r183 deprecated THREE.Clock in favour of THREE.Timer, and
 * @react-three/fiber still constructs a Clock internally. The resulting
 * "THREE.Clock: This module has been deprecated" warning is a known
 * library-internal notice (not a bug in our code), but it pollutes the
 * console on every load. We route three's logging through a filter that
 * drops exactly that message and passes everything else through.
 *
 * Synchronous by design: it must be installed before <Canvas> mounts and
 * R3F constructs its internal Clock.
 */
const FILTERED_MESSAGES = ["Clock: This module has been deprecated"];

let installed = false;

export function installThreeConsoleFilter() {
  if (installed || typeof window === "undefined") return;
  if (typeof THREE.setConsoleFunction !== "function") return;
  installed = true;

  THREE.setConsoleFunction(
    (level: string, message: string, ...rest: unknown[]) => {
      if (
        level === "warn" &&
        typeof message === "string" &&
        FILTERED_MESSAGES.some((m) => message.includes(m))
      ) {
        return; // benign R3F-internal deprecation — drop it
      }
      const fn = level === "error" ? console.error : console.warn;
      fn(message, ...rest);
    }
  );
}
