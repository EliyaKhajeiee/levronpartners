"use client";

import { track } from "@vercel/analytics";
import { useRef, useState } from "react";

/** The new pre-construction demo (2:12, with voiceover), 2026-12-08. */
export const DEMO_VIDEO = {
  src: "/demo/precon-demo.mp4",
  poster: "/demo/precon-poster.jpg",
  length: "2:12",
};

export function DemoPlayer({ event }: { event: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function begin() {
    if (started) return;
    setStarted(true);
    track(event);
  }

  function playWithSound() {
    const video = ref.current;
    if (!video) return;
    begin();
    video.muted = false;
    void video.play().catch(() => {});
  }

  return (
    <div
      className="border-line relative mt-10 w-full overflow-hidden rounded-2xl border bg-black shadow-[0_1px_2px_rgba(31,36,40,0.06),0_28px_60px_-28px_rgba(31,36,40,0.45)]"
      style={{ aspectRatio: "16 / 9" }}
    >
      <video
        ref={ref}
        controls={started}
        playsInline
        preload="metadata"
        poster={DEMO_VIDEO.poster}
        aria-label="Pre-construction demo: one house, from plans to a priced estimate in under an hour"
        onPlay={begin}
        className="absolute inset-0 h-full w-full"
      >
        <source src={DEMO_VIDEO.src} type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={playWithSound}
          aria-label={`Play the demo, ${DEMO_VIDEO.length}, with sound`}
          className="group absolute inset-0"
        >
          {/* Sits on the poster's floor-plan drawing (right half), clear of its text. */}
          <span className="bg-ink group-hover:bg-teal absolute top-[55%] left-[75%] inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full p-2 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] transition-colors sm:py-3 sm:pr-6 sm:pl-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 sm:h-11 sm:w-11">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="hidden text-[0.9375rem] font-semibold whitespace-nowrap sm:inline">
              Watch the demo
              <span className="ml-2 font-normal text-white/70">{DEMO_VIDEO.length} · sound on</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
