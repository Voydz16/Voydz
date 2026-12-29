"use client";

import { useRef } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import "./closing.css";

/** The last screen: an orange circle opens out of the dark as you reach it. */
export function Closing() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isCalm()) return;
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 80%", end: "top top", scrub: true },
      });
      timeline
        .fromTo(".cl-fill", { clipPath: "circle(8% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "none" })
        .from(".cl-fill > *", { y: 80, opacity: 0, stagger: 0.08, ease: "power2.out", duration: 0.5 }, 0.4);
    },
    { scope: ref },
  );

  return (
    <section className="cl" ref={ref}>
      <div className="cl-fill">
        <p className="cl-title">Bring us the empty space.</p>
        <p className="cl-text">Tell us what’s missing. We’ll show you what could be there.</p>
        {/* Wrapped: the pill has its own transform transition, which would fight the tween. */}
        <div>
          <ScrollLink className="pill" href="#book">
            Book a call <ArrowIcon />
          </ScrollLink>
        </div>
      </div>
    </section>
  );
}
