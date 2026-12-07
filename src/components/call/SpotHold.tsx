"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Copied from levronlabs.com's /call pages, restyled for the dark page.
 * 2026-12-07 (Eliya: "a 5 minute timer the second they click the name box,
 * like Spot held for 5 minutes"). ⚠️ Knowing override, same category as the
 * workshop 3-minute "seat held" timer: nothing is actually reserved. When
 * offered earlier (Dec 6) he first chose a real Friday countdown, then
 * asked for this instead because it "doesn't provide the urgency I want".
 *
 * Starts on the first focus of the name field (or first answer on step 1),
 * once per browser session (sessionStorage), and parks at 0:00 when it runs
 * out instead of restarting, like the workshop timer. Don't extend this to
 * other pages without asking.
 */
const KEY = "levron-construction-hold-ends";
const HOLD_MS = 5 * 60 * 1000;

export function useSpotHold() {
  const [endsAt, setEndsAt] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = Number(sessionStorage.getItem(KEY));
      if (saved > 0) setEndsAt(saved);
    } catch {
      /* storage blocked: the hold just starts fresh on focus */
    }
  }, []);

  const start = useCallback(() => {
    setEndsAt((current) => {
      if (current) return current;
      const next = Date.now() + HOLD_MS;
      try {
        sessionStorage.setItem(KEY, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { endsAt, start };
}

function fmt(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function SpotHold({ endsAt }: { endsAt: number | null }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!endsAt) return;
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [endsAt]);

  const left = endsAt ? endsAt - now : HOLD_MS;
  const expired = endsAt !== null && left <= 0;

  return (
    <p className="mb-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1" role="timer" aria-live="off">
      <span className="rounded-[3px] bg-[#fde047] px-1.5 py-0.5 text-lg font-extrabold text-[#15181b]">
        {expired ? "Hold expired" : (
          <>
            Spot held for <span className="tabular-nums">{fmt(left)}</span>
          </>
        )}
      </span>
      <span className="text-sm font-medium text-white/65">
        {expired
          ? "Finish now while spots are left."
          : endsAt
            ? "Finish booking to keep it."
            : "Starts when you enter your name."}
      </span>
    </p>
  );
}
