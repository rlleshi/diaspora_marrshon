import { isMeasured, participation, type MeasuredDay, type ParticipationDay } from "@/data/participation";

type Locale = "sq" | "en";

/** A comparison only counts when the day beats at least this many earlier days with a figure. */
const MIN_BEATEN = 6;

/** The address of one day's page: /pulsi/2026-12-08 or /en/pulsi/2026-12-08. */
export const dayPath = (date: string, locale: Locale) => `${locale === "en" ? "/en" : ""}/pulsi/${date}`;

export const dayByDate = (date: string) => participation.find((d) => d.date === date);

/** 0 = Sunday, computed in UTC so the server's time zone can't shift the date. */
export const weekday = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();

export type Standing = {
  rank: number;
  total: number;
  /** "since": the biggest day since `since`; "record": the biggest of all; "record-then": the biggest up to that day. */
  compare: { kind: "since"; since: ParticipationDay } | { kind: "record" } | { kind: "record-then" } | null;
};

/** Where a measured day stands: its rank by peak, and the last earlier day that was bigger. */
export function standing(day: MeasuredDay): Standing {
  const measured = participation.filter(isMeasured);
  const rank = 1 + measured.filter((d) => d.peak > day.peak).length;
  const earlier = measured.filter((d) => d.day < day.day);
  const bigger = earlier.filter((d) => d.peak > day.peak).at(-1);
  const beaten = bigger ? earlier.filter((d) => d.day > bigger.day).length : earlier.length;
  let compare: Standing["compare"] = null;
  if (rank === 1) compare = { kind: "record" };
  else if (beaten >= MIN_BEATEN) compare = bigger ? { kind: "since", since: bigger } : { kind: "record-then" };
  return { rank, total: measured.length, compare };
}
