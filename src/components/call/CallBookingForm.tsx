"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getAvailableDates, generateSlotsForDate, type TimeSlot } from "@/lib/assessment/slots";
import { MAX_DAYS_OUT, TRADES } from "@/lib/constructionCall";
import { readUtm, trackMeta } from "@/lib/metaPixel";
import { looksLikePhone } from "@/lib/constructionCall";
import { SpotHold, useSpotHold } from "@/components/call/SpotHold";

/** 2026-12-07 (Eliya): the phone box formats as you type, (555) 555-5555, max 10 digits. */
function formatUsPhone(raw: string): string {
  // US numbers never start with 1 or 0, so a leading 1 is the country code
  // ("+1 949...", "1-949...") and is dropped, even mid-typing.
  let d = raw.replace(/\D/g, "").replace(/^[10]+/, "");
  d = d.slice(0, 10);
  if (d.length === 0) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/**
 * 2026-12-04: booking for /call/construction. 2026-12-06 (Eliya and
 * Aristotle's Dec 5 meeting: "move email and phone later"), four short
 * steps instead of one long one:
 *   1. name, company, trade
 *   2. the task they hate most
 *   3. email + phone (phone required since 2026-12-05); finishing this
 *      saves a "started" lead so a drop-off at the time pick isn't lost
 *   4. a weekday and an on-the-hour time, at most MAX_DAYS_OUT days out. Posts to /api/call, which emails the founders and
 * the visitor. Request-then-confirm: no calendar is booked automatically.
 */
type Phase = "about" | "task" | "contact" | "pick" | "done";

/**
 * 2026-12-06 (Eliya): weekdays only (weekends were opened, then "no
 * weekends" the same day); Wednesdays from 2pm Eastern
 * are not (2pm ET also covers 2pm Pacific). Same rule as the levronlabs.com
 * /call pages. (Those also hide busy times from the founders' Google
 * Calendars; this repo has no calendar connection yet.)
 */
const ET_PARTS = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", hourCycle: "h23" });
/**
 * One-off blocks, Eastern time (2026-12-07, Eliya: "Monday of next week,
 * block out 12:30 and onward"). A slot is hidden if any part of it falls
 * after `from` on that date. Remove entries once the date has passed.
 */
const DATE_BLOCKS: { date: string; from: string }[] = [{ date: "2026-12-14", from: "12:30" }];
const ET_DAY = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" });
const ET_HM = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "numeric", hourCycle: "h23" });
function blockedByDate(start: Date): boolean {
  const day = ET_DAY.format(start);
  const block = DATE_BLOCKS.find((b) => b.date === day);
  if (!block) return false;
  const [h, m] = ET_HM.format(start).split(":").map(Number);
  const [bh, bm] = block.from.split(":").map(Number);
  // slot runs 30 minutes; hide it if it ends after the block starts
  return h * 60 + m + 30 > bh * 60 + bm;
}

function blockedByRule(iso: string): boolean {
  const parts = Object.fromEntries(ET_PARTS.formatToParts(new Date(iso)).map((p) => [p.type, p.value]));
  return parts.weekday === "Wed" && Number(parts.hour) >= 14;
}

const STEP: Record<Exclude<Phase, "done">, { n: number; label: string; back?: Phase }> = {
  about: { n: 1, label: "About you" },
  task: { n: 2, label: "Your biggest time-eater", back: "about" },
  contact: { n: 3, label: "Where to send the invite", back: "task" },
  pick: { n: 4, label: "Pick a time", back: "contact" },
};

const field =
  "w-full rounded-xl border border-white/15 bg-[#1c2024] px-4 py-3.5 text-base text-white placeholder:text-white/40 outline-none transition focus:border-[var(--cta)] focus:ring-2 focus:ring-[var(--cta)]/30";
const label = "mb-2 block text-sm font-semibold text-white/85";

