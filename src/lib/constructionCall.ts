/**
 * Copy for /call/construction, the construction owners funnel (Meta ad ->
 * this page -> VSL -> book the free call). Source: Aristotle's "Funnel 4
 * construction Site copy" brief, 2026-12-04.
 *
 * His copy rules, kept here so nobody "improves" them by accident:
 * - Never call us software or a platform. We build custom systems on
 *   their data.
 * - The builder result is "3.5 weeks to under 90 minutes". Don't round it
 *   or swap in another timing figure. (Aristotle's brief said "under an
 *   hour"; Eliya confirmed 2026-12-04 that under 90 minutes is the true
 *   figure, which is also what VSL 1 and the levronlabs.com call pages
 *   say. /estimationdemo still says "2-hour handoff".)
 * - Don't name the client. "A custom home builder" only.
 * - No em dashes in any copy.
 * - Don't promise free fixes. The call finds the opportunity; it doesn't
 *   solve it.
 */

export const CALL_NAME = "Business Automation Opportunity Call";

/**
 * Headline A/B variants from the brief. The page picks one with ?h=1..4
 * (default 1), so each ad set can point at its own headline.
 */
export const HEADLINES = [
  { lead: "Your bids shouldn’t take weeks.", kicker: "Neither should your back office." },
  { lead: "One builder went from 3.5 weeks to bid", kicker: "to under 90 minutes." },
  { lead: "You started a construction company,", kicker: "not a paperwork company." },
  { lead: "Take on more jobs", kicker: "without hiring another estimator." },
] as const;

export const SUBHEAD =
  "We build custom AI systems on your company’s own data, starting where the payoff is biggest, so you can take on more work without hiring more people.";

/** 2026-12-06: the "5 spots a week" line moved to CallAvailability (fixed "3 left" + Friday countdown). */
export const UNDER_CTA = "30 minutes. Both founders on the call.";

export const PAINS = [
  "Drawings sitting for weeks before a bid goes out",
  "You’re counting materials and pricing jobs at night because nobody else can",
  "Pricing lives in old spreadsheets and your head",
  "Invoices, change orders and follow-ups slipping through the cracks",
  "Hiring an estimator or PM costs more than you can justify right now",
  "You’ve tried software. It didn’t fit how you actually run jobs.",
] as const;

export const PROOF_CASE =
  "A custom home builder used to spend 3.5 weeks pricing a job, from the drawings to a finished bid. Now it takes under 90 minutes, hands-off. That frees up room for at least one more project a year.";

export const STATS = [
  { value: "100+", label: "engagements" },
  { value: "30,000+", label: "hours saved for clients" },
] as const;

export const STEPS = [
  { title: "Free call", body: "Bring your 3 most-dreaded, time-eating tasks." },
  { title: "We find the #1 thing", body: "The one thing to automate first, and what it’s worth to you." },
  { title: "We build it on your data", body: "In fixed-price phases. Each phase works on its own." },
] as const;

export const OFFER_POINTS = [
  "30 minutes, with both founders",
  "Bring your 3 biggest time-eaters",
  "Leave knowing your #1 automatable problem and its estimated return",
  "Normally $150. $0 for now.",
] as const;

export const FAQ = [
  { q: "Is this software I have to learn?", a: "No. We build around how you already work." },
  {
    q: "What about my data?",
    a: "NDA first, private US-based infrastructure, and your data is never used to train AI. It stays your IP.",
  },
  { q: "What does a build cost?", a: "Fixed-price phases, never hourly. We scope it after the call." },
  { q: "Do I need to be \"techy\"?", a: "No. Most of our clients aren’t." },
  { q: "What if it doesn’t work?", a: "Every phase is guaranteed against the agreed spec." },
  // 2026-12-06 (Dec 5 meeting: expand objection handling). Only restates
  // what is already true of the call and the build; no new promises.
  {
    q: "I don’t have time for another project.",
    a: "The call is 30 minutes, and the only prep is your 3 biggest time-eaters. If you go ahead, we do the building. Your part is showing us how the work runs today.",
  },
  {
    q: "We already use ChatGPT or Claude.",
    a: "Good, most of the owners we talk to do. The gap is usually that it isn’t connected to your jobs, pricing and paperwork, so someone still copies, pastes and checks everything. The call finds where that costs you the most.",
  },
  {
    q: "Is this a sales call?",
    a: "Partly, and we’ll be upfront about it. If we find something worth building, we’ll tell you how we’d do it. Either way you leave knowing your #1 problem and what it’s worth.",
  },
] as const;

/** Trade dropdown from the brief; feeds the lead so we can see which segment converts. */
export const TRADES = ["General contractor", "Civil / excavation", "Custom builder / design-build", "Other"] as const;

/** Days ahead a call can be booked (weekends included since 2026-12-06). */
export const MAX_DAYS_OUT = 7;

/**
 * The construction VSL isn't recorded yet. Drop the file at
 * public/call/construction.mp4 (+ construction-poster.jpg) and set this to
 * "/call/construction"; the page swaps the holding frame for the player.
 */
export const VSL: string | null = null;

/**
 * Phone is required on the booking form (Eliya, 2026-12-05). A light
 * sanity check, the same on the page and in /api/call: 10 to 15 digits,
 * not one digit repeated (0000000000) and not a straight run
 * (1234567890). It can't prove a number is real; only a text code can.
 */
export function looksLikePhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return false;
  const local = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (new Set(local).size <= 2) return false;
  if ("01234567890".includes(local) || "09876543210".includes(local)) return false;
  return true;
}
