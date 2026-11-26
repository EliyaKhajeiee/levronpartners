"use client";

import { track } from "@vercel/analytics";

/** Same file as /estimationdemo. */
const VIDEO = {
  src: "/buildexpo/video.mp4",
  poster: "/buildexpo/poster.jpg",
};

export function DemoVideo() {
  return (
    <video
      controls
      playsInline
      preload="metadata"
      poster={VIDEO.poster}
      aria-label="A recent build for a contractor: plans through a priced estimate"
      onPlay={() => track("trades_demo_video_played")}
      className="border-line mt-8 w-full rounded-xl border bg-black shadow-sm"
      style={{ aspectRatio: "16 / 9" }}
    >
      <source src={VIDEO.src} type="video/mp4" />
    </video>
  );
}
