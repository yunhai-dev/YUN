"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, List, Menu, TextAlignStart, X } from "lucide-react";
import type { TableOfContents as TocItem } from "@/lib/markdown";
import type { DocItem } from "@/types/docs";
import BlogClient from "@/components/blog/blog-client";
import { cn } from "@/lib/utils";

interface DocsClientProps {
  allDocs: DocItem[];
  currentSlug: string;
  contentHtml: string;
  headings: TocItem[];
  title: string;
}

function DocNavItem({ doc, currentSlug }: { doc: DocItem; currentSlug: string }) {
  const isActive = doc.slug === currentSlug;
  const hasChildren = !!doc.items?.length;
  const shouldBeOpen = currentSlug.startsWith(doc.slug);
  const [open, setOpen] = useState(shouldBeOpen);

  useEffect(() => {
    if (shouldBeOpen) setOpen(true);
  }, [shouldBeOpen]);

  if (hasChildren) {
    return (
      <li className="docs-nav-item">
        <button
          type="button"
          className="docs-nav-row"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          <span className="min-w-0 flex-1 truncate text-left">{doc.title}</span>
          {open ? (
            <ChevronDown className="h-4 w-4 shrink-0" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0" />
          )}
        </button>
        {open && (
          <div className="docs-nav-children">
            <DocNavList docs={doc.items ?? []} currentSlug={currentSlug} />
          </div>
        )}
      </li>
    );
  }

  return (
    <li className="docs-nav-item">
      <Link
        href={`/docs/${doc.slug}`}
        className={cn("docs-nav-row", isActive && "is-active")}
        aria-current={isActive ? "page" : undefined}
      >
        <span className="min-w-0 flex-1 truncate">{doc.title}</span>
      </Link>
    </li>
  );
}

function DocNavList({ docs, currentSlug }: { docs: DocItem[]; currentSlug: string }) {
  return (
    <ul className="docs-nav-list">
      {docs.map((doc) => (
        <DocNavItem key={doc.slug} doc={doc} currentSlug={currentSlug} />
      ))}
    </ul>
  );
}

export function DocNavigation({
  docs,
  currentSlug,
  className,
}: {
  docs: DocItem[];
  currentSlug: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="docs-sidebar-sticky">
        <nav className="docs-sidebar-nav" aria-label="文档导航">
          <DocNavList docs={docs} currentSlug={currentSlug} />
        </nav>
      </div>
    </div>
  );
}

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

function TocContent({ headings }: { headings: TocItem[] }) {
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

function TableOfContents({ headings, className }: { headings: TocItem[]; className?: string }) {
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

function MobileNavigation({
  isOpen,
  onClose,
  docs,
  currentSlug,
}: {
  isOpen: boolean;
  onClose: () => void;
  docs: DocItem[];
  currentSlug: string;
}) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] bg-black/25 backdrop-blur-xs transition-opacity duration-200 lg:hidden",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={onClose}
    >
      <div
        className={cn(
          "reading-portal fixed left-0 top-0 h-full w-64 border-r border-border bg-card shadow-xl transition-transform duration-200",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="docs-icon-button absolute right-3 top-3"
          aria-label="关闭文档导航"
        >
          <X className="h-5 w-5" />
        </button>
        {isOpen && (
          <nav className="docs-mobile-nav" aria-label="文档导航">
            <DocNavList docs={docs} currentSlug={currentSlug} />
          </nav>
        )}
      </div>
    </div>
  );
}

function MobileTOC({
  isOpen,
  onClose,
  headings,
}: {
  isOpen: boolean;
  onClose: () => void;
  headings: TocItem[];
}) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] bg-black/25 backdrop-blur-xs transition-opacity duration-200 lg:hidden",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={onClose}
    >
      <div
        className={cn(
          "reading-portal docs-mobile-toc fixed right-0 top-0 h-full w-72 overflow-y-auto border-l border-border bg-card px-5 pb-6 pt-16 shadow-xl transition-transform duration-200",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="docs-icon-button absolute right-3 top-3"
          aria-label="关闭目录"
        >
          <X className="h-5 w-5" />
        </button>
        {isOpen && <TocContent headings={headings} />}
      </div>
    </div>
  );
}

function MobileControls({
  onToggleSidebar,
  onToggleTOC,
  isSidebarOpen,
  isTocOpen,
}: {
  onToggleSidebar: () => void;
  onToggleTOC: () => void;
  isSidebarOpen: boolean;
  isTocOpen: boolean;
}) {
  return (
    <div className="fixed bottom-4 right-4 z-[55] flex flex-col gap-2 lg:hidden">
      <button
        type="button"
        onClick={onToggleTOC}
        className="docs-mobile-control"
        aria-label={isTocOpen ? "关闭目录" : "打开目录"}
      >
        {isTocOpen ? <X className="h-5 w-5" /> : <List className="h-5 w-5" />}
      </button>
      <button
        type="button"
        onClick={onToggleSidebar}
        className="docs-mobile-control"
        aria-label={isSidebarOpen ? "关闭文档导航" : "打开文档导航"}
      >
        {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  );
}

export function DocsClient({
  allDocs,
  title,
  currentSlug,
  contentHtml,
  headings,
}: DocsClientProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTocOpen, setIsTocOpen] = useState(false);

  return (
    <div className="reading-docs page-container">
      <div className="reading-docs-layout">
        <DocNavigation
          docs={allDocs}
          currentSlug={currentSlug}
          className="docs-sidebar hidden lg:block"
        />
        <MobileNavigation
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          docs={allDocs}
          currentSlug={currentSlug}
        />

        <article className="reading-article reading-docs-article min-w-0 flex-1">
          <h1 className="reading-docs-title font-serif-sc">{title}</h1>
          <div className="paper-divider my-8" />
          {contentHtml ? (
            <BlogClient content={contentHtml} />
          ) : (
            <div className="text-sm text-destructive">文档内容为空，请检查文档文件。</div>
          )}
        </article>

        <TableOfContents headings={headings} className="docs-toc hidden lg:block" />
        <MobileTOC isOpen={isTocOpen} onClose={() => setIsTocOpen(false)} headings={headings} />
      </div>
      <MobileControls
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        onToggleTOC={() => setIsTocOpen((prev) => !prev)}
        isSidebarOpen={isSidebarOpen}
        isTocOpen={isTocOpen}
      />
    </div>
  );
}
