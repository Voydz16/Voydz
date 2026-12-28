"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import { SplitHeading } from "@/components/ui/SplitText";
import { servicePages } from "@/content/service-pages";
import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";

const offerings = servicePages.flatMap((service) => service.offerings);
const ROWS = 3;
/** Every third item, so each row mixes all the services. */
const rows = Array.from({ length: ROWS }, (_, row) => offerings.filter((_, i) => i % ROWS === row));

/** Everything that can be asked for, as giant lines sliding past each other with the scroll. */
export function Deliverables() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isCalm()) return;
      gsap.utils.toArray<HTMLElement>(".dl-row").forEach((row, i) => {
        const left = i % 2 === 0;
        gsap.fromTo(
          row,
          { xPercent: left ? 0 : -35 },
          {
            xPercent: left ? -35 : 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section className="dl" ref={ref}>
      <div className="dl-head">
        <SplitHeading text="Everything you can ask us for" />
      </div>
      {rows.map((row, i) => (
        <ul className="dl-row" key={i}>
          {row.map((item) => (
            <Fragment key={item.title}>
              <li>{item.title}</li>
              <li className="dl-dot" aria-hidden="true">
                <Image src={item.image} alt="" sizes="120px" />
              </li>
            </Fragment>
          ))}
        </ul>
      ))}
    </section>
  );
}
