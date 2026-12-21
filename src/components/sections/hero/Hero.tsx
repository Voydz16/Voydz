"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import heroImage from "@/assets/images/hero.jpg";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { services } from "@/content/services";
import { gsap, useGSAP } from "@/lib/gsap";
import { INTRO_CLASS, isCalm } from "@/lib/motion";
import { createHeroScene, type HeroPose, type HeroSceneState } from "@/lib/webgl/hero-scene";
import "./hero.css";

/** How far the page must scroll before a hovered word stops holding the focus. */
const HOVER_RELEASE_PX = 12;

const PICKER_HINT = "Choose what you need and we’ll carry it into your call request.";

function Letters({ word }: { word: string }) {
  return (
    <>
      {[...word].map((letter, i) => (
        <span key={i}>
          <i>{letter}</i>
        </span>
      ))}
    </>
  );
}

/**
 * The pinned opening stage: a WebGL figure with a void for a face turns toward
 * the pointer, then scrolling flies the camera into the void where the service
 * picker appears.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);
  const focusRef = useRef<(index: number) => void>(() => {});
  /** Scroll position where a word was hovered or focused, or null when none is. */
  const hoverRef = useRef<number | null>(null);

  useGSAP(
    (_context, contextSafe) => {
      const top = root.current;
      if (!top || !contextSafe) return;
      if (isCalm()) {
        document.documentElement.classList.remove(INTRO_CLASS);
        return;
      }

      const canvas = top.querySelector<HTMLCanvasElement>("#gl")!;
      const poster = top.querySelector<HTMLImageElement>("#ps")!;
      const header = document.getElementById("hd");
      const st: HeroSceneState = { z: 0, i: 0, w: 0, a: 0 };
      const pointer = { x: 0, y: 0 };
      const pose: HeroPose = { yaw: 0, pitch: 0 };

      /* ---------- Live figure ---------- */
      const scene = createHeroScene(canvas);
      if (!scene) {
        canvas.style.display = "none";
        gsap.set("#sv", { background: "linear-gradient(130deg,#1a0a04,#b53006 60%,#140804)" });
      }

      const onPointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      let visible = true;
      const observer = new IntersectionObserver((entries) => (visible = entries[0].isIntersecting));
      observer.observe(top);

      const tick = (time: number, deltaMs: number) => {
        if (!scene || !visible || document.hidden) return;
        const idle = Math.sin(time * 0.45) * 0.16;
        pose.yaw += ((pointer.x * 0.62 + idle) * (1 - st.z) - pose.yaw) * 0.06;
        pose.pitch += (pointer.y * 0.2 * (1 - st.z) - pose.pitch) * 0.06;
        scene.render(time, st, pose);
        scene.adapt(deltaMs);
      };
      if (scene) {
        gsap.ticker.add(tick);
        poster.style.opacity = "0";
      }

      /* ---------- Intro ---------- */
      // Removing the pre-paint class and creating the `from` tweens in the same
      // task means the natural state is never painted.
      document.documentElement.classList.remove(INTRO_CLASS);
      gsap.set("#he", { autoAlpha: 1 });
      gsap
        .timeline()
        .to(st, { i: 0.35, duration: 0.08, delay: 0.25 })
        .to(st, { i: 0.04, duration: 0.1 })
        .to(st, { i: 0.6, duration: 0.07 })
        .to(st, { i: 0.15, duration: 0.12 })
        .to(st, { i: 1, duration: 1.5, ease: "power2.out" })
        .from("h1 i", { yPercent: 118, duration: 1.15, stagger: 0.055, ease: "power4.out" }, 0.55)
        .fromTo("#he p", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 1.35)
        .fromTo(
          "#he>.pill",
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "transform" },
          1.45,
        )
        .from(header, { yPercent: -100, duration: 0.8, ease: "power3.out", clearProps: "transform" }, 1.3);

      /* ---------- Service focus ---------- */
      let current = -1;
      const focus = contextSafe((index: number) => {
        if (index === current) return;
        current = index;
        setActive(index);
        gsap.to(st, { w: index, duration: 1.3, ease: "power2.out", overwrite: "auto" });
      });
      focusRef.current = focus;
      focus(0);

      /* ---------- Scroll through the stage ---------- */
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: top,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              // Hovering a word pins the focus to it, but scrolling takes over again:
              // the stage is sticky, so the pointer stays over the same word while scrolling.
              if (hoverRef.current !== null && Math.abs(window.scrollY - hoverRef.current) > HOVER_RELEASE_PX) {
                hoverRef.current = null;
              }
              if (self.progress > 0.36 && hoverRef.current === null) {
                focus(Math.min(services.length - 1, Math.floor(((self.progress - 0.36) / 0.62) * services.length)));
              }
            },
          },
        })
        .to(st, { z: 1, duration: 0.3, ease: "power1.in" }, 0)
        .to("h1 b", { xPercent: -60, opacity: 0, duration: 0.16, ease: "power1.in" }, 0.02)
        .to("h1 em", { xPercent: 60, opacity: 0, duration: 0.16, ease: "power1.in" }, 0.02)
        .fromTo(["#he p", "#he>.pill"], { opacity: 1 }, { opacity: 0, duration: 0.06, immediateRender: false }, 0.004)
        .set("#he", { autoAlpha: 0 }, 0.19)
        .to(st, { a: 1, duration: 0.05 }, 0.29)
        .fromTo("#sv", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.31)
        .fromTo("#sv", { scale: 0.82 }, { scale: 1, duration: 0.06, ease: "power2.out" }, 0.31)
        .to({}, { duration: 0.63 }, 0.37);

      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        observer.disconnect();
        gsap.ticker.remove(tick);
        scene?.dispose();
        poster.style.opacity = "";
        canvas.style.display = "";
        focusRef.current = () => {};
      };
    },
    { scope: root },
  );

  // Fade the description in whenever the focused service changes.
  useEffect(() => {
    if (active < 0 || isCalm()) return;
    gsap.fromTo("#sd", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, overwrite: true });
  }, [active]);

  const pinFocus = (index: number) => {
    hoverRef.current = window.scrollY;
    focusRef.current(index);
  };
  const releaseFocus = () => {
    hoverRef.current = null;
  };
  const hoverHandlers = (index: number) => ({
    onPointerEnter: () => pinFocus(index),
    onFocus: () => pinFocus(index),
    onPointerLeave: releaseFocus,
    onBlur: releaseFocus,
  });

  return (
    <section id="top" ref={root}>
      <b className="an" id="services" />
      <div id="stk">
        <Image
          id="ps"
          src={heroImage}
          alt="A black figure with a glowing orange void where its face would be"
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
        <canvas id="gl" aria-hidden="true" />
        <div id="he">
          <h1 aria-label="VOYDZ Studio">
            <b aria-hidden="true">
              <Letters word="VOYDZ" />
            </b>
            <em aria-hidden="true">
              <Letters word="STUDIO" />
            </em>
          </h1>
          <p>
            An independent creative and digital agency from Faisalabad. We design brands, websites and campaigns out
            of empty space.
          </p>
          <ScrollLink className="pill l" href="#book">
            Start a project <ArrowIcon />
          </ScrollLink>
        </div>
        <div id="sv">
          <h2>Pick a starting point.</h2>
          <p id="sd" aria-live="off">
            {active >= 0 ? services[active].description : PICKER_HINT}
          </p>
          <div id="ws">
            {services.map((service, i) => (
              <Fragment key={service.name}>
                {i > 0 && (
                  <>
                    <s>.</s>{" "}
                  </>
                )}
                <ScrollLink
                  href="#book"
                  need={service.name}
                  className={i === active ? "on" : undefined}
                  {...hoverHandlers(i)}
                >
                  {service.name}
                </ScrollLink>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
