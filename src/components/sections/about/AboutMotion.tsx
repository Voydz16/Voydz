"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

/** Lights the statement up word by word as it scrolls through. */
export function AboutMotion() {
  useGSAP(() => {
    if (isCalm()) return;
    gsap.fromTo(
      "#say .w",
      { opacity: 0.13 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: "#say", start: "top 78%", end: "bottom 52%", scrub: true },
      },
    );
  });
  return null;
}
