"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * A progressive blur along the bottom of the viewport, so content appears to
 * come into focus as it scrolls up. On the home page it starts at the
 * statement section; elsewhere after the first screen. It always clears just
 * before the end of the page, so the footer's last line stays sharp.
 */
export function ScrollBlur() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const statement = document.querySelector("#ab");
      ScrollTrigger.create({
        trigger: statement ?? document.body,
        start: statement ? "top bottom-=40" : "top+=240 top",
        endTrigger: "footer",
        end: "bottom bottom+=160",
        toggleClass: { targets: el, className: "on" },
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div className="scroll-blur" ref={ref} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
