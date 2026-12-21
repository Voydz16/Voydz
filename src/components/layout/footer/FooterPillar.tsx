"use client";

import { useEffect, useRef } from "react";
import pillarSprite from "@/assets/images/pillar.webp";
import { gsap } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

const FRAME_W = 440;
const FRAME_H = 1080;
const FRAMES = 15;
const CENTER = (FRAMES - 1) / 2;

/**
 * A fluted column ending in a faceless head. Fifteen pre-drawn views are
 * swapped so the head turns toward the pointer, and sways when idle.
 */
export function FooterPillar() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const ctx = canvas.current?.getContext("2d");
    if (!box || !ctx) return;

    const sprite = new Image();
    let turn = CENTER;
    let aim = CENTER;
    const draw = () => {
      if (!sprite.complete || !sprite.width) return;
      const frame = Math.max(0, Math.min(FRAMES - 1, Math.round(turn)));
      ctx.clearRect(0, 0, FRAME_W, FRAME_H);
      ctx.drawImage(sprite, frame * FRAME_W, 0, FRAME_W, FRAME_H, 0, 0, FRAME_W, FRAME_H);
    };
    sprite.onload = draw;
    sprite.src = pillarSprite.src;

    if (isCalm()) return;

    let visible = false;
    const observer = new IntersectionObserver((entries) => (visible = entries[0].isIntersecting));
    observer.observe(box);

    let lastPointer = -9;
    const onPointerMove = (e: PointerEvent) => {
      const b = box.getBoundingClientRect();
      lastPointer = gsap.ticker.time;
      const offset = ((e.clientX - b.left - b.width / 2) / (window.innerWidth * 0.42)) * CENTER;
      aim = CENTER - Math.max(-CENTER, Math.min(CENTER, offset));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const tick = (t: number) => {
      if (!visible) return;
      if (t - lastPointer > 3) aim = CENTER + Math.sin(t * 0.7) * 5;
      const before = Math.round(turn);
      turn += (aim - turn) * 0.09;
      if (Math.round(turn) !== before) draw();
    };
    gsap.ticker.add(tick);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gsap.ticker.remove(tick);
      sprite.onload = null;
    };
  }, []);

  return (
    <div id="pl2" ref={wrap}>
      <canvas
        id="pc"
        ref={canvas}
        width={FRAME_W}
        height={FRAME_H}
        role="img"
        aria-label="A white fluted column that ends in a faceless head with a glowing orange void"
      />
    </div>
  );
}
