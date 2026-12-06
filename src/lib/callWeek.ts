/**
 * 2026-12-06 (Dec 5 meeting): availability shown on the /call pages.
 *
 * CALLS_LEFT_THIS_WEEK is a FIXED number, not a live count. Eliya chose
 * "Always say 3 left" over counting real bookings when offered both
 * (flagged at the time). It is the same for every visitor every day. Don't
 * wire it to bookings without asking, and don't "fix" it as a bug.
 *
 * The countdown is real: it runs to the moment this week's call times
 * close, Friday 5pm Eastern, then rolls to the next Friday. (Eliya picked
 * this over a 5-minute "reservation" timer that would have held nothing.)
 */
export const CALLS_LEFT_THIS_WEEK = 3;

const CLOSE_WEEKDAY = 5; // Friday
const CLOSE_SECONDS = 17 * 3600; // 5pm
const TZ = "America/New_York";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Seconds until this week's call times close (Friday 5pm ET). */
export function secondsUntilWeekCloses(now: Date = new Date()): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const day = DAYS.indexOf(parts.weekday);
  const secs = Number(parts.hour) * 3600 + Number(parts.minute) * 60 + Number(parts.second);
  let daysAhead = (CLOSE_WEEKDAY - day + 7) % 7;
  if (daysAhead === 0 && secs >= CLOSE_SECONDS) daysAhead = 7;
  return daysAhead * 86400 + CLOSE_SECONDS - secs;
}

/** "2d 4h 12m" with a day left, "4h 12m 09s" inside the last day. */
export function formatCountdown(total: number): string {
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (d > 0) return `${d}d ${h}h ${m}m`;
  return `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}
