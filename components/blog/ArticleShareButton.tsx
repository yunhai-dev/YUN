"use client";

import { useEffect, useRef, useState } from "react";

export function ArticleShareButton() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard permission can be denied; keep the control non-blocking.
    }
  };

  return (
    <button type="button" onClick={() => void handleCopy()} className="article-share-button">
      {copied ? "已复制链接" : "复制链接"}
    </button>
  );
}
