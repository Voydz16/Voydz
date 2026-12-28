"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * A progressive blur along the bottom of the viewport, so content appears to
 * come into focus as it scrolls up. On the home page it starts at the
 * statement section; on /services only once the fall-through has ended, so its
 * words stay sharp; elsewhere after the first screen. It always clears just
 * before the end of the page, so the footer's last line stays sharp. A mouse
 * pointer over the band clears a soft circle in it, to read what is underneath.
 */
export function ScrollBlur() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const clear = () => {
      el.classList.remove("hole");
    };
    const follow = (event: PointerEvent) => {
      // Touch has no hover: a swipe to scroll should not punch holes.
      if (event.pointerType === "touch") return;
      // Measured from the band's resting place, so sliding in doesn't skew it.
      const y = event.clientY - (window.innerHeight - el.offsetHeight);
      // Elsewhere on the screen the circle can't reach the band: skip the work.
      const near = y > -140;
      el.classList.toggle("hole", near);
      if (!near) return;
      el.style.setProperty("--mx", `${event.clientX}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("pointermove", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", clear);
    };
  }, []);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      // Pages left behind stay in the DOM, hidden, so only a rendered match counts.
      const shown = (selector: string) =>
        Array.from(document.querySelectorAll(selector)).find((node) => node.getClientRects().length > 0);
      const statement = shown("#ab");
      const fall = shown("#ft");
      ScrollTrigger.create({
        trigger: statement ?? fall ?? document.body,
        start: statement ? "top bottom-=40" : fall ? "bottom bottom" : "top+=240 top",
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
    </div>
  );
}
