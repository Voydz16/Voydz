import Image from "next/image";
import type { CSSProperties } from "react";
import { SplitHeading } from "@/components/ui/SplitText";
import type { SiteImage } from "@/config/images";
import { capabilities } from "@/content/capabilities";
import { ServiceStackMotion } from "./ServiceStackMotion";
import "./service-stack.css";

interface StackCard {
  title: string;
  description: string;
  image: SiteImage;
  alt: string;
  tags?: string[];
}

interface ServiceStackProps {
  title?: string;
  items?: StackCard[];
}

/** Sticky cards that pile on top of each other while scrolling. */
export function ServiceStack({ title = "Five ways we fill the void", items = capabilities }: ServiceStackProps) {
  return (
    <section id="stack">
      <div className="in">
        <SplitHeading text={title} />
        <div id="fcs">
          {items.map((item, i) => (
            <article key={item.title} className="fc" style={{ "--i": i } as CSSProperties}>
              <div className="bz dk">
                <div className="tx">
                  <span className="n">0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.tags && (
                    <ul>
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="im">
                  <Image src={item.image} alt={item.alt} sizes="(max-width: 820px) 100vw, 50vw" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ServiceStackMotion />
    </section>
  );
}
