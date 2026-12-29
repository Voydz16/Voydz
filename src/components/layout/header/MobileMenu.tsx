"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { mainNav, pageFor } from "@/config/navigation";
import { gsap } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import { getLenis } from "@/lib/smooth-scroll";
import { useSite } from "@/providers/SiteProvider";

/** The menu opens out of, and folds back into, the Menu button. */
const SHUT = "circle(0% at 82% 42px)";
const OPEN = "circle(150% at 82% 42px)";

/** A link's words: they rise in on open and roll to orange on hover. */
function Label({ text }: { text: string }) {
  return (
    <>
      <span className="mn-label">
        <span className="mn-in">
          <span className="mn-roll">
            <span data-text={text}>{text}</span>
          </span>
        </span>
      </span>
      <ArrowRightIcon />
    </>
  );
}

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useSite();
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const calm = isCalm();
    gsap.killTweensOf(dialog);

    if (menuOpen) {
      if (!dialog.open) dialog.showModal();
      getLenis()?.stop();
      if (calm) return;
      gsap.fromTo(
        dialog,
        { clipPath: SHUT },
        { clipPath: OPEN, duration: 0.7, ease: "power3.inOut", clearProps: "clipPath" },
      );
      gsap.fromTo(
        dialog.querySelectorAll(".mn-in"),
        { yPercent: 110, rotation: 4 },
        { yPercent: 0, rotation: 0, delay: 0.2, stagger: 0.06, duration: 0.8, ease: "power4.out", overwrite: true },
      );
    } else if (dialog.open) {
      getLenis()?.start();
      if (calm) dialog.close();
      else
        gsap.fromTo(
          dialog,
          { clipPath: OPEN },
          { clipPath: SHUT, duration: 0.45, ease: "power3.inOut", onComplete: () => dialog.close() },
        );
    }
  }, [menuOpen]);

  // Scrolling is paused while the menu is open. Resume it before a link's own
  // handler runs, or the scroll to its section is ignored.
  const resume = (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) getLenis()?.start();
  };

  return (
    <dialog
      id="mn"
      aria-label="Menu"
      ref={ref}
      data-lenis-prevent
      onClickCapture={resume}
      // Escape plays the closing animation too.
      onCancel={(event) => {
        event.preventDefault();
        setMenuOpen(false);
      }}
      onClose={() => {
        setMenuOpen(false);
        getLenis()?.start();
      }}
    >
      <button className="pill l" id="mc" type="button" onClick={() => setMenuOpen(false)}>
        Close
      </button>
      {mainNav.map((link) => {
        const href = link.href === "#services" ? "/services" : pageFor[link.href];
        if (href) {
          const current = pathname.startsWith(href);
          return (
            <Link
              key={link.href}
              href={href}
              aria-label={link.label}
              aria-current={current ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <Label text={link.label} />
            </Link>
          );
        }
        return (
          <ScrollLink key={link.href} href={link.href} aria-label={link.label}>
            <Label text={link.label} />
          </ScrollLink>
        );
      })}
      <ScrollLink href="#book" aria-label="Book a call">
        <Label text="Book a call" />
      </ScrollLink>
    </dialog>
  );
}