export function CallBookingForm({ headline }: { headline: string }) {
  const [phase, setPhase] = useState<Phase>("about");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const { endsAt: holdEndsAt, start: startHold } = useSpotHold();
  // Which contact field an error is about, so it shows under that field.
  const [errField, setErrField] = useState<"email" | "phone" | null>(null);
  const [company, setCompany] = useState("");
  const [trade, setTrade] = useState("");
  const [hatedTask, setHatedTask] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  // Only sent with the form, never rendered, so reading it in the
  // initializer can't cause a hydration mismatch.
  const [utm] = useState(() => readUtm());
  // One clock for this visit; slots and day limits are only rendered at
  // step 2, after the visitor has interacted.
  const [now] = useState(() => Date.now());
  const savedFor = useRef<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const days = useMemo(() => {
    const limit = now + MAX_DAYS_OUT * 86_400_000;
    return getAvailableDates().filter((d) => d.getTime() <= limit);
  }, [now]);
  const [dayIdx, setDayIdx] = useState(0);
  const slots = useMemo<TimeSlot[]>(
    () => (days[dayIdx] ? generateSlotsForDate(days[dayIdx]).filter((s) => new Date(s.iso).getUTCMinutes() === 0 && !blockedByRule(s.iso) && !blockedByDate(new Date(s.iso))) : []),
    [days, dayIdx],
  );
  const [slot, setSlot] = useState<TimeSlot | null>(null);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [phase]);

  const payload = () => ({
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    company: company.trim(),
    trade,
    hatedTask: hatedTask.trim(),
    utm,
    headline,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });

  const fromAbout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!company.trim()) return setError("Please enter your company name.");
    if (!trade) return setError("Pick your trade.");
    setError(null);
    setPhase("task");
  };

  const fromTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hatedTask.trim()) return setError("Tell us the task you hate most. That's where the call starts.");
    setError(null);
    setPhase("contact");
  };

  const fromContact = (e: React.FormEvent) => {
    e.preventDefault();
    const fail = (f: "email" | "phone", msg: string) => {
      setErrField(f);
      setError(msg);
    };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return fail("email", "That email doesn't look right.");
    const digits = phone.replace(/\D/g, "");
    if (!digits) return fail("phone", "Please enter your phone number.");
    if (digits.length !== 10) return fail("phone", "Enter a 10-digit phone number.");
    if (!looksLikePhone(phone)) return fail("phone", "That phone number doesn't look real.");
    setError(null);
    setErrField(null);
    if (savedFor.current !== email.trim().toLowerCase()) {
      savedFor.current = email.trim().toLowerCase();
      fetch("/api/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ ...payload(), stage: "started" }),
      }).catch(() => {});
    }
    setPhase("pick");
  };

  const book = async () => {
    if (!slot) return setError("Pick a time.");
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload(), stage: "booked", slotIso: slot.iso }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Could not book that time. Please try again.");
        return;
      }
      trackMeta("Schedule", { content_category: "business-automation-opportunity-call", content_ids: ["construction"], trade, headline });
      setPhase("done");
    } catch {
      setError("Could not book that time. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const dayLabel = (d: Date, long = false) =>
    d.toLocaleDateString("en-US", long ? { weekday: "long", month: "long", day: "numeric" } : { weekday: "short", month: "short", day: "numeric" });

  if (phase === "done" && slot) {
    return (
      <div ref={topRef} className="scroll-mt-6 text-center" role="status">
        <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--cta)]" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#15181b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
        </span>
        <h3 className="text-2xl font-bold text-white">You&rsquo;re down for {dayLabel(new Date(slot.iso), true)} at {slot.label}.</h3>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/75">
          We&rsquo;ll confirm by email and send the calendar invite. Before the call, write down your 3 most-dreaded, time-eating tasks.
        </p>
      </div>
    );
  }

  const step = STEP[phase === "done" ? "pick" : phase];

  return (
    <div ref={topRef} className="scroll-mt-6">
      {phase !== "done" && <SpotHold endsAt={holdEndsAt} />}
      <div className="mb-6 flex items-center justify-between gap-4">
        {/* 2026-12-06 (Eliya): no "Step 2 of 4" and no segmented bar. */}
        <p className="text-lg font-bold text-white">{step.label}</p>
        {step.back && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setPhase(step.back!);
            }}
            className="min-h-11 text-sm font-semibold text-white/70 underline underline-offset-4 hover:text-white"
          >
            Back
          </button>
        )}
      </div>

      {phase === "about" && (
        <form onSubmit={fromAbout} noValidate className="grid min-w-0 grid-cols-1 gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cb-name" className={label}>Your name</label>
              <input
                id="cb-name"
                className={field}
                value={name}
                onFocus={startHold}
                onChange={(e) => {
                  setName(e.target.value);
                  startHold();
                  setError(null);
                }}
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="cb-company" className={label}>Company</label>
              <input id="cb-company" className={field} value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
            </div>
          </div>

          <fieldset>
            <legend className={label}>Your trade</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {TRADES.map((t) => {
                const on = trade === t;
                return (
                  <label
                    key={t}
                    className={`flex min-h-12 cursor-pointer items-center rounded-xl border px-4 text-base font-semibold transition focus-within:ring-2 focus-within:ring-[var(--cta)]/40 ${
                      on ? "border-[var(--cta)] bg-[var(--cta)]/10 text-white" : "border-white/15 bg-[#1c2024] text-white/80 hover:border-white/30"
                    }`}
                  >
                    <input type="radio" name="trade" value={t} checked={on} onChange={() => {
                        setTrade(t);
                        startHold();
                      }} className="sr-only" />
                    {t}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {error && <p className="text-base font-semibold text-[#ff8a7a]" role="alert">{error}</p>}

          <button type="submit" className="cta-btn w-full">
            Next
          </button>
        </form>
      )}

      {phase === "task" && (
        <form onSubmit={fromTask} noValidate className="grid min-w-0 grid-cols-1 gap-5">
          <div>
            <label htmlFor="cb-task" className={label}>What&rsquo;s the task you hate most?</label>
            <textarea
              id="cb-task"
              rows={4}
              className={field}
              value={hatedTask}
              onChange={(e) => setHatedTask(e.target.value)}
              placeholder="Pricing jobs at night, chasing change orders, re-typing invoices..."
            />
          </div>

          {error && <p className="text-base font-semibold text-[#ff8a7a]" role="alert">{error}</p>}

          <button type="submit" className="cta-btn w-full">
            Next
          </button>
        </form>
      )}

      {phase === "contact" && (
        <form onSubmit={fromContact} noValidate className="grid min-w-0 grid-cols-1 gap-5">
          <div>
            <label htmlFor="cb-email" className={label}>Email</label>
            <input
              id="cb-email"
              type="email"
              inputMode="email"
              className={field}
              style={errField === "email" ? { borderColor: "#ff8a7a" } : undefined}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
                setErrField(null);
              }}
              aria-invalid={errField === "email"}
              autoComplete="email"
            />
            {errField === "email" && <p className="mt-2 text-base font-semibold text-[#ff8a7a]" role="alert">{error}</p>}
          </div>
          <div>
            <label htmlFor="cb-phone" className={label}>
              Phone
            </label>
            <input
              id="cb-phone"
              type="tel"
              inputMode="tel"
              required
              aria-required="true"
              placeholder="(555) 555-5555"
              className={field}
              style={errField === "phone" ? { borderColor: "#ff8a7a" } : undefined}
              value={phone}
              onChange={(e) => {
                setPhone(formatUsPhone(e.target.value));
                setError(null);
                setErrField(null);
              }}
              aria-invalid={errField === "phone"}
              autoComplete="tel"
            />
            {errField === "phone" && <p className="mt-2 text-base font-semibold text-[#ff8a7a]" role="alert">{error}</p>}
          </div>

          {error && !errField && <p className="text-base font-semibold text-[#ff8a7a]" role="alert">{error}</p>}

          <button type="submit" className="cta-btn w-full">
            Next: pick a time
          </button>
        </form>
      )}

      {phase === "pick" && (
        <div className="grid min-w-0 grid-cols-1 gap-6">
          <div className="min-w-0">
            <p className={label}>Day</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {days.map((d, i) => (
                <button
                  key={d.toISOString()}
                  type="button"
                  onClick={() => {
                    setDayIdx(i);
                    setSlot(null);
                  }}
                  aria-pressed={i === dayIdx}
                  className={`min-h-12 shrink-0 rounded-xl border px-4 text-base font-semibold transition ${
                    i === dayIdx ? "border-[var(--cta)] bg-[var(--cta)] text-[#15181b]" : "border-white/15 bg-[#1c2024] text-white/85 hover:border-white/30"
                  }`}
                >
                  {dayLabel(d)}
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <p className={label}>Time</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {slots.map((s) => {
                const on = slot?.iso === s.iso;
                const past = new Date(s.iso).getTime() < now + 2 * 3_600_000;
                return (
                  <button
                    key={s.iso}
                    type="button"
                    disabled={past}
                    onClick={() => setSlot(s)}
                    aria-pressed={on}
                    className={`min-h-12 rounded-xl border text-base font-semibold transition disabled:cursor-not-allowed disabled:opacity-30 ${
                      on ? "border-[var(--cta)] bg-[var(--cta)] text-[#15181b]" : "border-white/15 bg-[#1c2024] text-white/85 hover:border-white/30"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-white/55">Times shown in your time zone.</p>
          </div>

          {error && <p className="text-base font-semibold text-[#ff8a7a]" role="alert">{error}</p>}

          <button type="button" onClick={book} disabled={!slot || submitting} className="cta-btn w-full disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/50">
            {submitting ? "Booking..." : slot ? `Book ${dayLabel(days[dayIdx])} · ${slot.label}` : "Pick a time"}
          </button>
        </div>
      )}
    </div>
  );
}
