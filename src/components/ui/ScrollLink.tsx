"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { scrollToHash } from "@/lib/scroll";
import { useSite } from "@/providers/SiteProvider";
import type { Hash } from "@/types/content";

interface ScrollLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: Hash;
  /** Pre-selects a service in the booking form. */
  need?: string;
}

/**
 * Link to a home-page section. On the home page it scrolls smoothly; on any
 * other page it navigates home and lands on the section.
 */
export function ScrollLink({ href, need, onClick, children, ...rest }: ScrollLinkProps) {
  const { setNeed, setMenuOpen } = useSite();
  const home = usePathname() === "/";

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    setMenuOpen(false);
    if (need) setNeed(need);
    if (!home) return;
    event.preventDefault();
    // Lenis also handles hash links (anchors: true); stop it from re-targeting
    // without our offsets (hero service picker, header clearance).
    event.stopPropagation();
    scrollToHash(href);
  };

  if (!home) {
    return (
      <Link href={`/${href}`} scroll={false} onClick={handleClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
