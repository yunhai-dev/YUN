"use client";

import { Fragment, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ResourceCard, type BlogResourceSummary } from "@/components/blog/ResourceCard";

interface CategoryFeatureCarouselProps {
  posts: BlogResourceSummary[];
}

const SPINE_COLORS = ["#d97757", "#629987", "#827dbd", "#87867f", "#c9a37a"];

function ShelfLines({
  lean = "1.5deg",
  edge = false,
  end = false,
}: {
  lean?: string;
  edge?: boolean;
  end?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("shelf-lines", edge && "shelf-lines--edge", end && "shelf-lines--end")}
      style={{ "--lean": lean } as CSSProperties}
    >
      <span />
      <span />
      <span />
    </div>
  );
}

export function CategoryFeatureCarousel({ posts }: CategoryFeatureCarouselProps) {
  const items = posts.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const [switched, setSwitched] = useState(false);

  if (items.length === 0) return null;

  const selectIndex = (index: number) => {
    setSwitched(true);
    setActiveIndex(index);
  };
  const goPrev = () => selectIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => selectIndex((activeIndex + 1) % items.length);

  return (
    <section aria-roledescription="carousel" aria-label="最新文章" className="mt-2">
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
        最新文章
      </p>

      {/* Desktop shelf: five slots, inactive books stay as colored spines. */}
      <div className="carousel-shelf" data-switched={switched ? "" : undefined}>
        <ShelfLines edge lean="-1.5deg" />
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const lean = idx % 2 === 0 ? "-1.5deg" : "1.5deg";
          return (
            <Fragment key={item.slug}>
              <div
                className={cn("carousel-slot", isActive && "carousel-slot--active")}
                style={
                  { "--spine-color": SPINE_COLORS[idx % SPINE_COLORS.length] } as CSSProperties
                }
              >
                <button
                  type="button"
                  onClick={() => selectIndex(idx)}
                  aria-label={`查看最新文章 ${idx + 1}：${item.title}`}
                  className="carousel-spine"
                />
                <div className="carousel-card" inert={!isActive ? true : undefined}>
                  <ResourceCard post={item} featured inCarousel accentIndex={idx} />
                </div>
              </div>
              {idx < items.length - 1 && <ShelfLines lean={lean} />}
            </Fragment>
          );
        })}
        <ShelfLines edge end lean="1.5deg" />
      </div>

      {/* Below the shelf breakpoint only the active card is shown. */}
      <div className="carousel-mobile">
        <ResourceCard post={items[activeIndex]} featured inCarousel accentIndex={activeIndex} />
      </div>

      {items.length > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="上一篇最新文章"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-white/20 hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-center gap-2">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`切换到第 ${idx + 1} 篇最新文章`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    isActive
                      ? "w-6 bg-foreground/75"
                      : "w-2 bg-border hover:bg-muted-foreground/50",
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="下一篇最新文章"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-white/20 hover:bg-muted hover:text-foreground"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
