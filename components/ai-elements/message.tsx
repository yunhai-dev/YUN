"use client";

import { cn } from "@/lib/utils";
import type { BundledTheme } from "shiki";
import type { ComponentProps } from "react";
import { memo, useEffect, useMemo, useState } from "react";
import { Streamdown } from "streamdown";

type MessageResponseProps = ComponentProps<typeof Streamdown>;

const getIsLight = () =>
  typeof document !== "undefined" && document.documentElement.classList.contains("light");

export const MessageResponse = memo(
  ({ className, ...props }: MessageResponseProps) => {
    const [isLight, setIsLight] = useState<boolean>(false);

    useEffect(() => {
      setIsLight(getIsLight());
      const observer = new MutationObserver(() => setIsLight(getIsLight()));
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
      return () => observer.disconnect();
    }, []);

    const shikiTheme = useMemo<[BundledTheme, BundledTheme]>(
      () => (isLight ? ["one-light", "one-light"] : ["one-dark-pro", "one-dark-pro"]),
      [isLight],
    );

    return (
      <Streamdown
        className={cn(
          "w-full max-w-none prose prose-invert prose-sm sd-message",
          "prose-pre:rounded-lg prose-pre:border-0 prose-pre:shadow-none prose-pre:m-3",
          "prose-pre:bg-[hsl(var(--code-bg))] prose-pre:text-[13px] prose-pre:leading-6",
          "prose-code:font-mono prose-code:text-[13px]",
          "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
          className,
        )}
        shikiTheme={shikiTheme}
        {...props}
      />
    );
  },
  (prevProps, nextProps) => prevProps.children === nextProps.children,
);

MessageResponse.displayName = "MessageResponse";
