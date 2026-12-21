"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRightIcon, GlobeIcon, HomeIcon, LogoMark } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { mainNav, type NavLink } from "@/config/navigation";
import { targetY } from "@/lib/scroll";
import { useSite } from "@/providers/SiteProvider";
import { MobileMenu } from "./MobileMenu";
import { StudioTime } from "./StudioTime";
import "./header.css";

const links: NavLink[] = [{ href: "#top", label: "Home" }, ...mainNav];

/** A section counts as current once its top passes this share of the viewport. */
const SPY_LINE = 0.4;

/**
 * Floating navigation: connected dark segments (logo, links, studio time,
 * call to action) joined by curved necks. A light pill follows the section
 * in view.
 */
export function Header() {
  const { setMenuOpen } = useSite();
  const [active, setActive] = useState(0);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Scroll spy.
  useEffect(() => {
    const update = () => {
      const line = window.scrollY + window.innerHeight * SPY_LINE;
      let current = 0;
      links.forEach((link, i) => {
        if (line >= targetY(link.href)) current = i;
      });
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Move the pill under the active link, and keep it aligned when widths change.
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => {
      const link = nav.querySelectorAll<HTMLAnchorElement>("a")[active];
      if (link) setPill({ x: link.offsetLeft, w: link.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [active]);

  return (
    <>
      <header id="hd">
        <div className="nb">
          <ScrollLink className="nb-blob nb-logo" href="#top" aria-label="VOYDZ, back to top">
            <LogoMark />
          </ScrollLink>
          <span className="nb-neck nb-neck-logo" aria-hidden="true" />

          <nav className={pill ? "nb-blob nb-links ready" : "nb-blob nb-links"} aria-label="Main" ref={navRef}>
            <span
              className="nb-pill"
              aria-hidden="true"
              style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined}
            />
            {links.map((link, i) => (
              <ScrollLink
                key={link.href}
                href={link.href}
                className={i === active ? "on" : undefined}
                aria-current={i === active ? "location" : undefined}
              >
                {link.href === "#top" && <HomeIcon />}
                {link.label}
              </ScrollLink>
            ))}
          </nav>
          <span className="nb-neck nb-neck-links" aria-hidden="true" />

          <div className="nb-blob nb-time">
            <GlobeIcon />
            <StudioTime />
          </div>
          <span className="nb-neck nb-neck-time" aria-hidden="true" />

          <div className="nb-blob nb-act">
            <button className="nb-menu" id="mb" type="button" onClick={() => setMenuOpen(true)}>
              Menu
            </button>
            <ScrollLink className="nb-book" href="#book" aria-label="Book a call">
              <span className="nb-cta">Book a call</span>
              <span className="nb-go">
                <ArrowRightIcon />
              </span>
            </ScrollLink>
          </div>
        </div>
      </header>
      <MobileMenu />
    </>
  );
}
