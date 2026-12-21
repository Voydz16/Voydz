"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { processSteps } from "@/content/process";
import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import "./process.css";

/** A pinned four-step story; the image and active step follow the scroll. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (isCalm()) return;
      const images = gsap.utils.toArray<HTMLImageElement>("#pim img");
      const last = processSteps.length - 1;
      gsap.set(images.slice(1), { opacity: 0 });

      let current = 0;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const step = Math.min(last, Math.floor(self.progress * processSteps.length));
            if (step !== current) {
              current = step;
              setActive(step);
            }
          },
        },
      });
      images.slice(1).forEach((img, i) => tl.to(img, { opacity: 1, duration: 0.5, ease: "none" }, i + 0.7));
      tl.to({}, { duration: 0.5 }, last + 0.5);

      gsap.fromTo(
        "#pim",
        { scale: 0.86, borderRadius: "60px" },
        {
          scale: 1,
          borderRadius: "28px",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root}>
      <div id="pin">
        <div className="im" id="pim">
          {processSteps.map((step) => (
            <Image key={step.title} src={step.image} alt={step.alt} sizes="(max-width: 820px) 100vw, 55vw" />
          ))}
        </div>
        <div id="pst">
          {processSteps.map((step, i) => (
            <article key={step.title} className={i === active ? "ps on" : "ps"}>
              <h3>{step.title}</h3>
              <div>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
          <ScrollLink className="pill" href="#book">
            Start at step one
          </ScrollLink>
        </div>
      </div>
    </section>
  );
}
