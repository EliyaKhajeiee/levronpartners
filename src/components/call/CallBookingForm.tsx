"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getAvailableDates, generateSlotsForDate, type TimeSlot } from "@/lib/assessment/slots";
import { MAX_DAYS_OUT, TRADES } from "@/lib/constructionCall";
import { readUtm, trackMeta } from "@/lib/metaPixel";
import { looksLikePhone } from "@/lib/constructionCall";

/**
 * 2026-12-04: booking for /call/construction. Step 1 = the brief's fields
 * (name, company, trade, the task they hate most) plus email and an
 * phone (required since 2026-12-05); finishing it saves a "started" lead so a drop-off at the
 * time pick isn't lost. Step 2 = a weekday and an on-the-hour time, at most
 * MAX_DAYS_OUT days out. Posts to /api/call, which emails the founders and
 * the visitor. Request-then-confirm: no calendar is booked automatically.
 */
type Phase = "details" | "pick" | "done";

const field =
  "w-full rounded-xl border border-white/15 bg-[#1c2024] px-4 py-3.5 text-base text-white placeholder:text-white/40 outline-none transition focus:border-[var(--cta)] focus:ring-2 focus:ring-[var(--cta)]/30";
const label = "mb-2 block text-sm font-semibold text-white/85";

export function CallBookingForm({ headline }: { headline: string }) {
  const [phase, setPhase] = useState<Phase>("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
    () => (days[dayIdx] ? generateSlotsForDate(days[dayIdx]).filter((s) => new Date(s.iso).getUTCMinutes() === 0) : []),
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

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (!phone.trim()) return setError("Please enter your phone number.");
    if (!looksLikePhone(phone)) return setError("That phone number doesn't look right.");
    if (!company.trim()) return setError("Please enter your company name.");
    if (!trade) return setError("Pick your trade.");
    if (!hatedTask.trim()) return setError("Tell us the task you hate most. That's where the call starts.");
    setError(null);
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

  return (
    <div ref={topRef} className="scroll-mt-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-white/70">
          Step {phase === "details" ? 1 : 2} of 2 · {phase === "details" ? "About you" : "Pick a time"}
        </p>
        {phase === "pick" && (
          <button type="button" onClick={() => setPhase("details")} className="min-h-11 text-sm font-semibold text-white/70 underline underline-offset-4 hover:text-white">
            Back
          </button>
        )}
      </div>
      <div className="mb-7 grid grid-cols-2 gap-2" aria-hidden="true">
        <span className="h-1.5 rounded-full bg-[var(--cta)]" />
        <span className={`h-1.5 rounded-full ${phase === "pick" ? "bg-[var(--cta)]" : "bg-white/15"}`} />
      </div>

      {phase === "details" ? (
        <form onSubmit={next} noValidate className="grid min-w-0 grid-cols-1 gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cb-name" className={label}>Your name</label>
              <input id="cb-name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="cb-company" className={label}>Company</label>
              <input id="cb-company" className={field} value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
            </div>
            <div>
              <label htmlFor="cb-email" className={label}>Email</label>
              <input id="cb-email" type="email" inputMode="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <div>
              <label htmlFor="cb-phone" className={label}>
                Phone
              </label>
              <input id="cb-phone" type="tel" inputMode="tel" required aria-required="true" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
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
                    <input type="radio" name="trade" value={t} checked={on} onChange={() => setTrade(t)} className="sr-only" />
                    {t}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="cb-task" className={label}>What&rsquo;s the task you hate most?</label>
            <textarea
              id="cb-task"
              rows={3}
              className={field}
              value={hatedTask}
              onChange={(e) => setHatedTask(e.target.value)}
              placeholder="Takeoffs at night, chasing change orders, re-typing invoices..."
            />
          </div>

          {error && <p className="text-base font-semibold text-[#ff8a7a]" role="alert">{error}</p>}

          <button type="submit" className="cta-btn w-full">
            Next: pick a time
          </button>
        </form>
      ) : (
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
