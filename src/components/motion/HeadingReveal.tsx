"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

/** Raises the words of every section heading as it enters the viewport. */
export function HeadingReveal() {
  useGSAP(() => {
    if (isCalm()) return;
    gsap.utils
      .toArray<HTMLElement>("section h2")
      .filter((h) => !h.closest("#sv"))
      .forEach((h) =>
        gsap.from(h.querySelectorAll(".sp>i"), {
          yPercent: 110,
          rotation: 4,
          duration: 0.95,
          stagger: 0.045,
          ease: "power4.out",
          scrollTrigger: { trigger: h, start: "top 86%" },
        }),
      );
  });
  return null;
}
