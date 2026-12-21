import type Lenis from "lenis";

/** The page's Lenis instance, or null in calm mode / before mount. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null): void {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}
