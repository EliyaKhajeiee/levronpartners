import { CALLS_LEFT_THIS_WEEK } from "@/lib/callWeek";

/**
 * Yellow "Only 3 calls left this week" (fixed number, Eliya's call; see
 * src/lib/callWeek.ts). 2026-12-07: the Friday 5pm countdown next to it is
 * gone (Eliya: "that doesn't provide the urgency I want"); the 5-minute spot
 * hold in the booking form (SpotHold) replaced it. Same as levronlabs.com.
 */
export function CallAvailability({ className = "" }: { className?: string }) {
  return (
    <p className={`flex flex-wrap items-baseline gap-x-3 gap-y-1.5 ${className}`}>
      <span className="rounded-[3px] bg-[#fde047] px-1.5 py-0.5 text-base font-bold text-[#15181b]">
        Only {CALLS_LEFT_THIS_WEEK} calls left this week
      </span>
    </p>
  );
}
