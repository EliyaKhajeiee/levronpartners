/**
 * 2026-12-06 (Dec 5 meeting): availability shown on the /call pages.
 *
 * CALLS_LEFT_THIS_WEEK is a FIXED number, not a live count. Eliya chose
 * "Always say 3 left" over counting real bookings when offered both
 * (flagged at the time). It is the same for every visitor every day. Don't
 * wire it to bookings without asking, and don't "fix" it as a bug.
 *
 * The Friday 5pm countdown that used to sit next to it was removed on
 * 2026-12-07 for the 5-minute spot hold (src/components/call/SpotHold.tsx).
 */
export const CALLS_LEFT_THIS_WEEK = 3;
