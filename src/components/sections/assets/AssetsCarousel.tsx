"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { SplitHeading } from "@/components/ui/SplitText";
import { assetProducts } from "@/content/assets";
import { gsap, useGSAP } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import "./assets.css";

const count = assetProducts.length;

export function AssetsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const firstRender = useRef(true);

  /** Picks the slide closest to the centre of the track. */
  const pick = useCallback(() => {
    const cr = track.current;
    if (!cr) return;
    const middle = cr.scrollLeft + cr.clientWidth / 2;
    let best = 0;
    let distance = Infinity;
    Array.from(cr.children as HTMLCollectionOf<HTMLElement>).forEach((slide, i) => {
      const d = Math.abs(slide.offsetLeft - cr.offsetLeft + slide.offsetWidth / 2 - middle);
      if (d < distance) {
        distance = d;
        best = i;
      }
    });
    if (best === indexRef.current) return;
    indexRef.current = best;
    setIndex(best);
  }, []);

  const goTo = (i: number) => {
    const cr = track.current;
    if (!cr) return;
    const slide = cr.children[(i + count) % count] as HTMLElement;
    cr.scrollTo({
      left: slide.offsetLeft - cr.offsetLeft - (cr.clientWidth - slide.offsetWidth) / 2,
      behavior: isCalm() ? "auto" : "smooth",
    });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      goTo(indexRef.current + (e.key === "ArrowLeft" ? -1 : 1));
    }
  };

  // Animate the caption whenever the slide changes.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (isCalm()) return;
    gsap.fromTo(
      ["#at", "#ap"],
      { y: 16, opacity: 0, filter: "blur(6px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.5, stagger: 0.06, overwrite: true },
    );
  }, [index]);

  useGSAP(() => {
    pick();
    if (isCalm()) return;
    gsap.from("#cr>.im", {
      x: () => window.innerWidth * 0.35,
      stagger: 0.08,
      duration: 1.2,
      ease: "power4.out",
      clearProps: "transform",
      scrollTrigger: { trigger: "#cr", start: "top 82%" },
    });
  });

  const current = assetProducts[index];

  return (
    <section id="assets">
      <div id="as">
        <div className="in">
          <SplitHeading text="Assets, for people who make things too" />
          <div
            id="cr"
            ref={track}
            tabIndex={0}
            role="group"
            aria-label="VOYDZ Assets, use left and right arrow keys"
            onScroll={pick}
            onKeyDown={onKeyDown}
          >
            {assetProducts.map((asset) => (
              <div key={asset.title} className="im">
                <Image src={asset.image} alt={asset.alt} sizes="(max-width: 1520px) 88vw, 1340px" />
              </div>
            ))}
          </div>
          <div id="ifo" className="bz">
            <div>
              <div id="dots">
                {assetProducts.map((asset, i) => (
                  <button
                    key={asset.title}
                    type="button"
                    aria-label={asset.title}
                    aria-current={i === index}
                    onClick={() => goTo(i)}
                  />
                ))}
              </div>
              <h3 id="at" aria-live="polite">
                {current.title}
              </h3>
            </div>
            <p id="ap">{current.description}</p>
            <div className="ab">
              <button className="rd" id="pv" type="button" aria-label="Previous" onClick={() => goTo(indexRef.current - 1)}>
                <ChevronLeft />
              </button>
              <button className="rd" id="nx" type="button" aria-label="Next" onClick={() => goTo(indexRef.current + 1)}>
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
