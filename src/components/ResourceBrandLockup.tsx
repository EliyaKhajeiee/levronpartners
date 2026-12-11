/**
 * Publication lockup on resource cards — circular Partners mark plus
 * "LEVRON PARTNERS", the same row Substack puts on the glass above the headline.
 * The mark is the site icon (`src/app/icon.svg`), not the Labs monogram.
 */
export function ResourceBrandLockup({ size = "sm" }: { size?: "sm" | "md" }) {
  const dim = size === "md" ? 30 : 22;

  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="shrink-0 rounded-full ring-1 ring-white/25"
      >
        <rect width="32" height="32" rx="16" fill="#1F2428" />
        <g
          fill="#F4EEE2"
          transform="translate(5.5 12.4) scale(0.0719) translate(0 100) scale(1 -1)"
        >
          <path d="M0 0 H292 V52 H214 L196 34 H0 Z" />
          <path d="M0 52 H178 L196 70 H292 V100 H0 Z" />
        </g>
      </svg>
      <span
        className={
          size === "md"
            ? "truncate text-[12px] font-medium uppercase tracking-[0.18em] text-white/90"
            : "truncate text-[10px] font-medium uppercase tracking-[0.16em] text-white/85"
        }
      >
        Levron Partners
      </span>
    </span>
  );
}
