"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { storageHost } from "@/lib/site";

export interface BlogResourceSummary {
  slug: string;
  title: string;
  category: string;
  lastEdited?: string;
  excerpt?: string;
  imageUrl?: string;
  tags: string[];
  readingTime?: string;
}

interface ResourceCardProps {
  post: BlogResourceSummary;
  href?: string;
  featured?: boolean;
  className?: string;
  accentIndex?: number;
  inCarousel?: boolean;
}

function cleanExcerpt(raw?: string): string {
  if (!raw) return "";
  return raw
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function ResourceCard({
  post,
  href = `/blog/${post.slug}`,
  featured = false,
  className,
  accentIndex = 0,
  inCarousel = false,
}: ResourceCardProps) {
  const categories = Array.from(
    new Set(
      post.category
        .split(",")
        .map((category) => category.trim())
        .filter(Boolean),
    ),
  );
  const primaryCat = categories[0] || "文章";
  const displayTags = categories.slice(1, 3);

  const summary = cleanExcerpt(post.excerpt);
  const coverSrc = post.imageUrl || `${storageHost}/YUN Blog bg ${(accentIndex % 6) + 1}.svg`;

  return (
    <Link
      href={href}
      className={cn(
        "group paper-card relative flex flex-col overflow-hidden",
        featured ? "md:min-h-[300px]" : "min-h-[220px]",
        inCarousel && "h-full",
        className,
      )}
    >
      {featured ? (
        <div className="grid flex-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="flex min-w-0 flex-col p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 text-xs">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex shrink-0 items-center rounded-full border border-[#4f5bd5]/25 bg-[#4f5bd5]/8 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#4b55c5]">
                  最新
                </span>
                <span className="truncate text-muted-foreground">{primaryCat}</span>
              </div>
              {post.lastEdited && (
                <time className="shrink-0 tabular-nums text-muted-foreground">
                  {post.lastEdited}
                </time>
              )}
            </div>

            <h3 className="mt-5 line-clamp-2 text-balance text-2xl font-semibold leading-[1.22] tracking-[-0.035em] text-foreground sm:text-3xl">
              {post.title}
            </h3>

            {summary && (
              <p className="mt-3 line-clamp-4 max-w-2xl text-[15px] leading-7 text-muted-foreground">
                {summary}
              </p>
            )}

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                {displayTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {post.readingTime && (
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {post.readingTime}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#4f5bd5]">
                  阅读文章 <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </div>

          <div className="relative hidden min-h-[260px] overflow-hidden border-l border-border md:block">
            <img
              src={coverSrc}
              alt={post.title}
              loading={inCarousel ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-transparent" />
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="truncate text-[11px] font-medium uppercase tracking-[0.14em] text-[#4f5bd5]">
              {primaryCat}
            </span>
            {post.lastEdited && (
              <time className="shrink-0 tabular-nums text-[11px] text-muted-foreground">
                {post.lastEdited}
              </time>
            )}
          </div>

          <h3 className="mt-4 line-clamp-2 text-balance text-[17px] font-semibold leading-[1.4] tracking-[-0.02em] text-foreground transition-colors group-hover:text-[#4f5bd5]">
            {post.title}
          </h3>

          {summary && (
            <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-6 text-muted-foreground">
              {summary}
            </p>
          )}

          {(displayTags.length > 0 || post.readingTime) && (
            <div className="mt-auto flex items-end justify-between gap-3 pt-5">
              <div className="flex min-w-0 flex-wrap gap-1.5">
                {displayTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {post.readingTime && (
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground/80">
                  {post.readingTime}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </Link>
  );
}
