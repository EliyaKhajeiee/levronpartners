import Image from "next/image";
import type { ReactNode } from "react";
import { DemoPlayer } from "./DemoPlayer";

/**
 * The pre-construction demo, shared by /estimationdemo and /trades-demo
 * (2026-12-08). Every number and step below is taken from the video itself
 * (its on-screen captions and closing "the result" card), so the page and
 * the film always say the same thing. If the video changes, re-check these.
 */

export const DEMO_STATS = [
  { value: "13", label: "sheets read" },
  { value: "32", label: "shapes measured" },
  { value: "228", label: "plan values, each with its source" },
  { value: "95", label: "lines priced" },
  { value: "12", label: "questions asked" },
  { value: "6", label: "problems caught and fixed by its second pass" },
];

const STEPS = [
  {
    tag: "Takeoff",
    title: "Reads all 13 sheets and traces every room.",
    body: "The outline, the landings, the roof, then the four wall faces. Each shape is checked against the dimensions printed on the plans, and a second pass checks the work.",
    src: "/demo/steps/s_44.jpg",
    alt: "Levron AI takeoff: every room on the floor plan traced and checked against its printed dimensions",
  },
  {
    tag: "Questions",
    title: "Asks about what the plans leave out.",
    body: "Each question points to the spot on the plans it came from and says what it is carrying until you answer. It keeps working while it waits. One click keeps its answer.",
    src: "/demo/steps/s_68.jpg",
    alt: "Levron AI questions: what the plans leave blank, each with the sheet it came from and a suggested answer",
  },
  {
    tag: "Plan values",
    title: "228 values, each with its source.",
    body: "Every schedule and note, read off the plans. One click opens the exact spot on the sheet a value came from.",
    src: "/demo/steps/s_86.jpg",
    alt: "A window schedule on the plans, opened from the value Levron AI read off it",
  },
  {
    tag: "Estimate",
    title: "95 lines, priced your way.",
    body: "Each line shows the quantity from the takeoff, the rate, and where the rate comes from. Your estimator approves every step. Excel and PDF, to the cent.",
    src: "/demo/steps/s_104.jpg",
    alt: "A priced drywall line showing its quantity, unit cost and where the rate comes from",
  },
  {
    tag: "Late quote",
    title: "A late sub quote changes one line.",
    body: "Type in the quote and it proposes the change. Nothing moves until you click Apply. Then the total follows, to the cent.",
    src: "/demo/steps/s_116.jpg",
    alt: "An electrician's late quote applied to one line, with the estimate total updated",
  },
];

export function DemoHero({
  title,
  sub,
  videoEvent,
}: {
  title?: ReactNode;
  sub?: ReactNode;
  videoEvent: string;
}) {
  return (
    <>
      <p className="label mb-6">Case study · Pre-construction</p>
      <h1 className="display optical text-[clamp(2.15rem,4.8vw,4rem)] [text-wrap:wrap]">
        {title ?? (
          <>
            <span className="block">3.5 weeks by hand.</span>
            <span className="text-teal mt-[0.12em] block">Under an hour here.</span>
          </>
        )}
      </h1>
      <p className="text-muted mt-6 max-w-[52ch] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.45]">
        {sub ?? (
          <>
            One house, from plans to a priced estimate. 38 minutes of machine time, and a 96 to 98% match to the
            builder&rsquo;s manual estimates.
          </>
        )}
      </p>

      <DemoPlayer event={videoEvent} />
      <p className="text-muted mt-3 text-[0.8125rem]">The real app on a real run. The long steps are replayed at speed.</p>
    </>
  );
}

export function DemoStats() {
  return (
    <section className="border-line mt-14 border-t pt-10">
      <p className="label">This run</p>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
        {DEMO_STATS.map((s) => (
          <div key={s.label} className="min-w-0">
            <dt className="sr-only">{s.label}</dt>
            <dd className="display text-[clamp(2.25rem,4vw,3.25rem)] leading-none">{s.value}</dd>
            <dd className="text-muted mt-2 max-w-[22ch] text-[0.9375rem] leading-snug">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function DemoSteps() {
  return (
    <section className="border-line mt-16 border-t pt-12">
      <h2 className="display-md text-[clamp(1.5rem,2.4vw,2rem)]">How the run went</h2>
      <ol className="mt-10 space-y-14 sm:space-y-16">
        {STEPS.map((step, i) => (
          <li key={step.tag} className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
            <div className={`min-w-0 md:col-span-5 ${i % 2 === 1 ? "md:order-2" : ""}`}>
              <p className="text-teal text-[0.75rem] font-semibold tracking-[0.12em] uppercase">
                {String(i + 1).padStart(2, "0")} · {step.tag}
              </p>
              <h3 className="mt-3 text-[clamp(1.25rem,1.9vw,1.5rem)] leading-snug font-semibold">{step.title}</h3>
              <p className="text-muted mt-3 max-w-[44ch] text-[1rem] leading-[1.55]">{step.body}</p>
            </div>
            <div className={`min-w-0 md:col-span-7 ${i % 2 === 1 ? "md:order-1" : ""}`}>
              <div className="border-line relative w-full overflow-hidden rounded-xl border bg-white shadow-[0_1px_2px_rgba(31,36,40,0.06),0_18px_40px_-24px_rgba(31,36,40,0.35)]">
                <Image
                  src={step.src}
                  alt={step.alt}
                  width={1440}
                  height={810}
                  sizes="(min-width: 960px) 540px, 100vw"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function DemoFootnote() {
  return (
    <p className="text-muted border-line mt-16 border-t pt-8 text-[0.8125rem] leading-[1.6]">
      *Anonymized. Fully custom solution for a GC. The plans shown are a public county standard plan, standing in for
      the builder&rsquo;s own. The 3.5 weeks is our estimate for that builder. Prices on screen are sample prices.
    </p>
  );
}
