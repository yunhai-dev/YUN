"use client";
import { useEffect, useRef } from "react";
import "highlight.js/styles/github.css";

const MarkdownView = ({ contentHtml }: { contentHtml: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (container.querySelector("terminal-player")) {
      void import("./terminal-player-element").catch((error) => {
        console.error("[markdown-view] terminal player load failed:", error);
      });
    }
    const nodes = Array.from(
      container.querySelectorAll<HTMLElement>(".mermaid:not([data-processed])"),
    );
    if (nodes.length === 0) return;

    let cancelled = false;

    void import("mermaid")
      .then(({ default: mermaid }) => {
        if (cancelled) return;
        mermaid.initialize({
          startOnLoad: false,
          theme: "default",
          securityLevel: "loose",
        });
        return mermaid.run({ nodes });
      })
      .catch((error) => {
        console.error("[markdown-view] mermaid render failed:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [contentHtml]);

  const baseClasses = `prose max-w-none prose-headings:scroll-mt-32
          prose-pre:border prose-pre:rounded-lg
          prose-code:font-mono prose-code:rounded-md prose-code:px-1 prose-code:py-0.5
          prose-pre:p-0! [&_pre]:overflow-x-auto [&_pre]:p-4 [&_pre_code]:font-mono [&_pre_code_*]:font-mono`;
  const themeClasses =
    "prose-pre:bg-[#f8f9fb] prose-pre:border-[#e4e7ee] prose-code:text-[#1f2328] prose-code:bg-[#eef0f4] [&_pre]:bg-[#f8f9fb] [&_:not(pre)>code]:bg-[#eef0f4] [&_.hljs]:bg-[#f8f9fb]!";

  return (
    <div
      ref={containerRef}
      className={`${baseClasses} ${themeClasses}`}
      dangerouslySetInnerHTML={{ __html: contentHtml }}
      suppressHydrationWarning
    />
  );
};

export default MarkdownView;
