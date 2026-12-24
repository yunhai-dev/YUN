"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { TextAlignStart } from "lucide-react";
import type { TableOfContents as TocItem } from "@/lib/markdown";
import { cn } from "@/lib/utils";

interface FlatTocItem extends TocItem {
  depth: number;
}

type TrackPosition = [top: number, bottom: number, x: number];

interface TocTrack {
  d: string;
  width: number;
  height: number;
  positions: TrackPosition[];
  lineLengths: [number, number][];
}

function TocTree({ headings }: { headings: TocItem[] }) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const prevRangeRef = useRef<{ start: number; end: number } | null>(null);
  const directionRef = useRef(false);
  const [activeIds, setActiveIds] = useState<Set<string>>(() => new Set());
  const [track, setTrack] = useState<TocTrack | null>(null);
  const [dot, setDot] = useState({ distance: 0, opacity: 0 });

  const flatItems = useMemo(() => {
    const relevant = headings.filter((heading) => heading.level > 1);
    if (relevant.length === 0) return [];
    const minLevel = Math.min(...relevant.map((heading) => heading.level));
    return relevant.map<FlatTocItem>((heading) => ({
      ...heading,
      depth: Math.max(0, heading.level - minLevel),
    }));
  }, [headings]);

  useEffect(() => {
    if (flatItems.length === 0) return;
    const intersecting = new Map<string, boolean>();
    let observer: IntersectionObserver | null = null;
    const frame = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = entry.target.id;
            if (id) intersecting.set(id, entry.isIntersecting);
          }
          const next = new Set<string>();
          for (const item of flatItems) {
            if (intersecting.get(item.id)) next.add(item.id);
          }
          if (next.size === 0) {
            let fallbackId: string | undefined;
            for (const item of flatItems) {
              const element = document.getElementById(item.id);
              if (element && element.getBoundingClientRect().top <= 120) fallbackId = item.id;
            }
            const fallback = fallbackId ?? flatItems[0]?.id;
            if (fallback) next.add(fallback);
          }
          setActiveIds(next);
        },
        { threshold: 0.9 },
      );
      for (const item of flatItems) {
        const element = document.getElementById(item.id);
        if (element) observer?.observe(element);
      }
    });

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [flatItems]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || flatItems.length === 0) return;
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const anchors = Array.from(list.querySelectorAll<HTMLAnchorElement>("[data-toc-anchor]"));
      const positions: TrackPosition[] = [];
      let width = 0;
      let height = 0;
      let d = "";
      for (let index = 0; index < anchors.length; index++) {
        const anchor = anchors[index];
        const style = getComputedStyle(anchor);
        const depth = Math.min(Number(anchor.dataset.depth ?? 0), 2);
        const x = 8.5 + depth * 8;
        const top = anchor.offsetTop + parseFloat(style.paddingTop);
        const bottom = anchor.offsetTop + anchor.clientHeight - parseFloat(style.paddingBottom);
        width = Math.max(width, x + 8);
        height = Math.max(height, bottom);
        if (index === 0) {
          d += ` M${x} ${top} L${x} ${bottom}`;
        } else {
          const [, prevBottom, prevX] = positions[index - 1];
          d += ` C ${prevX} ${top - 4} ${x} ${prevBottom + 4} ${x} ${top} L${x} ${bottom}`;
        }
        positions.push([top, bottom, x]);
      }
      const lineLengths: [number, number][] = [];
      if (positions.length > 0) {
        const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
        probe.setAttribute("d", d);
        const total = probe.getTotalLength();
        for (let index = 0; index < positions.length; index++) {
          const [top, bottom] = positions[index];
          const previousEnd = index > 0 ? lineLengths[index - 1][1] : 0;
          let distance = index > 0 ? previousEnd + (top - positions[index - 1][1]) : top;
          while (distance < total && probe.getPointAtLength(distance).y < top) distance++;
          lineLengths.push([distance, distance + bottom - top]);
        }
      }
      setTrack({ d, width, height, positions, lineLengths });
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(list);
    const frame = requestAnimationFrame(measure);
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, [flatItems]);

  const activeIndexes: number[] = [];
  flatItems.forEach((item, index) => {
    if (activeIds.has(item.id)) activeIndexes.push(index);
  });
  const firstActiveIndex = activeIndexes[0];
  const lastActiveIndex = activeIndexes[activeIndexes.length - 1];

  useEffect(() => {
    const list = listRef.current;
    if (
      !list ||
      firstActiveIndex === undefined ||
      lastActiveIndex === undefined ||
      list.scrollHeight <= list.clientHeight + 1
    ) {
      return;
    }
    const anchors = Array.from(list.querySelectorAll<HTMLElement>("[data-toc-anchor]"));
    const first = anchors[firstActiveIndex];
    const last = anchors[lastActiveIndex];
    if (!first || !last) return;

    const margin = 24;
    const bounds = list.getBoundingClientRect();
    const firstRect = first.getBoundingClientRect();
    const lastRect = last.getBoundingClientRect();
    const fullyVisible =
      firstRect.top >= bounds.top + margin && lastRect.bottom <= bounds.bottom - margin;
    if (fullyVisible) return;

    const rangeTop = first.offsetTop;
    const rangeBottom = last.offsetTop + last.offsetHeight;
    const rangeHeight = rangeBottom - rangeTop;
    const target =
      rangeHeight <= list.clientHeight - margin * 2
        ? rangeTop - (list.clientHeight - rangeHeight) / 2
        : rangeTop - margin;
    const clamped = Math.max(0, Math.min(target, list.scrollHeight - list.clientHeight));
    if (Math.abs(clamped - list.scrollTop) < 1) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ top: clamped, behavior: reduceMotion ? "auto" : "smooth" });
  }, [flatItems, firstActiveIndex, lastActiveIndex]);

  useEffect(() => {
    if (
      !track ||
      firstActiveIndex === undefined ||
      lastActiveIndex === undefined ||
      !track.lineLengths[firstActiveIndex] ||
      !track.lineLengths[lastActiveIndex]
    ) {
      setDot((previous) => (previous.opacity === 0 ? previous : { ...previous, opacity: 0 }));
      return;
    }
    const previous = prevRangeRef.current;
    const isUp = previous
      ? previous.start > firstActiveIndex ||
        previous.end > lastActiveIndex ||
        (previous.start === firstActiveIndex &&
          previous.end === lastActiveIndex &&
          directionRef.current)
      : false;
    directionRef.current = isUp;
    prevRangeRef.current = { start: firstActiveIndex, end: lastActiveIndex };
    const distance = isUp
      ? track.lineLengths[firstActiveIndex][0]
      : track.lineLengths[lastActiveIndex][1];
    setDot({ distance, opacity: 1 });
  }, [track, firstActiveIndex, lastActiveIndex]);

  if (flatItems.length === 0) return null;

  const showOverlay =
    track &&
    firstActiveIndex !== undefined &&
    lastActiveIndex !== undefined &&
    track.positions[firstActiveIndex] &&
    track.positions[lastActiveIndex];
  const clipTop = showOverlay ? track.positions[firstActiveIndex][0] : 0;
  const clipBottom = showOverlay ? track.positions[lastActiveIndex][1] : 0;

  return (
    <div ref={listRef} className="docs-toc-list">
      {flatItems.map((item, index) => {
        const depth = Math.min(item.depth, 2);
        const prevDepth = index === 0 ? depth : Math.min(flatItems[index - 1].depth, 2);
        const nextDepth =
          index === flatItems.length - 1 ? depth : Math.min(flatItems[index + 1].depth, 2);
        const x = 8.5 + depth * 8;
        const prevX = 8.5 + prevDepth * 8;
        const nextX = 8.5 + nextDepth * 8;
        const railWidth = Math.max(prevX, x) + 9;
        const isActive = activeIds.has(item.id);

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-toc-anchor
            data-depth={depth}
            data-active={isActive ? "true" : "false"}
            className={cn(
              "docs-toc-link",
              index === 0 && "is-first",
              index === flatItems.length - 1 && "is-last",
              isActive && "is-active",
            )}
            style={{ paddingInlineStart: `${depth === 0 ? 20 : depth === 1 ? 32 : 44}px` }}
            title={item.title}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={cn("docs-toc-rail", x !== nextX && "docs-toc-rail--short")}
              style={{ width: `${railWidth}px` }}
              aria-hidden="true"
            >
              {prevX !== x && <path d={`M ${prevX} 0 C ${prevX} 8 ${x} 4 ${x} 12`} />}
              <line x1={x} y1={prevX === x ? 6 : 12} x2={x} y2="100%" />
            </svg>
            <span className="docs-toc-text">{item.title}</span>
          </a>
        );
      })}
      {showOverlay && (
        <div
          className="docs-toc-overlay"
          aria-hidden="true"
          style={{
            width: `${track.width}px`,
            height: `${track.height}px`,
            clipPath: `polygon(0 ${clipTop}px, 100% ${clipTop}px, 100% ${clipBottom}px, 0 ${clipBottom}px)`,
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="docs-toc-overlay-svg"
            width={track.width}
            height={track.height}
            viewBox={`0 0 ${track.width} ${track.height}`}
          >
            <path d={track.d} />
          </svg>
        </div>
      )}
      {showOverlay && dot.opacity > 0 && (
        <span
          className="docs-toc-thumb"
          aria-hidden="true"
          style={
            {
              offsetPath: `path("${track.d}")`,
              offsetDistance: `${dot.distance}px`,
              opacity: dot.opacity,
            } as CSSProperties
          }
        />
      )}
    </div>
  );
}

export function TocContent({ headings }: { headings: TocItem[] }) {
  const hasHeadings = headings.some((heading) => heading.level > 1);
  if (!hasHeadings) return null;
  return (
    <div className="docs-toc-content">
      <div className="docs-toc-head">
        <TextAlignStart className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
        <span>本页目录</span>
      </div>
      <TocTree headings={headings} />
    </div>
  );
}

export function TableOfContents({
  headings,
  className,
}: {
  headings: TocItem[];
  className?: string;
}) {
  if (!headings.some((heading) => heading.level > 1)) return null;
  return (
    <div className={className}>
      <div className="docs-toc-sticky">
        <nav className="docs-toc-nav" aria-label="本页目录">
          <TocContent headings={headings} />
        </nav>
      </div>
    </div>
  );
}
