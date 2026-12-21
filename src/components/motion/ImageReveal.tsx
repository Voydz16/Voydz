"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

/** Opens image frames from an inset clip as they scroll into view. */
export function ImageReveal({ selector }: { selector: string }) {
  useGSAP(() => {
    if (isCalm()) return;
    gsap.utils.toArray<HTMLElement>(selector).forEach((el) =>
      gsap.fromTo(
        el,
        { clipPath: "inset(26% 18% 26% 18% round 28px)" },
        {
          clipPath: "inset(-12px -12px -40px -12px round 26px)",
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 96%", end: "top 38%", scrub: true },
        },
      ),
    );
  });
  return null;
}
