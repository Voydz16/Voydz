import Image from "next/image";
import type React from "react";
import Link from "next/link";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ArrowIcon } from "@/components/ui/icons";
import { servicePages } from "@/content/service-pages";
import { PageTitle, ServiceCta } from "./parts";
import { StackMotion } from "./StackMotion";
import "./services.css";

const number = (i: number) => String(i + 1).padStart(2, "0");

/** /services: every service as a large row that leads to its own page. */
export function ServicesIndex() {
  return (
    <main className="svp">
      <section className="svp-hero">
        <div className="in">
          <p className="svp-eyebrow">Services · {String(servicePages.length).padStart(2, "0")}</p>
          <PageTitle text="What we can make for you" />
          <p className="svp-intro">
            Five ways we help brands get seen and used. Pick the one closest to what you need, or book a call and we’ll
            work it out together.
          </p>
        </div>
      </section>

      <section className="stk" id="stk" aria-label="All services">
        {servicePages.map((service, i) => (
          <div className="stk-wrap" key={service.slug} style={{ zIndex: i + 1, "--i": i } as React.CSSProperties}>
            <article className="stk-card">
              <div className="stk-tx">
                <span className="stk-n">{number(i)}</span>
                <div className="stk-body">
                  <h2 className="stk-title">{service.title}</h2>
                  <p className="stk-desc">{service.summary}</p>
                  <ul className="stk-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <Link className="pill l" href={`/services/${service.slug}`}>
                    View service <ArrowIcon />
                  </Link>
                </div>
              </div>
              <div className="stk-img">
                <Image src={service.image} alt={service.alt} sizes="(max-width: 767px) 90vw, 46vw" />
              </div>
            </article>
          </div>
        ))}
        <StackMotion scope="#stk" />
      </section>

      <ServiceCta title="Not sure which one you need?" text="Tell us what’s missing and we’ll point you the right way." />
      <HeadingReveal />
    </main>
  );
}
