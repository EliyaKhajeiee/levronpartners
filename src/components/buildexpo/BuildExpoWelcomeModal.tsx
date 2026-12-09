"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { consumeWelcomeVideo, welcomeAssessmentHref } from "@/lib/buildExpo";

/** Eliya 2026-10-28: the video pops up right away, for every visitor. */
const SHOW_DELAY_MS = 0;

/** Never interrupt the assessment, or the page that already is the demo. */
const SKIP_PREFIXES = ["/assessment", "/api", "/estimationdemo", "/trades-demo"];

/** The pre-construction demo (2:12, with voiceover, 2026-12-08): one house, plans to a priced estimate. Same file as /estimationdemo and levronlabs.com. */
const VIDEO = { src: "/demo/precon-demo.mp4", poster: "/demo/precon-poster.jpg", length: "2 min" };

/**
 * Welcome video popup for every visitor, the moment they land, once per visit
 * (see src/lib/buildExpo.ts). BuildExpo visitors get the BuildExpo greeting.
 * Low-pressure on purpose: the video first, the free assessment second, and
 * "Just looking around" as an equal exit.
 */
export function BuildExpoWelcomeModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expo, setExpo] = useState(false);

  useEffect(() => {
    if (SKIP_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return;
    // Consume when the timer fires, not on mount (Strict Mode runs effects twice).
    const timer = window.setTimeout(() => {
      const welcome = consumeWelcomeVideo(window.location.search);
      if (!welcome.show) return;
      setExpo(welcome.buildExpo);
      setOpen(true);
      track("buildexpo_welcome_shown", { path: pathname, buildexpo: welcome.buildExpo });
    }, SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
    // Only on first landing, not on every client-side navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = useCallback(() => {
    track("buildexpo_welcome_dismissed");
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center">
      <div className="absolute inset-0 bg-ink/55 backdrop-blur-sm" onClick={dismiss} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="buildexpo-welcome-title"
        className="bg-paper border-line relative max-h-[calc(100svh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl border p-6 shadow-[0_24px_60px_rgba(31,36,40,0.25)] sm:p-8"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="text-muted absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full text-base transition hover:bg-black/5"
        >
          ✕
        </button>

        <p className="text-teal pr-10 text-xs font-semibold tracking-[0.14em] uppercase">
          {expo ? "Good to meet you at BuildExpo" : "See it on a real job"}
        </p>
        <h2 id="buildexpo-welcome-title" className="text-ink mt-3 text-2xl leading-tight font-extrabold">
          {expo ? "Thanks for stopping by. Here\u2019s a quick look at what we do." : "Here\u2019s a quick look at what we do."}
        </h2>
        <p className="text-muted mt-2 text-sm">About {VIDEO.length}. Watch now or save it for later.</p>

        <div className="mt-5">
          <video
            controls
            playsInline
            preload="metadata"
            poster={VIDEO.poster}
            aria-label="Levron at BuildExpo"
            onPlay={() => track("buildexpo_welcome_video_played")}
            className="border-line w-full rounded-xl border bg-black shadow-sm"
            style={{ aspectRatio: "16 / 9", objectFit: "cover" }}
          >
            <source src={VIDEO.src} type="video/mp4" />
          </video>
        </div>

        <div className="border-line mt-6 border-t pt-6">
          <p className="text-ink text-sm font-semibold">Curious what this could look like for you?</p>
          <p className="text-muted mt-1 text-sm leading-relaxed">
            Our free assessment takes about 30 seconds. No call needed.
          </p>
          <div className="mt-5 space-y-2">
            <Link
              href={welcomeAssessmentHref(expo)}
              onClick={() => {
                track("buildexpo_welcome_assessment_clicked");
                // The popup lives in the root layout, so a client-side page change
                // doesn't unmount it: close it as they head to the assessment.
                setOpen(false);
              }}
              className="bg-ink hover:bg-teal flex w-full items-center justify-center rounded-full px-8 py-4 text-[0.9375rem] font-semibold text-white transition"
            >
              Take the free assessment
            </Link>
            <button
              type="button"
              onClick={dismiss}
              className="text-muted min-h-11 w-full text-sm font-semibold underline underline-offset-2"
            >
              Just looking around for now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
