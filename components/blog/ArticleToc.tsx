"use client";

import { useEffect, useMemo, useState } from "react";
import type { TableOfContents } from "@/lib/markdown";
import { cn } from "@/lib/utils";

interface ArticleTocProps {
  headings: TableOfContents[];
}

export function ArticleToc({ headings }: ArticleTocProps) {
  const items = useMemo(() => headings.filter((heading) => heading.level === 2), [headings]);
  const [activeId, setActiveId] = useState("");
  const visibleId = items.some((heading) => heading.id === activeId) ? activeId : items[0]?.id;

  useEffect(() => {
    const targets = items
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -68% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="article-toc" aria-label="目录">
      <p className="article-toc-label">目录</p>
      <ol className="article-toc-list">
        {items.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={() => setActiveId(heading.id)}
              className={cn("article-toc-link", visibleId === heading.id && "is-active")}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
