import Image from "next/image";
import Link from "next/link";
import type { Resource } from "@/lib/resources";
import { RESOURCE_BRAND_COVER, formatResourceDate } from "@/lib/resources";
import { ResourceBrandLockup } from "./ResourceBrandLockup";

/**
 * Substack-style resource card: the shared brand cover fills the card,
 * and the title and excerpt sit on a frosted glass band over the bottom.
 */
export function ResourceCard({
  resource,
  delayMs = 0,
}: {
  resource: Resource;
  delayMs?: number;
}) {
  const cover = resource.coverImage || RESOURCE_BRAND_COVER;

  return (
    <Link
      href={`/resources/${resource.slug}`}
      data-fade
      style={{ "--group-delay": `${delayMs}ms` } as React.CSSProperties}
      className="group block h-full"
    >
      <article className="border-line relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-2xl border shadow-[0_8px_28px_-18px_rgba(31,36,40,0.35)] transition-all duration-300 hover:shadow-[0_16px_40px_-16px_rgba(31,36,40,0.3)] sm:min-h-[24rem]">
        <Image
          src={cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[65%]"
          style={{
            background:
              "linear-gradient(to top, rgba(18, 22, 28, 0.5) 0%, rgba(18, 22, 28, 0.18) 50%, transparent 100%)",
          }}
          aria-hidden
        />

        <div
          className="relative z-10 mt-auto w-full border-t border-white/10 bg-white/[0.07] px-4 pt-6 pb-4 sm:px-5 sm:pt-7 sm:pb-5"
          style={{
            WebkitBackdropFilter: "blur(18px) saturate(1.3)",
            backdropFilter: "blur(18px) saturate(1.3)",
          }}
        >
          <div className="mb-2.5">
            <ResourceBrandLockup />
          </div>
          <h3 className="mb-1.5 text-base leading-snug font-semibold text-white sm:text-[1.05rem]">
            {resource.title}
          </h3>
          <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-white/70">
            {resource.dek}
          </p>
          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 text-[11px] text-white/55">
            <span className="min-w-0 truncate">
              {resource.contentType === "case-study" ? "Case Study" : "Guide"}
              <span className="text-white/25"> · </span>
              {resource.readingTime} read
            </span>
            <time dateTime={resource.date}>{formatResourceDate(resource.date)}</time>
          </div>
        </div>
      </article>
    </Link>
  );
}
