"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { DocItem } from "@/types/docs";
import { cn } from "@/lib/utils";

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

export function DocNavList({ docs, currentSlug }: { docs: DocItem[]; currentSlug: string }) {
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
