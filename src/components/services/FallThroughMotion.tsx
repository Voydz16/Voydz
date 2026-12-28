"use client";

import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import { scrollToY } from "@/lib/scroll";

export interface Circle {
  x: number;
  y: number;
  rx: number;
  ry: number;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Drives the /services fall-through from scroll position. For each step, the
 * current picture scales up around its circle while the next one shows through
 * an ellipse clipped to that circle, until it fills the screen.
 */
export function FallThroughMotion() {
  useGSAP(() => {
    const section = document.getElementById("ft");
    const stage = section?.querySelector<HTMLElement>(".ft-stage");
    if (!section || !stage || isCalm()) return;

    const layers = Array.from(stage.querySelectorAll<HTMLElement>(".ft-layer"));
    const texts = Array.from(stage.querySelectorAll<HTMLElement>(".ft-tx"));
    const dots = Array.from(stage.querySelectorAll<HTMLButtonElement>(".ft-dots button"));
    const last = layers.length - 1;

    let width = 0;
    let height = 0;
    /** Each picture and its circle, scaled to cover the stage. The end layer has none. */
    let boxes: ({ img: HTMLImageElement; w: number; h: number } & Circle)[] = [];

    const measure = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      boxes = layers.slice(0, last).map((layer) => {
        const img = layer.querySelector("img")!;
        const circle = JSON.parse(layer.dataset.circle!) as Circle;
        const w = Number(img.getAttribute("width"));
        const h = Number(img.getAttribute("height"));
        const s = Math.max(width / w, height / h) * 1.001;
        img.style.width = `${w * s}px`;
        img.style.height = `${h * s}px`;
        return { img, w: w * s, h: h * s, x: circle.x * s, y: circle.y * s, rx: circle.rx * s, ry: circle.ry * s };
      });
    };

    const render = (progress: number) => {
      const q = progress * last;
      const current = Math.min(last, Math.floor(q + 0.25));
      /** The opening in the previous picture, through which this one is seen. */
      let hole: Circle | null = null;

      layers.forEach((layer, i) => {
        const t = q - i;
        const visible = t > -0.66 && t < 1 && (i === 0 || hole !== null || t >= 0);
        layer.style.display = visible ? "block" : "none";
        if (visible) {
          layer.style.clipPath = hole ? `ellipse(${hole.rx}px ${hole.ry}px at ${hole.x}px ${hole.y}px)` : "none";
        }

        let next: Circle | null = null;
        if (i < last && visible) {
          const box = boxes[i];
          const zoom = clamp((t - 0.34) / 0.66);
          // Scale at which the circle covers the whole screen.
          const far = (Math.hypot(width, height) * 0.62) / Math.min(box.rx, box.ry);
          const k =
            t < 0
              ? 1 + 0.22 * ease(clamp(-t / 0.66))
              : Math.exp(Math.pow(zoom, 1.15) * Math.log(Math.max(far, 2) * 1.25));
          // Glide the circle to the centre while zooming, never exposing an edge.
          const m = ease(clamp(zoom * 1.3));
          const restX = clamp(width / 2 - box.x, width - box.w, 0) + box.x;
          const restY = clamp(height * 0.42 - box.y, height - box.h, 0) + box.y;
          const tx = clamp(mix(restX, width / 2, m) - box.x * k, width - box.w * k, 0);
          const ty = clamp(mix(restY, height / 2, m) - box.y * k, height - box.h * k, 0);
          box.img.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
          if (zoom > 0) {
            const open = clamp(zoom / 0.1);
            const full = zoom > 0.995;
            next = {
              x: box.x * k + tx,
              y: box.y * k + ty,
              rx: full ? 9000 : box.rx * k * open,
              ry: full ? 9000 : box.ry * k * open,
            };
          }
        }
        hole = next;

        const fadeIn = ease(clamp((t + 0.14) / 0.14));
        const opacity =
          i === last
            ? ease(clamp((t + 0.16) / 0.14))
            : Math.min(i ? fadeIn : 1, 1 - ease(clamp((t - 0.3) / 0.14)));
        texts[i].style.visibility = opacity > 0.01 ? "visible" : "hidden";
        texts[i].style.opacity = String(opacity);
      });

      dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === current)));
      stage.classList.toggle("done", current === last);
    };

    measure();
    // Decoding up front avoids a hitch when a hidden picture first appears.
    boxes.forEach(({ img }) => img.decode().catch(() => {}));

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => render(self.progress),
    });
    render(trigger.progress);

    const observer = new ResizeObserver(() => {
      measure();
      render(trigger.progress);
    });
    observer.observe(stage);

    const jump = dots.map((dot, i) => {
      const onClick = () => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        scrollToY(top + (i / last) * (section.offsetHeight - window.innerHeight) + 2);
      };
      dot.addEventListener("click", onClick);
      return () => dot.removeEventListener("click", onClick);
    });

    return () => {
      observer.disconnect();
      jump.forEach((remove) => remove());
    };
  });
  return null;
}
