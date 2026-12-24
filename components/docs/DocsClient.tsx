"use client";

import { useState } from "react";
import type { TableOfContents as TocItem } from "@/lib/markdown";
import type { DocItem } from "@/types/docs";
import BlogClient from "@/components/blog/BlogClient";
import { DocNavigation } from "./DocNavigation";
import { TableOfContents } from "./TableOfContents";
import { MobileControls, MobileNavigation, MobileTOC } from "./DocsMobilePanels";

interface DocsClientProps {
  allDocs: DocItem[];
  currentSlug: string;
  contentHtml: string;
  headings: TocItem[];
  title: string;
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
