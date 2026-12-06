"use client";

import { useEffect, useState } from "react";
import { CALLS_LEFT_THIS_WEEK, formatCountdown, secondsUntilWeekCloses } from "@/lib/callWeek";

/**
 * 2026-12-06 (Dec 5 meeting: "only three left", in yellow, plus a timer).
 * Yellow-highlighted "Only 3 calls left this week" and a live countdown to
 * Friday 5pm ET, when this week's times close. The 3 is fixed by Eliya's
 * choice, the countdown is real; see src/lib/callWeek.ts. Same as the
 * levronlabs.com /call pages, restyled for the dark page.
 */
export function CallAvailability({ className = "" }: { className?: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(secondsUntilWeekCloses());
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <p className={`flex flex-wrap items-baseline gap-x-3 gap-y-1.5 ${className}`}>
      <span className="rounded-[3px] bg-[#fde047] px-1.5 py-0.5 text-base font-bold text-[#15181b]">
        Only {CALLS_LEFT_THIS_WEEK} calls left this week
      </span>
      <span className="text-sm font-semibold tabular-nums text-white/65 sm:text-base">
        {left === null ? " " : `This week’s times close in ${formatCountdown(left)}`}
      </span>
    </p>
  );
}
