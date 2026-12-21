"use client";

import { startTransition, useEffect, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { DEFAULT_NEED, services } from "@/content/services";
import {
  buildMonth,
  composeRequest,
  firstBookableDay,
  formatDay,
  MAX_MONTHS_AHEAD,
  monthOffset,
  readClock,
  SLOTS,
  summarize,
  to12h,
  WEEKDAYS,
  type Clock,
} from "@/lib/booking";
import { gsap } from "@/lib/gsap";
import { isCalm } from "@/lib/motion";
import { useSite } from "@/providers/SiteProvider";

const needOptions = [DEFAULT_NEED, ...services.map((s) => s.name)];

/**
 * Call request form. The calendar depends on the visitor's clock, so it is
 * filled in after mount to keep server and client renders identical.
 */
export function BookingForm() {
  const { need, setNeed } = useSite();
  const [clock, setClock] = useState<Clock | null>(null);
  const [day, setDay] = useState(0);
  const [monthIndex, setMonthIndex] = useState(0);
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  /** Feedback after submitting; replaced by the summary on the next change. */
  const [notice, setNotice] = useState<string | null>(null);
  const [dayAnimation, setDayAnimation] = useState(0);
  const [monthAnimation, setMonthAnimation] = useState(0);

  // A service chosen from a link elsewhere on the page refreshes the summary.
  const [lastNeed, setLastNeed] = useState(need);
  if (need !== lastNeed) {
    setLastNeed(need);
    setNotice(null);
  }

  useEffect(() => {
    const c = readClock();
    const first = firstBookableDay(c);
    startTransition(() => {
      setClock(c);
      setDay(first);
      setMonthIndex(monthOffset(c, first));
    });
  }, []);

  useEffect(() => {
    if (!dayAnimation || isCalm()) return;
    gsap.from("#tl button", { x: 24, opacity: 0, stagger: 0.025, duration: 0.35, ease: "power3.out", clearProps: "all" });
  }, [dayAnimation]);

  useEffect(() => {
    if (!monthAnimation || isCalm()) return;
    gsap.from("#cal button", { scale: 0.5, opacity: 0, stagger: 0.008, duration: 0.3, clearProps: "all" });
  }, [monthAnimation]);

  const month = clock ? buildMonth(clock, monthIndex) : null;

  const selectDay = (t: number) => {
    setDay(t);
    setNotice(null);
    setDayAnimation((n) => n + 1);
  };

  const selectSlot = (s: string) => {
    setSlot(s);
    setNotice(null);
  };

  const moveMonth = (delta: number) => {
    setMonthIndex((m) => m + delta);
    setMonthAnimation((n) => n + 1);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!slot) {
      setNotice("Pick a time first, then copy your request.");
      return;
    }
    try {
      await navigator.clipboard.writeText(composeRequest({ day, slot, name, email, need, message }));
      setNotice("Copied. Paste it into a message to us.");
    } catch {
      setNotice("Copying is blocked in this browser. Please copy the details by hand.");
    }
  };

  const summary = notice ?? (clock ? summarize(clock, day, slot, need) : "");

  return (
    <form id="bk" className="bz" onSubmit={onSubmit}>
      <div>
        <h3>30 minute call</h3>
        <label htmlFor="nm">Your name</label>
        <input id="nm" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="em">Email</label>
        <input id="em" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="nd">What do you need?</label>
        <select id="nd" value={need} onChange={(e) => setNeed(e.target.value)}>
          {needOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <label htmlFor="ms">About the project</label>
        <textarea id="ms" data-lenis-prevent value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      <div id="cd">
        <div className="mh">
          <span id="mt" aria-live="polite">
            {month?.title}
          </span>
          <div className="ab">
            <button
              type="button"
              className="rd"
              id="cp"
              aria-label="Previous month"
              disabled={!clock || monthIndex === 0}
              onClick={() => moveMonth(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="rd"
              id="cn"
              aria-label="Next month"
              disabled={!clock || monthIndex === MAX_MONTHS_AHEAD}
              onClick={() => moveMonth(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div id="cal">
          {WEEKDAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
          {month &&
            Array.from({ length: month.leadingBlanks }, (_, i) => <i key={`blank-${i}`} />)}
          {month?.days.map((d) => (
            <button
              key={d.t}
              type="button"
              aria-label={d.label}
              aria-pressed={d.t === day}
              disabled={d.disabled}
              onClick={() => selectDay(d.t)}
            >
              {d.date}
            </button>
          ))}
        </div>
      </div>

      <div id="ct">
        <div className="mh">
          <span id="dt">{clock && formatDay(day, { weekday: "short", day: "numeric", month: "short" })}</span>
        </div>
        <div id="tl" data-lenis-prevent>
          {clock &&
            SLOTS.map((s) => (
              <button key={s} type="button" aria-pressed={s === slot} onClick={() => selectSlot(s)}>
                {to12h(s)}
              </button>
            ))}
        </div>
      </div>

      <div id="bf">
        <p id="sum" role="status">
          {summary}
        </p>
        <button className="pill">Copy my request</button>
      </div>
    </form>
  );
}
