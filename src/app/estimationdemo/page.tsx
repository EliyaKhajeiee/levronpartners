import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { DemoFootnote, DemoHero, DemoStats, DemoSteps } from "@/components/demo/PreconDemo";

const description =
  "One house, from plans to a priced estimate. 3.5 weeks by hand, under an hour here: 38 minutes of machine time, 96 to 98% match to the builder's manual estimates.";

export const metadata: Metadata = {
  title: "Estimation demo",
  description,
  openGraph: {
    title: "3.5 weeks by hand. Under an hour here.",
    description,
    url: "/estimationdemo",
    siteName: site.name,
    type: "video.other",
  },
  twitter: { card: "summary_large_image", title: "3.5 weeks by hand. Under an hour here.", description },
};

function AssessmentCta() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Link
        href="/assessment/start?utm_source=site&utm_medium=page&utm_campaign=estimation_demo"
        className="group bg-ink pill hover:bg-teal inline-flex items-center gap-3 rounded-full px-8 py-4 text-[0.9375rem] font-semibold text-white"
      >
        Take the free assessment
        <span className="arrow-shift">→</span>
      </Link>
      <p className="text-muted text-[0.875rem]">About 30 seconds. No call needed.</p>
    </div>
  );
}

export default function EstimationDemoPage() {
  return (
    <main id="top" className="flex-1">
      <section className="px-6 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
        <div className="mx-auto max-w-[960px]">
          <DemoHero videoEvent="estimation_demo_video_played" />
          <DemoStats />
          <div className="mt-12">
            <AssessmentCta />
          </div>
          <DemoSteps />

          <section className="border-line mt-16 border-t pt-12">
            <h2 className="display-md max-w-[20ch] text-[clamp(1.5rem,2.6vw,2.25rem)] [text-wrap:balance]">
              Want to know what this would save your shop?
            </h2>
            <div className="mt-8">
              <AssessmentCta />
            </div>
          </section>

          <DemoFootnote />
        </div>
      </section>
    </main>
  );
}
