"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

export function FooterMotion() {
  useGSAP(() => {
    if (isCalm()) return;
    // The column rises out of the page as the footer comes in.
    gsap.from("#pc", {
      yPercent: () => (window.innerWidth > 820 ? 38 : 0),
      ease: "none",
      scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: true },
    });
    gsap.utils.toArray<HTMLElement>(".fs").forEach((column) => {
      gsap
        .timeline({ scrollTrigger: { trigger: column, start: "top 94%" } })
        .from(column, { borderTopColor: "#0000", duration: 0.6 })
        .from(
          [column.querySelector("h3"), ...column.querySelectorAll("li")],
          { y: 18, opacity: 0, filter: "blur(8px)", duration: 0.7, stagger: 0.06, ease: "power3.out", clearProps: "all" },
          0,
        );
    });
    gsap.from(["#so>*", ".fe>a", ".fe>p", ".ff>*"], {
      y: 18,
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.7,
      stagger: 0.05,
      ease: "power3.out",
      clearProps: "all",
      scrollTrigger: { trigger: ".ff", start: "top 99%" },
    });
  });
  return null;
}
