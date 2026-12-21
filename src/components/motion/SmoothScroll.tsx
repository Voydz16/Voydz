"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import { setLenis } from "@/lib/smooth-scroll";

/**
 * Inertial smooth scrolling (Lenis) driven by GSAP's ticker, so scroll
 * position and ScrollTrigger animations update in the same frame.
 * Also refreshes ScrollTrigger once fonts and images have settled.
 */
export function SmoothScroll() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });

    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;
    if (!isCalm()) {
      lenis = new Lenis({
        lerp: 0.13,
        wheelMultiplier: 1.15,
        smoothWheel: true,
        // Let the time-slot list and textarea scroll on their own.
        allowNestedScroll: true,
        autoRaf: false,
      });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const instance = lenis;
      raf = (time) => instance.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      window.removeEventListener("load", refresh);
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
