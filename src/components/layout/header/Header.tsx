"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRightIcon, HomeIcon, LogoMark } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { mainNav, type NavLink } from "@/config/navigation";
import { targetY } from "@/lib/scroll";
import { useSite } from "@/providers/SiteProvider";
import { MobileMenu } from "./MobileMenu";
import { ServicesMenu } from "./ServicesMenu";
import "./header.css";

/** Every section the scroll spy tracks, in page order. */
const spyLinks: NavLink[] = [{ href: "#top", label: "Home" }, ...mainNav];
/** Work has its own segment; the rest sit in the links segment. */
const WORK = "#work";
const links = spyLinks.filter((link) => link.href !== WORK);

/** A section counts as current once its top passes this share of the viewport. */
const SPY_LINE = 0.4;
/** Grace period before the dropdown closes, so the pointer can cross the gap. */
const CLOSE_DELAY = 160;

/**
 * Floating navigation: connected dark segments (logo, links, work, call to
 * action) joined by curved necks. A light pill follows the section in view,
 * and Services opens a dropdown as wide as the bar.
 */
export function Header() {
  const { setMenuOpen } = useSite();
  const pathname = usePathname();
  const home = pathname === "/";
  const [spyHref, setSpyHref] = useState<string>("#top");
  // Off the home page the current route decides: Services for /services/*.
  const activeHref = home ? spyHref : pathname.startsWith("/services") ? "#services" : "";
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const active = links.findIndex((link) => link.href === activeHref);

  // Scroll spy, on the home page only.
  useEffect(() => {
    if (!home) return;
    const update = () => {
      const line = window.scrollY + window.innerHeight * SPY_LINE;
      let current = spyLinks[0].href;
      spyLinks.forEach((link) => {
        if (line >= targetY(link.href)) current = link.href;
      });
      setSpyHref(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  // Move the pill under the active link, and keep it aligned when widths change.
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav || active < 0) return;
    const measure = () => {
      const link = nav.querySelectorAll<HTMLAnchorElement>(":scope > a")[active];
      if (link) setPill({ x: link.offsetLeft, w: link.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [active]);

  // Escape closes the dropdown.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [servicesOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // A new page closes the dropdown.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setServicesOpen(false);
  }

  const openServices = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServices = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), CLOSE_DELAY);
  };
  const hoverProps = { onMouseEnter: openServices, onMouseLeave: closeServices };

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
              className={active < 0 ? "nb-pill off" : "nb-pill"}
              aria-hidden="true"
              style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined}
            />
            {links.map((link, i) => {
              const services = link.href === "#services";
              const className =
                [i === active && "on", services && servicesOpen && "open"].filter(Boolean).join(" ") || undefined;
              if (services) {
                return (
                  <Link
                    key={link.href}
                    href="/services"
                    className={className}
                    aria-current={i === active ? "page" : undefined}
                    aria-expanded={servicesOpen}
                    aria-controls="nb-services"
                    onMouseEnter={openServices}
                    onMouseLeave={closeServices}
                    onFocus={openServices}
                    onClick={() => setServicesOpen(false)}
                  >
                    {link.label}
                    <svg className="nb-caret" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="m3 4.5 3 3 3-3" />
                    </svg>
                  </Link>
                );
              }
              return (
                <ScrollLink
                  key={link.href}
                  href={link.href}
                  className={className}
                  aria-current={i === active ? "location" : undefined}
                >
                  {link.href === "#top" && <HomeIcon />}
                  {link.label}
                </ScrollLink>
              );
            })}
          </nav>
          <span className="nb-neck nb-neck-links" aria-hidden="true" />

          <div className="nb-blob nb-work">
            <ScrollLink
              href={WORK}
              className={activeHref === WORK ? "on" : undefined}
              aria-current={activeHref === WORK ? "location" : undefined}
            >
              Work
            </ScrollLink>
          </div>
          <span className="nb-neck nb-neck-work" aria-hidden="true" />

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

          <div className="nb-drop" {...hoverProps} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeServices();
          }}>
            <ServicesMenu id="nb-services" open={servicesOpen} onPick={() => setServicesOpen(false)} />
          </div>
        </div>
      </header>
      <MobileMenu />
    </>
  );
}
