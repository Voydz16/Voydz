"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { SplitTitle } from "@/components/ui/SplitText";
import { graveyardItems } from "@/content/graveyard";
import "./graveyard.css";

/**
 * /graveyard: ideas we built and shelved, shown as stones in a yard. Tap one
 * to read why it died; "Revive this idea" sends the visitor to the booking
 * form with the idea's name already on the request.
 */
export function GraveyardPage() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const item = active !== null ? graveyardItems[active] : null;

  const open = (i: number) => {
    setActive(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <main className="gy">
      <section className="gy-hero">
        <div className="in">
          <p className="gy-eyebrow">VOYDZ Graveyard</p>
          <SplitTitle text="Good ideas that didn’t make it." className="gy-h1" />
          <p className="gy-intro">Tap a stone to see why. Like one anyway? Tell us, we’ll dig it back up.</p>
        </div>
      </section>

      <section className="gy-yard-wrap">
        <div className="in">
          <div className="gy-yard">
            {graveyardItems.map((it, i) => (
              <button
                key={it.name}
                type="button"
                className="gy-stone"
                style={{ "--rot": `${((i % 3) - 1) * 2.4}deg` } as CSSProperties}
                onClick={() => open(i)}
              >
                <em>R.I.P.</em>
                <strong>{it.name}</strong>
                <span>
                  {it.type} · {it.year}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <dialog className="gy-dialog" ref={dialogRef} aria-labelledby="gy-t" onClose={() => setActive(null)}>
        {item && (
          <>
            <p className="gy-eyebrow">Cause of death</p>
            <h2 id="gy-t">{item.name}</h2>
            <p>{item.cause}</p>
            <div className="ab">
              <ScrollLink className="pill l" href="#book" need={`Revive: ${item.name}`} onClick={close}>
                Revive this idea <ArrowIcon />
              </ScrollLink>
              <button type="button" className="pill" onClick={close}>
                Let it rest
              </button>
            </div>
          </>
        )}
      </dialog>
    </main>
  );
}
