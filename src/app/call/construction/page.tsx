import type { Metadata } from "next";
import Image from "next/image";
import { CallPixel } from "@/components/call/CallPixel";
import { CallVideo } from "@/components/call/CallVideo";
import { CallBookingForm } from "@/components/call/CallBookingForm";
import { CallStickyBar } from "@/components/call/CallStickyBar";
import {
  CALL_NAME,
  FAQ,
  HEADLINES,
  OFFER_POINTS,
  PAINS,
  PROOF_CASE,
  STATS,
  STEPS,
  SUBHEAD,
  UNDER_CTA,
  VSL,
} from "@/lib/constructionCall";

/**
 * /call/construction: the construction owners funnel (Aristotle's "Funnel
 * 4" brief, 2026-12-04). Cold Meta traffic -> watch the VSL -> book the
 * free Business Automation Opportunity Call. One goal, one CTA repeated, no
 * nav or footer (hidden by #call-shell in globals.css), no links out except
 * the estimation demo. Copy lives in lib/constructionCall.ts with his copy
 * rules; ?h=1..4 picks the headline variant for A/B tests.
 */
export const metadata: Metadata = {
  title: { absolute: "Bids shouldn't take weeks | Levron Partners" },
  description: SUBHEAD,
  robots: { index: false, follow: false },
  alternates: { canonical: "/call/construction" },
};

export default async function ConstructionCallPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const raw = Number(Array.isArray(sp.h) ? sp.h[0] : sp.h);
  const variant = Number.isInteger(raw) && raw >= 1 && raw <= HEADLINES.length ? raw : 1;
  const headline = HEADLINES[variant - 1];

  return (
    <main id="call-shell" className="flex-1 overflow-x-clip">
      <CallPixel funnel="construction" headline={`h${variant}`} />
      <Hero headline={headline} />
      <Pains />
      <Proof />
      <HowItWorks />
      <Founders />
      <Offer variant={`h${variant}`} />
      <Faq />
      <FinalCta />
      <footer className="border-t border-white/10 px-6 pt-8 pb-28 text-center text-sm text-white/60 md:pb-10">
        © {new Date().getFullYear()} Levron Partners
      </footer>
      <CallStickyBar />
    </main>
  );
}

const wrap = "mx-auto w-full max-w-[1120px] px-5 sm:px-8";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-white/60">{children}</p>;
}

function BookButton({ label = "Book your free call", className = "" }: { label?: string; className?: string }) {
  return (
    <a href="#book" className={`cta-btn w-full sm:w-auto ${className}`}>
      {label}
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </a>
  );
}

/* [A] HERO */
function Hero({ headline }: { headline: (typeof HEADLINES)[number] }) {
  return (
    <section data-cta-where="hero" className="relative overflow-hidden pb-14 sm:pb-20">
      <Image src="/photos/industries/civil-excavation-site-work.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-[0.14]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#15181b]/60 via-[#15181b]/85 to-[#15181b]" aria-hidden="true" />
      <div className={`relative ${wrap}`}>
        <div className="flex h-16 items-center sm:h-20">
          {/* Not a link: this page has no way out but the CTA. */}
          <Image src="/brand/wordmark-construction.png" alt="Levron Construction" width={962} height={168} priority className="h-6 w-auto brightness-0 invert sm:h-7" />
        </div>
        <div className="mx-auto max-w-[1000px] pt-2 text-center sm:pt-4">
          <Eyebrow>For construction business owners</Eyebrow>
          <h1 className="text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white [text-wrap:balance]">
            <span className="block">{headline.lead}</span>
            <span className="block text-white/55">{headline.kicker}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[640px] text-[1.0625rem] leading-relaxed text-white/75 sm:text-lg">{SUBHEAD}</p>
        </div>
        <div className="mx-auto mt-7 max-w-[640px]">
          <CallVideo src={VSL} />
        </div>
        <div className="mx-auto mt-6 flex max-w-[720px] flex-col items-center text-center">
          <BookButton label={`Book your free ${CALL_NAME}`} className="sm:px-8" />
          <p className="mt-4 text-base font-semibold text-white/70">{UNDER_CTA}</p>
        </div>
      </div>
    </section>
  );
}

const PAIN_ICONS = [
  // plan sets
  "M4 5h11l5 5v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM15 5v5h5M7 14h10M7 17h6",
  // nights
  "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  // spreadsheets
  "M4 4h16v16H4zM4 10h16M4 15h16M10 4v16",
  // invoices
  "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3",
  // hiring
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6",
  // software
  "M3 5h18v12H3zM8 21h8M12 17v4M8 9l2 2-2 2M12 13h4",
];

