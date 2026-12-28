"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

export function ServiceStackMotion() {
  useGSAP(() => {
    if (isCalm()) return;
    // A page left behind stays in the DOM, hidden, so take only rendered cards.
    const cards = gsap.utils.toArray<HTMLElement>(".fc").filter((card) => card.getClientRects().length > 0);
    cards.forEach((card, i) => {
      // Image drift inside each card.
      gsap.fromTo(
        card.querySelector("img"),
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true } },
      );
      // Cards shrink and dim as the next one slides over them.
      if (i < cards.length - 1) {
        gsap.fromTo(
          card.firstElementChild,
          { scale: 1, "--dim": 0 },
          {
            scale: 0.86 + i * 0.03,
            "--dim": 0.5,
            transformOrigin: "50% 0",
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: () => `top ${110 + i * 20}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    });
  });
  return null;
}
