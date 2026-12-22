"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

/**
 * Stacking cards: while the next card slides up over a pinned one, the pinned
 * card shrinks and tips backwards (top edge away from the viewer). Tied to
 * scroll, so it reverses on the way up. The last card never moves.
 */
export function StackMotion({ scope }: { scope: string }) {
  useGSAP(() => {
    if (isCalm()) return;
    const wraps = gsap.utils.toArray<HTMLElement>(`${scope} .stk-wrap`);
    const mm = gsap.matchMedia();
    mm.add({ small: "(max-width: 767px)", large: "(min-width: 768px)" }, (ctx) => {
      const { small } = ctx.conditions as { small: boolean };
      wraps.slice(0, -1).forEach((wrap, i) => {
        gsap.fromTo(
          wrap.querySelector(".stk-card"),
          { scale: 1, rotateX: 0 },
          {
            scale: small ? 0.9 : 0.78,
            rotateX: small ? 6 : 12,
            ease: "none",
            scrollTrigger: { trigger: wraps[i + 1], start: "top bottom", end: "top top", scrub: true },
          },
        );
      });
    });
  });
  return null;
}
