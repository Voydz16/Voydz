"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { scrollToHash } from "@/lib/scroll";
import { useSite } from "@/providers/SiteProvider";
import type { Hash } from "@/types/content";

interface ScrollLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: Hash;
  /** Pre-selects a service in the booking form. */
  need?: string;
}

/** In-page link that closes the menu, carries a chosen service and scrolls smoothly. */
export function ScrollLink({ href, need, onClick, children, ...rest }: ScrollLinkProps) {
  const { setNeed, setMenuOpen } = useSite();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    // Lenis also handles hash links (anchors: true); stop it from re-targeting
    // without our offsets (hero service picker, header clearance).
    event.stopPropagation();
    setMenuOpen(false);
    if (need) setNeed(need);
    scrollToHash(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
