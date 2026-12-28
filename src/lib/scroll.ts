import type { Hash } from "@/types/content";
import { isCalm } from "./motion";
import { getLenis } from "./smooth-scroll";

/** Offset that keeps the booking form clear of the fixed header. */
const BOOK_OFFSET = 90;

/** Where an in-page link should land, matching the scroll-driven layout. */
export function targetY(hash: Hash): number {
  const calm = isCalm();
  if (hash === "#top") return 0;
  if (hash === "#services" && !calm) {
    // The service picker lives a third of the way down the pinned hero stage.
    return (document.getElementById("top")?.offsetHeight ?? 0) * 0.33;
  }
  const el = document.querySelector(hash === "#services" ? "#sv" : hash);
  if (!el) return window.scrollY;
  return el.getBoundingClientRect().top + window.scrollY - (hash === "#book" ? BOOK_OFFSET : 0);
}

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function scrollToY(top: number): void {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(top, { duration: 1.2, easing: easeOutExpo });
  else window.scrollTo({ top, behavior: isCalm() ? "auto" : "smooth" });
}

export function scrollToHash(hash: Hash): void {
  scrollToY(targetY(hash));
}

export function scrollToElement(selector: string): void {
  const el = document.querySelector(selector);
  if (!el) return;
  scrollToY(el.getBoundingClientRect().top + window.scrollY);
}
