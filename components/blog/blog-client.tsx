"use client";
import { useEffect, useRef, useState } from "react";
import MarkdownView from "@/components/blog/markdown-view";

const BlogClient = ({ content }: { content: string }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleCopyClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest(".copy-btn") as HTMLElement | null;
      if (!btn) return;
      const code = decodeURIComponent(btn.getAttribute("data-code") || "");
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          if (timerRef.current) window.clearTimeout(timerRef.current);
          timerRef.current = window.setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard access can be denied by the browser; keep reading uninterrupted.
        }
      };
      void copy();
    };
    window.addEventListener("click", handleCopyClick);
    return () => {
      window.removeEventListener("click", handleCopyClick);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <>
      <MarkdownView contentHtml={content} />
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 rounded-full border border-border bg-card px-4 py-2 text-sm text-card-foreground shadow-lg transition-all duration-200 ${
          copied ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        代码已复制
      </div>
    </>
  );
};

export default BlogClient;
