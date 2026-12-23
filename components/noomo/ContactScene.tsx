"use client";

import { useEffect, useState, type ReactNode } from "react";
import styled from "styled-components";
import { useNoomoStore } from "@/hooks/use-noomo-store";
import { noomoStore } from "@/lib/noomo/store";

const PageRoot = styled.div<{ $visible: boolean }>`
  min-height: 100vh;
  position: relative;
  z-index: 1000;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 0.5s cubic-bezier(0.65, 0.05, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export function ContactScene({
  page,
  children,
}: {
  page: "about" | "contacts";
  children: ReactNode;
}) {
  const { mobileMenuOpen } = useNoomoStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    noomoStore.setCurrentPage(page);
    noomoStore.setCursorHover(false);
    noomoStore.setCursorHoverCase(false, "");
    noomoStore.setCursorTextState(false);
    noomoStore.setIceTransition(0);
    noomoStore.setVideoTransition(0);
    noomoStore.setVideoElement(null);
    noomoStore.setContactTransition(1);
    noomoStore.setCursorTransition(1);
    noomoStore.setSectionColor("dark");
    const timer = window.setTimeout(() => setVisible(true), 0);
    return () => window.clearTimeout(timer);
  }, [page]);

  return (
    <PageRoot
      as={page === "about" ? "main" : "div"}
      $visible={visible && !mobileMenuOpen}
      inert={mobileMenuOpen}
    >
      {children}
    </PageRoot>
  );
}
