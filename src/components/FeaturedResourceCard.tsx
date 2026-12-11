import Image from "next/image";
import Link from "next/link";
import type { Resource } from "@/lib/resources";
import { RESOURCE_BRAND_COVER, formatResourceDate } from "@/lib/resources";
import { ResourceBrandLockup } from "./ResourceBrandLockup";

/**
 * Featured resource card — the same full-bleed brand cover and frosted
 * bottom band as `ResourceCard`, larger, with the lockup at md size.
 * The slot is the newest article, not a frontmatter flag.
 */
export function FeaturedResourceCard({ resource }: { resource: Resource }) {
  const cover = resource.coverImage || RESOURCE_BRAND_COVER;

  return (
    <Link href={`/resources/${resource.slug}`} data-fade className="group block h-full">
      <article className="border-line relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-2xl border shadow-[0_12px_40px_-20px_rgba(31,36,40,0.45)] transition-all duration-300 hover:shadow-[0_20px_52px_-18px_rgba(31,36,40,0.38)] sm:min-h-[24rem] lg:min-h-[28rem]">
        <Image
          src={cover}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[70%]"
          style={{
            background:
              "linear-gradient(to top, rgba(18, 22, 28, 0.55) 0%, rgba(18, 22, 28, 0.22) 45%, transparent 100%)",
          }}
          aria-hidden
        />

        <div
          className="relative z-10 mt-auto w-full border-t border-white/10 bg-white/[0.07] px-5 pt-8 pb-5 sm:px-8 sm:pt-10 sm:pb-7 lg:px-10 lg:pb-8"
          style={{
            WebkitBackdropFilter: "blur(22px) saturate(1.35)",
            backdropFilter: "blur(22px) saturate(1.35)",
          }}
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <ResourceBrandLockup size="md" />
            <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white/65 uppercase">
              {resource.contentType === "case-study" ? "Case Study" : "Guide"}
            </span>
          </div>

          <h2 className="mb-2 max-w-3xl text-2xl leading-[1.15] font-bold tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
            {resource.title}
          </h2>
          <p className="mb-5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:line-clamp-3 sm:text-base">
            {resource.dek}
          </p>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-[11px] text-white/55 sm:text-xs">
            <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
              <span className="truncate">{resource.author}</span>
              <span className="hidden text-white/25 sm:inline" aria-hidden>
                &middot;
              </span>
              <span>{resource.readingTime} read</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <time dateTime={resource.date}>{formatResourceDate(resource.date)}</time>
              <span className="text-white/80 transition-transform duration-150 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
