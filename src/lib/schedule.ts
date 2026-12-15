import type { Aarti, Season, TempleConfig } from "@/content/types";

export const TEMPLE_TZ = "Asia/Kolkata";

export type TempleClock = { minutes: number; month: number; isoDate: string };

/** Current wall-clock time at the temple, whatever the visitor's timezone. */
export function templeClock(now: Date = new Date()): TempleClock {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TEMPLE_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  return {
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    month: Number(get("month")),
    isoDate: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export function seasonFor(schedule: TempleConfig["schedule"], month: number): Season {
  return schedule.seasons.find((s) => s.months.includes(month)) ?? schedule.seasons[0];
}

export type DarshanState = {
  open: boolean;
  /** "HH:MM" the current session closes, or the next one opens. */
  changeAt: string | null;
  changeTomorrow: boolean;
  nextAarti: (Aarti & { tomorrow: boolean }) | null;
};

export function darshanState(schedule: TempleConfig["schedule"], clock: TempleClock): DarshanState {
  const season = seasonFor(schedule, clock.month);
  const now = clock.minutes;
  const sessions = [...season.sessions].sort((a, b) => toMinutes(a.open) - toMinutes(b.open));
  const current = sessions.find((s) => now >= toMinutes(s.open) && now < toMinutes(s.close));
  const upcoming = sessions.find((s) => toMinutes(s.open) > now);
  const aartis = [...season.aartis].sort((a, b) => toMinutes(a.time) - toMinutes(b.time));
  const nextToday = aartis.find((a) => toMinutes(a.time) >= now);

  return {
    open: Boolean(current),
    changeAt: current ? current.close : upcoming ? upcoming.open : sessions[0]?.open ?? null,
    changeTomorrow: !current && !upcoming,
    nextAarti: nextToday ? { ...nextToday, tomorrow: false } : aartis[0] ? { ...aartis[0], tomorrow: true } : null,
  };
}
