"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { mainNav } from "@/config/navigation";
import { gsap } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import { getLenis } from "@/lib/smooth-scroll";
import { useSite } from "@/providers/SiteProvider";

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useSite();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) {
      dialog.showModal();
      getLenis()?.stop();
      if (!isCalm()) {
        gsap.from(dialog.querySelectorAll(":scope > a"), {
          yPercent: 60,
          opacity: 0,
          stagger: 0.05,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "all",
        });
      }
    } else if (!menuOpen && dialog.open) {
      dialog.close();
      getLenis()?.start();
    }
  }, [menuOpen]);

  return (
    // `onClose` keeps state in sync when the dialog is dismissed with Escape.
    <dialog id="mn" aria-label="Menu" ref={ref} data-lenis-prevent onClose={() => {
        setMenuOpen(false);
        getLenis()?.start();
      }}>
      <button className="pill l" id="mc" type="button" onClick={() => setMenuOpen(false)}>
        Close
      </button>
      {mainNav.map((link) =>
        link.href === "#services" ? (
          <Link key={link.href} href="/services" onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ) : (
          <ScrollLink key={link.href} href={link.href}>
            {link.label}
          </ScrollLink>
        ),
      )}
      <ScrollLink href="#book">Book a call</ScrollLink>
    </dialog>
  );
}
