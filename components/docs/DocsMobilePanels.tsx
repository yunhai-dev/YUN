"use client";

import { List, Menu, X } from "lucide-react";
import type { DocItem } from "@/types/docs";
import type { TableOfContents as TocItem } from "@/lib/markdown";
import { cn } from "@/lib/utils";
import { DocNavList } from "./DocNavigation";
import { TocContent } from "./TableOfContents";

export function MobileNavigation({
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

export function MobileTOC({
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

export function MobileControls({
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
