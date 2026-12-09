import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { DemoFootnote, DemoHero, DemoStats, DemoSteps } from "@/components/demo/PreconDemo";

const description =
  "A recent build for a contractor. Same prices, same judgment calls, 96 to 98% match to their manual estimates.";

export const metadata: Metadata = {
  title: "Trades demo",
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title: "3.5 weeks of estimating. Under an hour here.",
    description,
    url: "/trades-demo",
    siteName: site.name,
    type: "video.other",
  },
  twitter: { card: "summary_large_image", title: "3.5 weeks of estimating. Under an hour here.", description },
};

const changed = [
  "Their pricing came out of spreadsheets and into one system.",
  "Plans to estimate now runs on their own numbers.",
  "Their estimator still makes every call. He just stopped hunting for numbers.",
];

const applies = [
  "Install quotes that fill in the standard lines.",
  "Post inspection follow up that doesn't depend on someone remembering.",
  "Supplements that go out in days, not weeks.",
  "Customer updates that send themselves.",
];

const proof = [
  {
    label: "HVAC shop",
    body: "Install quotes went from 10 to 15 hours a week to 3 to 5.",
  },
  {
    label: "Contractor",
    body: "Job coordination went from 3 to 4 hours a day to under 1.",
  },
];

function BookCta() {
  return (
    <div>
      <Link
        href="/contact?utm_source=outbound&utm_medium=page&utm_campaign=trades_demo#form"
        className="group bg-ink pill hover:bg-teal inline-flex items-center gap-3 rounded-full px-8 py-4 text-[0.9375rem] font-semibold text-white"
      >
        Book 10 minutes
        <span className="arrow-shift">→</span>
      </Link>
      <p className="text-muted mt-4 text-[0.9375rem]">Or just reply to the email.</p>
    </div>
  );
}

function LineList({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-8">
      {lines.map((line) => (
        <li
          key={line}
          className="border-line flex max-w-[56ch] items-start gap-4 border-b py-4 text-[clamp(1rem,1.3vw,1.125rem)] leading-snug first:border-t"
        >
          <span className="bg-teal mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true" />
          {line}
        </li>
      ))}
    </ul>
  );
}

export default function TradesDemoPage() {
  return (
    <main id="top" className="flex-1">
      <section className="px-6 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
        <div className="mx-auto max-w-[960px]">
          <DemoHero
            videoEvent="trades_demo_video_played"
            title={
              <>
                <span className="block">3.5 weeks of estimating.</span>
                <span className="text-teal mt-[0.12em] block">Under an hour here.</span>
              </>
            }
            sub={description}
          />
          <DemoStats />
          <div className="mt-12">
            <BookCta />
          </div>

          <section className="border-line mt-16 border-t pt-12">
            <h2 className="display-md text-[clamp(1.5rem,2.4vw,2rem)]">What changed</h2>
            <LineList lines={changed} />
          </section>

          <DemoSteps />

          <section className="border-line mt-16 border-t pt-12">
            <h2 className="display-md text-[clamp(1.5rem,2.4vw,2rem)]">Built for you, owned by you</h2>
            <p className="text-muted mt-5 max-w-[46ch] text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-[1.5]">
              Not software you subscribe to. We build around how your shop already works, and you own what we build.
            </p>
          </section>

          <section className="border-line mt-16 border-t pt-12">
            <h2 className="display-md text-[clamp(1.5rem,2.4vw,2rem)]">Same approach, other trades</h2>
            <LineList lines={applies} />
          </section>

          <section className="border-line mt-16 border-t pt-12">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {proof.map((item) => (
                <div key={item.label} className="border-line min-w-0 rounded-xl border bg-white/60 p-6">
                  <p className="text-teal text-[0.75rem] font-semibold tracking-[0.12em] uppercase">{item.label}</p>
                  <p className="mt-3 max-w-[28ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-snug font-semibold">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-line mt-16 border-t pt-12">
            <h2 className="display-md max-w-[18ch] text-[clamp(1.5rem,2.6vw,2.25rem)] [text-wrap:balance]">
              Want to see what this looks like for your shop?
            </h2>
            <div className="mt-8">
              <BookCta />
              <Link
                href="/assessment?utm_source=outbound&utm_medium=page&utm_campaign=trades_demo"
                className="text-muted mt-6 inline-block text-[0.875rem] underline underline-offset-2"
              >
                Take the free assessment
              </Link>
            </div>
          </section>

          <DemoFootnote />
          <p className="text-muted mt-4 text-[0.875rem]">Levron Partners builds custom systems for the trades.</p>
        </div>
      </section>
    </main>
  );
}
