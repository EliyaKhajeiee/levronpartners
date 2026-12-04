"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { trackMetaCustom } from "@/lib/metaPixel";

/**
 * The VSL slot under the hero subhead. Until the construction VSL exists
 * (`VSL` in lib/constructionCall.ts is null) it's a holding frame on the
 * site's own blueprint photo. With a video: muted autoplay (browsers won't
 * autoplay with sound), "Tap for sound" restarts from the top, and real
 * playback past 25/50/75% fires VSL25/VSL50/VSL75 once each.
 */
export function CallVideo({ src }: { src: string | null }) {
  if (!src) return <ComingSoon />;
  return <Player src={src} />;
}

function ComingSoon() {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111417]">
      <Image
        src="/video/construction-poster.jpg"
        alt=""
        fill
        sizes="(min-width: 1024px) 640px, 100vw"
        className="object-cover opacity-40"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111417] via-[#111417]/40 to-transparent" />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white sm:h-20 sm:w-20" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#15181b">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <p className="text-base font-semibold text-white">Video coming soon</p>
      </div>
    </div>
  );
}

function Player({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const fired = useRef(new Set<number>());

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onTime = () => {
      if (!v.duration) return;
      const pct = (v.currentTime / v.duration) * 100;
      for (const mark of [25, 50, 75]) {
        if (pct >= mark && !fired.current.has(mark)) {
          fired.current.add(mark);
          trackMetaCustom(`VSL${mark}`, { content_ids: ["construction"], sound: !v.muted });
        }
      }
    };
    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, []);

  const unmute = () => {
    const v = ref.current;
    if (!v) return;
    if (muted) {
      v.currentTime = 0;
      v.muted = false;
      setMuted(false);
      void v.play();
    } else {
      v.muted = true;
      setMuted(true);
    }
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
      <video
        ref={ref}
        src={`${src}.mp4`}
        poster={`${src}-poster.jpg`}
        muted
        autoPlay
        playsInline
        preload="metadata"
        onClick={unmute}
        className="h-full w-full cursor-pointer object-cover"
      />
      {muted && (
        <button
          type="button"
          onClick={unmute}
          className="absolute left-1/2 top-1/2 flex min-h-12 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white px-5 text-base font-bold text-[#15181b] shadow-lg"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" />
          </svg>
          Tap for sound
        </button>
      )}
    </div>
  );
}
