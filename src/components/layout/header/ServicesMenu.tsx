"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, LogoMark } from "@/components/ui/icons";
import { servicePages } from "@/content/service-pages";

interface ServicesMenuProps {
  id: string;
  open: boolean;
  onPick: () => void;
}

const number = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Services dropdown: a numbered list on the left and, on the right, the image
 * and summary of whichever service is under the pointer or focus.
 */
export function ServicesMenu({ id, open, onPick }: ServicesMenuProps) {
  const [current, setCurrent] = useState(0);
  const service = servicePages[current];

  return (
    <div className={open ? "sm open" : "sm"} id={id} role="region" aria-label="Services" inert={!open}>
      <div className="sm-side">
        <ul className="sm-list">
          {servicePages.map((item, i) => (
            <li key={item.slug}>
              <Link
                href={`/services/${item.slug}`}
                className={i === current ? "on" : undefined}
                onMouseEnter={() => setCurrent(i)}
                onFocus={() => setCurrent(i)}
                onClick={onPick}
              >
                <span className="sm-n">{number(i)}</span>
                <span className="sm-t">
                  <b>{item.title}</b>
                  <small>{item.tags.slice(0, 3).join(" · ")}</small>
                </span>
                <span className="sm-go" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="sm-all" href="/services" onClick={onPick}>
          View all services <ArrowRightIcon />
        </Link>
      </div>

      <div className="sm-card" aria-live="polite">
        {servicePages.map((item, i) => (
          <Image key={item.slug} src={item.image} alt="" sizes="360px" className={i === current ? "on" : undefined} />
        ))}
        <span className="sm-mark" aria-hidden="true">
          <LogoMark />
        </span>
        <div className="sm-cap">
          <span>{number(current)} / Service</span>
          <p>{service.summary}</p>
        </div>
      </div>
    </div>
  );
}