/* [B] SOUND FAMILIAR? */
function Pains() {
  return (
    <section className="border-t border-white/10 py-16 sm:py-24">
      <div className={wrap}>
        <Eyebrow>Sound familiar?</Eyebrow>
        <h2 className="max-w-[22ch] text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
          The work that eats your week isn&rsquo;t the building.
        </h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {PAINS.map((p, i) => (
            <li key={p} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f4f1ea" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={PAIN_ICONS[i]} />
                </svg>
              </span>
              <span className="pt-2 text-[1.0625rem] font-semibold leading-snug text-white/90">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* [C] PROOF */
function Proof() {
  return (
    <section className="border-t border-white/10 py-16 sm:py-24">
      <div className={wrap}>
        <Eyebrow>Proof</Eyebrow>
        <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
          Built for builders. Proven on real jobs.
        </h2>
        <div className="mt-10 grid min-w-0 grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-[#1b1f23] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="relative min-h-[240px] min-w-0 sm:min-h-[320px]">
            <Image
              src="/photos/industries/general-contractors-design-build.jpg"
              alt="A builder at his desk with a plan set"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-white/55">A custom home builder</p>
            <p className="mt-4 text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-snug tracking-[-0.02em] text-white">
              &ldquo;{PROOF_CASE}&rdquo;
            </p>
            <a
              href="/estimationdemo"
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex min-h-12 w-fit items-center gap-2 rounded-xl border border-white/25 px-5 text-base font-bold text-white transition hover:border-white/60"
            >
              Watch the hands-off pre-con demo
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
              <div className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em] text-white">{s.value}</div>
              <div className="mt-2 text-base text-white/65">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-relaxed text-white/65">
          We&rsquo;ve also built for civil, excavation and construction management firms.
        </p>
        <div className="mt-10">
          <BookButton label="Get this for my business" />
        </div>
      </div>
    </section>
  );
}

/* [D] HOW IT WORKS */
function HowItWorks() {
  return (
    <section className="border-t border-white/10 py-16 sm:py-24">
      <div className={wrap}>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
          Three steps. The first one is free.
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
              <span className="block text-5xl font-extrabold leading-none tracking-[-0.04em] text-white/25">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-white/70">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[62ch] text-[1.0625rem] leading-relaxed text-white/75">
          Sometimes the answer is off-the-shelf software, sometimes it&rsquo;s custom, and often it&rsquo;s a mix. We&rsquo;ll tell you which.
        </p>
        <div className="mt-10">
          <BookButton label="Book my call" />
        </div>
      </div>
    </section>
  );
}

/* [E] WHY US / FOUNDER STORY */
function Founders() {
  return (
    <section className="border-t border-white/10 py-16 sm:py-24">
      <div className={`${wrap} grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] min-w-0 overflow-hidden rounded-3xl border border-white/10">
          <Image src="/photos/team/aristotle-taylor.jpg" alt="Aristotle Taylor" fill sizes="380px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <Eyebrow>Why us</Eyebrow>
          <blockquote className="text-[clamp(1.35rem,2.6vw,1.9rem)] font-bold leading-snug tracking-[-0.02em] text-white">
            &ldquo;My dad was a handyman. Roofs, gutters, electrical, painting. I grew up riding along to job sites. The people who
            build this country deserve the same technology the big companies get. That&rsquo;s why we started Levron.&rdquo;
          </blockquote>
          <p className="mt-5 text-base font-semibold text-white/70">Aristotle Taylor, CEO &amp; Co-Founder</p>
          <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
            <Image src="/photos/team/eliya-khajeie.jpg" alt="Eliya Khajeie" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
            <p className="text-base leading-relaxed text-white/75">
              Eliya Khajeie, CTO, builds the systems. Both founders join every call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* [F] THE CALL OFFER + booking */
function Offer({ variant }: { variant: string }) {
  return (
    <section id="book" className="scroll-mt-4 border-t border-white/10 py-16 sm:py-24">
      <div className={`${wrap} grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14`}>
        <div className="min-w-0">
          <Eyebrow>Free for now</Eyebrow>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
            Free {CALL_NAME}
          </h2>
          <ul className="mt-8 grid gap-4">
            {OFFER_POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[1.0625rem] leading-snug text-white/85">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f4f1ea" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 rounded-3xl border border-white/10 bg-[#1b1f23] p-5 sm:p-8">
          <CallBookingForm headline={variant} />
        </div>
      </div>
    </section>
  );
}

/* [G] FAQ */
function Faq() {
  return (
    <section className="border-t border-white/10 py-16 sm:py-24">
      <div className={`${wrap} max-w-[820px]`}>
        <Eyebrow>Questions</Eyebrow>
        <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">Before you book</h2>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((f, i) => (
            <details key={f.q} className="group" open={i === 0}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl font-light text-white/60 transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pb-5 text-[1.0625rem] leading-relaxed text-white/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* [H] FINAL CTA */
function FinalCta() {
  return (
    <section data-cta-where="final" className="border-t border-white/10 py-16 sm:py-24">
      <div className={`${wrap} text-center`}>
        <h2 className="mx-auto max-w-[20ch] text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
          Take on more work without hiring more people.
        </h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-white/70">{UNDER_CTA}</p>
        <div className="mt-8 flex justify-center">
          <BookButton label="Book my call" />
        </div>
      </div>
    </section>
  );
}
