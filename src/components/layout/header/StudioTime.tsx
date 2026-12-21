"use client";

import { startTransition, useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** Current time at the studio in Faisalabad (filled in after mount). */
export function StudioTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => startTransition(() => setTime(format.format(new Date())));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="nb-clock" aria-label={time ? `Studio time in Faisalabad: ${time}` : "Studio time in Faisalabad"}>
      <span aria-hidden="true">FSD</span>
      <time aria-hidden="true">{time ?? "--:--"}</time>
    </span>
  );
}
