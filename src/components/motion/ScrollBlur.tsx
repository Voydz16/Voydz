"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * A progressive blur along the bottom of the viewport, so content appears to
 * come into focus as it scrolls up. Shown from the statement section until
 * just before the end of the page, so the footer's last line stays sharp.
 */
export function ScrollBlur() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    ScrollTrigger.create({
      trigger: "#ab",
      start: "top bottom-=40",
      endTrigger: "footer",
      end: "bottom bottom+=160",
      toggleClass: { targets: el, className: "on" },
    });
  });

  return (
    <div className="scroll-blur" ref={ref} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
