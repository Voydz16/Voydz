/**
 * Booking calendar helpers. Call slots run 2 pm to 8 pm Pakistan time
 * (UTC+5, no daylight saving). Days are represented as UTC-midnight
 * timestamps of the Pakistan calendar date.
 */

export const DAY_MS = 864e5;
const PK_OFFSET_MS = 5 * 60 * 6e4;
const PK_OFFSET_MINUTES = -300;
/** How many months ahead a visitor may browse. */
export const MAX_MONTHS_AHEAD = 3;

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const SLOTS = Array.from({ length: 12 }, (_, i) => `${14 + (i >> 1)}:${i % 2 ? "30" : "00"}`);

export interface Clock {
  /** Pakistan wall-clock time expressed as a UTC date. */
  pk: Date;
  /** Today in Pakistan, as a UTC-midnight timestamp. */
  today: number;
  /** Whether the visitor's time zone differs from Pakistan's. */
  far: boolean;
}

export function readClock(now = new Date()): Clock {
  const pk = new Date(now.getTime() + PK_OFFSET_MS);
  return {
    pk,
    today: Date.UTC(pk.getUTCFullYear(), pk.getUTCMonth(), pk.getUTCDate()),
    far: now.getTimezoneOffset() !== PK_OFFSET_MINUTES,
  };
}

export function formatDay(t: number, options: Intl.DateTimeFormatOptions): string {
  return new Date(t).toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
}

/** "14:30" → "2:30 pm" */
export function to12h(slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  return `${((h - 1) % 12) + 1}:${String(m).padStart(2, "0")} ${h > 11 ? "pm" : "am"}`;
}

/** The visitor's local label for a Pakistan slot on a given day. */
export function localSlotLabel(day: number, slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  return new Date(day + ((h - 5) * 60 + m) * 6e4).toLocaleString("en-GB", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function isSunday(t: number): boolean {
  return new Date(t).getUTCDay() === 0;
}

/** Tomorrow, or Monday when tomorrow is a Sunday. */
export function firstBookableDay({ today }: Clock): number {
  const day = today + DAY_MS;
  return isSunday(day) ? day + DAY_MS : day;
}

export function monthOffset({ pk }: Clock, day: number): number {
  return (new Date(day).getUTCMonth() - pk.getUTCMonth() + 12) % 12;
}

export interface CalendarDay {
  t: number;
  date: number;
  label: string;
  disabled: boolean;
}

export interface CalendarMonth {
  title: string;
  leadingBlanks: number;
  days: CalendarDay[];
}

export function buildMonth(clock: Clock, offset: number): CalendarMonth {
  const first = Date.UTC(clock.pk.getUTCFullYear(), clock.pk.getUTCMonth() + offset, 1);
  const base = new Date(first);
  const length = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, 0)).getUTCDate();
  return {
    title: formatDay(first, { month: "long", year: "numeric" }),
    leadingBlanks: (base.getUTCDay() + 6) % 7,
    days: Array.from({ length }, (_, i) => {
      const t = first + i * DAY_MS;
      return {
        t,
        date: i + 1,
        label: formatDay(t, { weekday: "long", day: "numeric", month: "long" }),
        disabled: t <= clock.today || isSunday(t),
      };
    }),
  };
}

export function summarize(clock: Clock, day: number, slot: string, need: string): string {
  const date = formatDay(day, { weekday: "long", day: "numeric", month: "long" });
  if (!slot) return `${date}. Now pick a time.`;
  const local = clock.far ? ` in Pakistan, ${localSlotLabel(day, slot)} for you` : "";
  return `${date} at ${to12h(slot)}${local}. ${need}.`;
}

export interface BookingRequest {
  day: number;
  slot: string;
  name: string;
  email: string;
  need: string;
  message: string;
}

export function composeRequest(r: BookingRequest): string {
  const date = formatDay(r.day, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return `Call request for VOYDZ\n${date}, ${to12h(r.slot)} Pakistan time\nName: ${r.name}\nEmail: ${r.email}\nNeeds: ${r.need}\n\n${r.message}`;
}
