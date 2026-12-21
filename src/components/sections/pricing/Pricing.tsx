"use client";

import { useEffect, useRef } from "react";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { SplitHeading } from "@/components/ui/SplitText";
import { SwapText } from "@/components/ui/SwapText";
import { pricingPlans } from "@/content/pricing";
import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import { useSite } from "@/providers/SiteProvider";
import "./pricing.css";

export function Pricing() {
  const { pricing, setMonthly } = useSite();
  const { monthly, animate } = pricing;
  const mode = monthly ? "monthly" : "project";
  const labelRef = useRef<HTMLSpanElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (animate) gsap.from(labelRef.current, { y: ".5em", opacity: 0, filter: "blur(8px)", duration: 0.4 });
  }, [monthly, animate]);

  useGSAP(() => {
    if (isCalm()) return;
    gsap.from(".pc", {
      y: 120,
      rotation: (i: number) => (i ? 4 : -4),
      duration: 1.1,
      stagger: 0.12,
      ease: "power4.out",
      clearProps: "transform",
      scrollTrigger: { trigger: "#pl", start: "top 88%" },
    });
  });

  return (
    <section id="price">
      <div className="in">
        <SplitHeading
          text="Clear scope and a clear cost, "
          after={
            <label>
              <input
                type="checkbox"
                id="mo"
                aria-label="Show monthly pricing"
                checked={monthly}
                onChange={(e) => setMonthly(e.target.checked, { animate: true })}
              />
              <span id="tg" />
              <span id="tw" ref={labelRef}>
                {monthly ? "by month" : "by project"}
              </span>
            </label>
          }
        />
        <div id="pl">
          {pricingPlans.map((plan) => (
            <article key={plan.label} className={plan.dark ? "pc b bz dk" : "pc bz"}>
              <span>{plan.label}</span>
              <div className="tp">
                <p className="big">
                  <SwapText as="i" text={plan.title[mode]} slide animate={animate} />
                </p>
                <ScrollLink className="pill" href="#book">
                  {plan.cta}
                </ScrollLink>
              </div>
              <div className="bd">
                <SwapText as="p" text={plan.description[mode]} animate={animate} />
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
