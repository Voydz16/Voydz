"use client";

import { useEffect, useRef, useState, type ElementType } from "react";
import { gsap } from "@/lib/gsap";

interface SwapTextProps {
  as: ElementType;
  text: string;
  /** Slide the text vertically (true) or cross-fade it (false). */
  slide?: boolean;
  animate: boolean;
}

/** Text that animates out, swaps, and animates back in when `text` changes. */
export function SwapText({ as: Tag, text, slide = false, animate }: SwapTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(text);
  const [previous, setPrevious] = useState(text);

  if (text !== previous) {
    setPrevious(text);
    if (!animate) setShown(text);
  }

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate || text === shown) return;
    const tl = gsap
      .timeline()
      .to(el, { yPercent: slide ? -110 : 0, opacity: slide ? 1 : 0, duration: 0.25, ease: "power2.in" })
      .call(() => setShown(text))
      .fromTo(
        el,
        { yPercent: slide ? 110 : 0, opacity: slide ? 1 : 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
      );
    return () => {
      tl.kill();
      gsap.set(el, { yPercent: 0, opacity: 1 });
    };
    // `shown` is intentionally excluded: it changes as a result of this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, animate, slide]);

  return <Tag ref={ref}>{shown}</Tag>;
}
