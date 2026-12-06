import type { Metadata } from "next";
import Image from "next/image";
import { CallPixel } from "@/components/call/CallPixel";
import { CallVideo } from "@/components/call/CallVideo";
import { CallBookingForm } from "@/components/call/CallBookingForm";
import { CallStickyBar } from "@/components/call/CallStickyBar";
import { CallAvailability } from "@/components/call/CallAvailability";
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
 * nav or footer (Nav/Footer return null on /call/*), no links out except
 * the estimation demo. Copy lives in lib/constructionCall.ts with his copy
 * rules; ?h=1..4 picks the headline variant for A/B tests.
 *
 * 2026-12-04, later (Eliya: "make the orange a little nicer... the whole
 * vibe a little less AI looking"): no uppercase label over every section,
 * no icon-card grids, no boxed stats, no faded step numbers, no glowing
 * button. Plain type, hairline dividers, and the brand's copper (globals.css
 * `--cta`) instead of safety orange. Keep it that way: those were the parts
 * that read as a template.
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
const h2 = "text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white";
const section = "border-t border-white/10 py-16 sm:py-24";

function BookButton({
  label = "Book your free call",
  shortLabel,
  className = "",
}: {
  label?: string;
  /** Shown on phones instead of `label` when the long one would wrap. */
  shortLabel?: string;
  className?: string;
}) {
  return (
    <a href="#book" className={`cta-btn w-full sm:w-auto ${className}`}>
      {shortLabel ? (
        <>
          <span className="sm:hidden">{shortLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </>
      ) : (
        label
      )}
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
        <div className="flex h-14 items-center sm:h-16">
          {/* Not a link: this page has no way out but the CTA. */}
          <Image src="/brand/wordmark-construction.png" alt="Levron Construction" width={962} height={168} priority className="h-6 w-auto brightness-0 invert sm:h-7" />
        </div>
        <div className="mx-auto max-w-[1100px] pt-1 text-center sm:pt-2">
          <p className="mb-4 text-base font-semibold text-white/65">For construction business owners</p>
          <h1 className="text-[clamp(2rem,4.1vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white [text-wrap:balance]">
            <span className="block">{headline.lead}</span>
            <span className="block text-white/55">{headline.kicker}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[640px] text-[1.0625rem] leading-relaxed text-white/75 sm:text-lg">{SUBHEAD}</p>
        </div>
        <div className="mx-auto mt-6 max-w-[600px]">
          <CallVideo src={VSL} />
        </div>
        <div className="mx-auto mt-5 flex max-w-[720px] flex-col items-center text-center">
          <BookButton label={`Book your free ${CALL_NAME}`} shortLabel="Book my free call" className="sm:px-8" />
          <p className="mt-3 text-base font-semibold text-white/70">{UNDER_CTA}</p>
          <CallAvailability className="mt-3 justify-center" />
        </div>
      </div>
    </section>
  );
}

/* [B] SOUND FAMILIAR? A plain list, like a note, not a grid of cards. */
function Pains() {
  return (
    <section className={section}>
      <div className={`${wrap} grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}>
        <div className="min-w-0">
          <h2 className={h2}>Sound familiar?</h2>
          <p className="mt-4 max-w-[34ch] text-lg leading-relaxed text-white/70">The work that eats your week isn&rsquo;t the building.</p>
        </div>
        <ul className="min-w-0 border-t border-white/15">
          {PAINS.map((p) => (
            <li key={p} className="border-b border-white/15 py-4 text-[1.125rem] font-medium leading-snug text-white/90 sm:py-5 sm:text-[1.1875rem]">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PARTNER_LOGOS = [
  { name: "OpenAI Select Partner", src: "/partners/openai.png", h: "h-9 sm:h-11" },
  { name: "Google Cloud Partner", src: "/partners/google-cloud.png", h: "h-7 sm:h-8" },
  { name: "Microsoft AI Cloud Partner", src: "/partners/microsoft.png", h: "h-7 sm:h-8" },
  { name: "Zapier Solution Partner", src: "/partners/zapier.png", h: "h-5 sm:h-6" },
] as const;

/* [C] PROOF */
function Proof() {
  return (
    <section className={section}>
      <div className={wrap}>
        <h2 className={h2}>Built for builders. Proven on real jobs.</h2>
        {/* 2026-12-06 (Dec 5 meeting): partner logos in the open space above
            the proof. White on the dark page; the originals are dark. */}
        <div className="mt-8">
          <p className="text-sm font-semibold text-white/55">Partnered with</p>
          <ul className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-5">
            {PARTNER_LOGOS.map((l) => (
              <li key={l.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.name} className={`w-auto opacity-75 brightness-0 invert ${l.h}`} />
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 grid min-w-0 grid-cols-1 overflow-hidden rounded-2xl bg-[#1b1f23] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="relative min-h-[240px] min-w-0 sm:min-h-[340px]">
            <Image
              src="/photos/industries/general-contractors-design-build.jpg"
              alt="A builder at his desk going over drawings"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10">
            <p className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-snug tracking-[-0.02em] text-white">
              {PROOF_CASE}
            </p>
            <a
              href="/estimationdemo"
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex min-h-12 w-fit items-center gap-2 text-base font-bold text-white underline decoration-white/35 underline-offset-[6px] transition hover:decoration-white"
            >
              Watch the estimating demo
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-8 sm:max-w-[640px]">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.035em] text-white">{s.value}</dd>
              <dd className="mt-2 text-base text-white/65">{s.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-base leading-relaxed text-white/65">
          We&rsquo;ve also built for civil, excavation and construction management firms.
        </p>
        <div className="mt-10">
          <BookButton label="Get this for my business" />
        </div>
      </div>
    </section>
  );
}

/* [D] HOW IT WORKS: three columns on a rule, no cards. */
function HowItWorks() {
  return (
    <section className={section}>
      <div className={wrap}>
        <h2 className={h2}>Three steps. The first one is free.</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-white/80 pt-5">
              <p className="text-sm font-semibold text-white/55">Step {i + 1}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-white/70">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-[62ch] text-[1.0625rem] leading-relaxed text-white/75">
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
    <section className={section}>
      <div className={`${wrap} grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[240px] min-w-0 overflow-hidden rounded-2xl sm:max-w-[380px]">
          <Image src="/photos/team/aristotle-taylor.jpg" alt="Aristotle Taylor" fill sizes="380px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <blockquote className="text-[clamp(1.4rem,2.6vw,1.95rem)] font-bold leading-snug tracking-[-0.02em] text-white">
            &ldquo;My dad was a handyman. Roofs, gutters, electrical, painting. I grew up riding along to job sites. The people who
            build this country deserve the same technology the big companies get. That&rsquo;s why we started Levron.&rdquo;
          </blockquote>
          <p className="mt-5 text-base font-semibold text-white/70">Aristotle Taylor, CEO &amp; Co-Founder · Stanford Engineering</p>
          <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
            <Image src="/photos/team/eliya-khajeie.jpg" alt="Eliya Khajeie" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
            <p className="text-base leading-relaxed text-white/75">
              Eliya Khajeie, CTO (UC Irvine, Master&rsquo;s in AI/ML), builds the systems. Both founders join every call.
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
    <section id="book" className={`scroll-mt-4 ${section}`}>
      <div className={`${wrap} grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14`}>
        <div className="min-w-0">
          <h2 className={h2}>Free {CALL_NAME}</h2>
          <CallAvailability className="mt-5" />
          <ul className="mt-8 border-t border-white/15">
            {OFFER_POINTS.map((p) => (
              <li key={p} className="border-b border-white/15 py-4 text-[1.0625rem] leading-snug text-white/85">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 rounded-2xl bg-[#1b1f23] p-5 sm:p-8">
          <CallBookingForm headline={variant} />
        </div>
      </div>
    </section>
  );
}

/* [G] FAQ */
function Faq() {
  return (
    <section className={section}>
      <div className={`${wrap} max-w-[820px]`}>
        <h2 className={h2}>Before you book</h2>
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
    <section data-cta-where="final" className={section}>
      <div className={`${wrap} text-center`}>
        <h2 className="mx-auto max-w-[20ch] text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
          Take on more work without hiring more people.
        </h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-white/70">{UNDER_CTA}</p>
        <CallAvailability className="mt-3 justify-center" />
        <div className="mt-8 flex justify-center">
          <BookButton label="Book my call" />
        </div>
      </div>
    </section>
  );
}
