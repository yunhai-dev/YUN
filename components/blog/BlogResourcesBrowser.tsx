"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ResourceCard, type BlogResourceSummary } from "@/components/blog/ResourceCard";
import { CategoryFeatureCarousel } from "@/components/blog/CategoryFeatureCarousel";
import {
  BLOG_ARCHIVE_PAGE_SIZE,
  BLOG_FEATURED_POST_COUNT,
  getBlogArchivePageHref,
} from "@/lib/blog-pagination";

interface ClaudeResourcesBrowserProps {
  allPosts: BlogResourceSummary[];
  initialPage?: number;
  totalPages?: number;
}

const PAGE_SIZE = BLOG_ARCHIVE_PAGE_SIZE;
const TOP_CATEGORY_LIMIT = 12;
const MIN_CATEGORY_COUNT = 2;
export function BlogResourcesBrowser({
  allPosts,
  initialPage = 1,
  totalPages: staticTotalPages,
}: ClaudeResourcesBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [mounted, setMounted] = useState(false);
  const listTopRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!showFilters) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowFilters(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showFilters]);

  // Category filters derived from the frontmatter `category` field, ordered by usage.
  const allCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of allPosts) {
      for (const category of post.category.split(",")) {
        const trimmed = category.trim();
        if (trimmed) counts.set(trimmed, (counts.get(trimmed) || 0) + 1);
      }
    }
    const ranked = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))
      .map(([name, count]) => ({ name, count }));
    return {
      items: ranked.filter(({ count }) => count >= MIN_CATEGORY_COUNT).slice(0, TOP_CATEGORY_LIMIT),
      total: ranked.length,
    };
  }, [allPosts]);

  const carouselPosts = useMemo(() => allPosts.slice(0, BLOG_FEATURED_POST_COUNT), [allPosts]);
  const hasActiveFilter = !!activeCategory || !!searchQuery.trim();

  // Filtered list for grid. While filtering, the carousel is hidden so every match is reachable.
  const filteredPosts = useMemo(() => {
    if (!hasActiveFilter) return allPosts.slice(BLOG_FEATURED_POST_COUNT);
    const q = searchQuery.trim().toLowerCase();
    return allPosts.filter((post) => {
      if (activeCategory) {
        const categories = post.category
          .split(",")
          .map((category) => category.trim())
          .filter(Boolean);
        if (!categories.includes(activeCategory)) return false;
      }

      if (q) {
        const hay =
          `${post.title} ${post.excerpt || ""} ${post.category} ${(post.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [allPosts, activeCategory, searchQuery, hasActiveFilter]);

  const totalPages = hasActiveFilter
    ? Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE))
    : (staticTotalPages ?? Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE)));
  const safePage = hasActiveFilter ? Math.min(currentPage, totalPages) : initialPage;
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pagedPosts = filteredPosts.slice(pageStart, pageStart + PAGE_SIZE);
  const pageItems: Array<number | "ellipsis-start" | "ellipsis-end"> = [];
  if (totalPages <= 7) {
    for (let page = 1; page <= totalPages; page += 1) pageItems.push(page);
  } else if (safePage <= 4) {
    pageItems.push(1, 2, 3, 4, 5, "ellipsis-end", totalPages);
  } else if (safePage >= totalPages - 3) {
    pageItems.push(
      1,
      "ellipsis-start",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    );
  } else {
    pageItems.push(
      1,
      "ellipsis-start",
      safePage - 1,
      safePage,
      safePage + 1,
      "ellipsis-end",
      totalPages,
    );
  }

  const goToPage = (page: number) => {
    const nextPage = Math.min(Math.max(1, page), totalPages);
    if (nextPage === safePage) return;
    setCurrentPage(nextPage);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      listTopRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <section className="reading-browser">
      <div className="page-container">
        {initialPage === 1 && !hasActiveFilter && <CategoryFeatureCarousel posts={carouselPosts} />}

        <h1 className="reading-section-title">
          {initialPage === 1 ? "技术博客：AI 应用与全栈开发" : `技术博客文章第 ${initialPage} 页`}
        </h1>
        <div ref={listTopRef} className="reading-section-head">
          <div>
            <p className="reading-section-label">Archive</p>
            <h2 className="reading-section-title">全部文章</h2>
          </div>
          <div className="reading-toolbar">
            <div className="relative min-w-0 flex-1 sm:w-72 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="搜索标题、摘要、分类或关键词…"
                aria-label="搜索文章"
                className="paper-input h-10 pl-9 pr-8 text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="清空搜索"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              aria-expanded={showFilters}
              onClick={() => setShowFilters(true)}
              className={cn(
                "paper-button inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 px-3.5 text-sm font-medium",
                showFilters || activeCategory ? "paper-button--active" : "",
              )}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>筛选</span>
              {activeCategory && (
                <span className="rounded-full bg-primary/20 px-1.5 py-0.5 text-xs text-[#4b55c5]">
                  1
                </span>
              )}
            </button>
          </div>
        </div>

        <p className="mb-6 text-xs tabular-nums text-muted-foreground">
          {filteredPosts.length > 0
            ? `第 ${safePage} / ${totalPages} 页 · 共 ${filteredPosts.length} 篇文章`
            : "共 0 篇文章"}
        </p>

        {/* Uniform resource grid */}
        {pagedPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {pagedPosts.map((post, idx) => (
              <ResourceCard key={post.slug} post={post} accentIndex={pageStart + idx} />
            ))}
          </div>
        ) : (
          <div className="paper-well py-16 text-center">
            <p className="mb-3 text-sm text-muted-foreground">没有找到匹配的文章。</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory(null);
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="cursor-pointer text-sm text-foreground hover:underline"
            >
              清除筛选条件
            </button>
          </div>
        )}

        {/* Tag Filter Drawer */}
        {mounted &&
          createPortal(
            <div
              className={cn(
                "reading-portal fixed inset-0 z-[60]",
                showFilters ? "" : "pointer-events-none",
              )}
              aria-hidden={!showFilters}
              inert={!showFilters}
            >
              <div
                aria-hidden="true"
                onClick={() => setShowFilters(false)}
                className={cn(
                  "absolute inset-0 bg-[#111318]/25 transition-opacity duration-300",
                  showFilters ? "opacity-100" : "opacity-0",
                )}
              />
              <aside
                role="dialog"
                aria-modal="true"
                aria-label="分类筛选"
                className={cn(
                  "absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-card transition-transform duration-300 ease-out",
                  showFilters ? "translate-x-0" : "translate-x-full",
                )}
              >
                <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">分类筛选</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      展示常用分类（共 {allCategories.total} 个），也可在搜索框直接搜索
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    aria-label="关闭分类筛选"
                    className="shrink-0 cursor-pointer rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {allCategories.items.map(({ name, count }) => {
                      const selected = activeCategory === name;
                      return (
                        <button
                          key={name}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setActiveCategory(selected ? null : name);
                            setCurrentPage(1);
                          }}
                          className={cn(
                            "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors",
                            selected
                              ? "border-transparent bg-foreground text-background"
                              : "border-border bg-muted text-muted-foreground hover:border-white/20 hover:text-foreground",
                          )}
                        >
                          {name}
                          <span className="ml-1.5 tabular-nums opacity-60">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-border px-5 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory(null);
                      setCurrentPage(1);
                    }}
                    disabled={!activeCategory}
                    className="h-10 shrink-0 cursor-pointer rounded-lg border border-border px-4 text-sm text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    重置
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="h-10 flex-1 cursor-pointer rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    查看 {hasActiveFilter ? filteredPosts.length : allPosts.length} 篇文章
                  </button>
                </div>
              </aside>
            </div>,
            document.body,
          )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="blog-pagination" aria-label="文章分页">
            {hasActiveFilter || safePage <= 1 ? (
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage <= 1}
                aria-label="上一页"
                className="blog-page-btn"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">上一页</span>
              </button>
            ) : (
              <Link
                href={getBlogArchivePageHref(safePage - 1)}
                aria-label="上一页"
                className="blog-page-btn"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">上一页</span>
              </Link>
            )}

            <div className="blog-pagination-pages">
              {pageItems.map((item) => {
                if (typeof item === "string") {
                  return (
                    <span key={item} className="blog-page-ellipsis" aria-hidden="true">
                      …
                    </span>
                  );
                }
                const active = item === safePage;
                return hasActiveFilter ? (
                  <button
                    key={item}
                    type="button"
                    onClick={() => goToPage(item)}
                    aria-label={`第 ${item} 页`}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "blog-page-btn blog-page-number",
                      active && "blog-page-btn--active",
                    )}
                  >
                    {item}
                  </button>
                ) : (
                  <Link
                    key={item}
                    href={getBlogArchivePageHref(item)}
                    aria-label={`第 ${item} 页`}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "blog-page-btn blog-page-number",
                      active && "blog-page-btn--active",
                    )}
                  >
                    {item}
                  </Link>
                );
              })}
            </div>

            <span className="blog-pagination-compact tabular-nums" aria-live="polite">
              {safePage} / {totalPages}
            </span>

            {hasActiveFilter || safePage >= totalPages ? (
              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage >= totalPages}
                aria-label="下一页"
                className="blog-page-btn"
              >
                <span className="hidden sm:inline">下一页</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href={getBlogArchivePageHref(safePage + 1)}
                aria-label="下一页"
                className="blog-page-btn"
              >
                <span className="hidden sm:inline">下一页</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
