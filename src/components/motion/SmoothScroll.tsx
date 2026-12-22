"use client";

import "lenis/dist/lenis.css";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import { scrollToHash } from "@/lib/scroll";
import { setLenis } from "@/lib/smooth-scroll";
import type { Hash } from "@/types/content";

/** Scrolls to the section in the URL hash once the new page has laid out. */
function landOnHash() {
  const hash = window.location.hash as Hash;
  if (hash.length < 2 || !document.querySelector(hash === "#services" ? "#sv" : hash)) return;
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    scrollToHash(hash);
  });
}

/**
 * Inertial smooth scrolling for the whole page. Wheel and trackpad glide;
 * touch keeps the browser's native scroll. Not started for visitors who
 * prefer reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  // Read on the client's first render: the boot script has already set the
  // class by then. Server and client produce the same DOM either way, since
  // the root Lenis component renders no element of its own.
  const [enabled] = useState(() => !isCalm());
  if (!enabled) return <>{children}</>;

  return (
    <ReactLenis
      root
      autoRaf={false}
      options={{ lerp: 0.09, smoothWheel: true, anchors: true, syncTouch: false, autoRaf: false }}
    >
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}

/** Drives Lenis from GSAP's ticker and keeps ScrollTrigger in step with it. */
function LenisBridge() {
  const lenis = useLenis();
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (!lenis) return;
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();
    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", ScrollTrigger.update);
      setLenis(null);
    };
  }, [lenis]);

  // New pages start at the top, or at the section a link like "/#work" names.
  useEffect(() => {
    if (!lenis || pathname === lastPath.current) return;
    lastPath.current = pathname;
    lenis.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();
    landOnHash();
  }, [lenis, pathname]);

  // A first visit to "/#work" from another page or a shared link.
  useEffect(() => {
    if (lenis) landOnHash();
  }, [lenis]);

  return null;
}
