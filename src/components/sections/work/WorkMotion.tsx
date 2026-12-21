"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

/** Project details rise in as each case study reaches the middle of the screen. */
export function WorkMotion() {
  useGSAP(() => {
    if (isCalm()) return;
    gsap.utils.toArray<HTMLElement>(".pj").forEach((project) =>
      gsap.from(project.querySelectorAll("h3,.tx>p,dl div,.bt"), {
        y: 34,
        opacity: 0,
        stagger: 0.07,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: project, start: "top 62%" },
      }),
    );
  });
  return null;
}
