"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

interface EntranceMotionProps {
  targets: string;
  trigger: string;
  start: string;
  /** Serializable `gsap.from` vars. */
  vars: gsap.TweenVars;
}

/** A one-shot `gsap.from` entrance that plays when `trigger` scrolls into view. */
export function EntranceMotion({ targets, trigger, start, vars }: EntranceMotionProps) {
  useGSAP(() => {
    if (isCalm()) return;
    gsap.from(targets, { ...vars, scrollTrigger: { trigger, start } });
  });
  return null;
}
