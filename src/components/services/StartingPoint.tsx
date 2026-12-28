"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { SplitHeading } from "@/components/ui/SplitText";
import { images, type SiteImage } from "@/config/images";
import { getServicePage } from "@/content/service-pages";

/** Pictures for this section only, so none repeats the zoom-through above. */
const pictures: Record<string, SiteImage> = {
  "brand-design": images.assetTemplates,
  packaging: images.workCafeWest,
  "interfaces-websites": images.workSolora,
  "campaigns-social": images.studio,
  "motion-3d": images.asset3d,
};

const situations = [
  {
    label: "I’m starting something new",
    note: "A name, a look and a place to send people, ready before launch day.",
    slugs: ["brand-design", "packaging", "interfaces-websites"],
  },
  {
    label: "I’m growing what I have",
    note: "More people need to see it, and it has to hold up as you make more things.",
    slugs: ["campaigns-social", "interfaces-websites", "motion-3d"],
  },
  {
    label: "My brand feels dated",
    note: "A careful refresh that keeps what people already recognise.",
    slugs: ["brand-design", "packaging", "motion-3d"],
  },
];

/**
 * Pick where you are and see the services that fit. The round window shows the
 * service under the pointer or focus.
 */
export function StartingPoint() {
  const [choice, setChoice] = useState(0);
  const [hover, setHover] = useState(0);
  const situation = situations[choice];
  const picks = situation.slugs.map((slug) => getServicePage(slug)!);
  const current = picks[hover];

  return (
    <section className="sp-start">
      <div className="in">
        <SplitHeading text="Where are you right now?" />
        <div className="sp-tabs" role="group" aria-label="Your situation">
          {situations.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={i === choice}
              onClick={() => {
                setChoice(i);
                setHover(0);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="sp-body">
          <div className="sp-window">
            {picks.map((service, i) => (
              <Image
                key={`${choice}-${service.slug}`}
                src={pictures[service.slug]}
                alt=""
                sizes="(max-width: 820px) 80vw, 40vw"
                className={i === hover ? "on" : undefined}
              />
            ))}
          </div>

          <div className="sp-side" key={choice}>
            <p className="sp-note">{situation.note}</p>
            <ul>
              {picks.map((service, i) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    onPointerEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                  >
                    <span>{service.title}</span>
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
            <ScrollLink className="pill" href="#book" need={current.need}>
              Talk about this <ArrowIcon />
            </ScrollLink>
          </div>
        </div>
      </div>
    </section>
  );
}
