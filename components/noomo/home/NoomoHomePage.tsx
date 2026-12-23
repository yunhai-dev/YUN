"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styled from "styled-components";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { vhToPx } from "@/lib/noomo/viewport";
import { noomoStore } from "@/lib/noomo/store";
import { useNoomoStore } from "@/hooks/use-noomo-store";
import { NoomoHomeHero, NoomoScrollToExploreHint } from "./NoomoHomeHero";
import { NoomoAnimatedTexts } from "./NoomoAnimatedTexts";
import { NoomoFooter } from "./NoomoFooter";

const HomeRoot = styled.div<{ $totalScrollLength: number }>`
  position: relative;
  height: calc(var(--app-vh, 1vh) * ${({ $totalScrollLength }) => $totalScrollLength + 100});
`;

export const NoomoHomePage: React.FC = () => {
  const state = useNoomoStore();
  const [hintVisible, setHintVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pageMountedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalScrollLength = state.scrollSections.reduce((acc, s) => acc + s.scrollLength, 0);

  useEffect(() => {
    pageMountedRef.current = true;
    const { scrollCrutch, iceTransition, contactTransition } = noomoStore.getSnapshot();
    noomoStore.setCurrentPage("home");
    noomoStore.setCursorTransition(0);
    if (noomoStore.getSnapshot().mobileMenuOpen) noomoStore.setMobileMenuOpen(false);

    noomoStore.setVideoTransition(0);
    noomoStore.setVideoElement(null);
    noomoStore.setCursorHover(false);
    noomoStore.setCursorHoverCase(false, "");
    noomoStore.setCursorTextState(false);

    // History navigation bypasses the animated return and must clear case frost directly.
    let dissolveIce: gsap.core.Tween | undefined;
    if (scrollCrutch) {
      const obj = { iceValue: iceTransition };
      dissolveIce = gsap.to(obj, {
        iceValue: 0,
        duration: 1.5,
        onUpdate: () => noomoStore.setIceTransition(obj.iceValue),
        onComplete: () => noomoStore.setScrollCrutch(false),
      });
    } else {
      noomoStore.setIceTransition(0);
    }

    let dissolveContact: gsap.core.Tween | undefined;
    if (contactTransition > 0) {
      const contactObj = { val: contactTransition };
      dissolveContact = gsap.to(contactObj, {
        val: 0,
        duration: 0.9,
        ease: "power2.out",
        onUpdate: () => noomoStore.setContactTransition(contactObj.val),
      });
    }

    // Light <-> Dark theme transition trigger at section 9
    let themeOffset = 0;
    const sections = noomoStore.getSnapshot().scrollSections;
    for (let i = 0; i <= 9; i++) {
      themeOffset += sections[i]?.scrollLength || 0;
    }

    const stTheme = ScrollTrigger.create({
      trigger: "body",
      start: () => `top+=${vhToPx(themeOffset + 80)} top`,
      end: () => `top+=${vhToPx(themeOffset + 120)} top`,
      onEnter: () => {
        if (noomoStore.getSnapshot().currentPage === "home") {
          noomoStore.setSectionColor("dark");
        }
      },
      onLeaveBack: () => {
        if (noomoStore.getSnapshot().currentPage === "home") {
          noomoStore.setSectionColor("light");
        }
      },
    });

    // Fire section trigger near end of crystal gallery (section 17+)
    let fireOffset = 0;
    for (let i = 0; i <= 16; i++) {
      fireOffset += sections[i]?.scrollLength || 0;
    }
    const stFire = ScrollTrigger.create({
      trigger: "body",
      start: () => `top+=${vhToPx(fireOffset)} top`,
      end: "bottom bottom",
      onEnter: () => noomoStore.setFireSection(true),
      onLeaveBack: () => noomoStore.setFireSection(false),
    });

    const refreshTimers = [0, 120, 700].map((delay) =>
      window.setTimeout(() => {
        const snap = noomoStore.getSnapshot();
        if (snap.currentPage !== "home") return;
        const scroll = snap.scroll;
        if (delay === 0) {
          // Refresh first so scrollTo clamps against the home page's height and resume uses
          // the new bounds (the scroll tracker still holds the case page's layout).
          ScrollTrigger.refresh();
          if (scrollCrutch) scroll?.scrollTo(noomoStore.getSnapshot().savedScrollTop, false);
          if (snap.sceneLoaded && !snap.mobileMenuOpen) scroll?.paused(false);
        }
        ScrollTrigger.refresh();
        ScrollTrigger.update();
        noomoStore.setSectionColor(stTheme.scroll() >= stTheme.start ? "dark" : "light");
        noomoStore.setFireSection(stFire.scroll() >= stFire.start);
      }, delay),
    );

    return () => {
      pageMountedRef.current = false;
      refreshTimers.forEach((t) => window.clearTimeout(t));
      dissolveIce?.kill();
      dissolveContact?.kill();
      if (dissolveIce) {
        // Defer so React StrictMode's dev-only remount keeps scrollCrutch for the second
        // effect pass; only a real unmount (mid-dissolve) interrupts the return animation.
        window.setTimeout(() => {
          if (!pageMountedRef.current && noomoStore.getSnapshot().scrollCrutch) {
            noomoStore.setScrollCrutch(false);
          }
        }, 0);
      }
      stTheme.kill();
      stFire.kill();
    };
  }, []);

  // Dismiss "Scroll to explore" hint on first scroll/touch/key
  useEffect(() => {
    if (!hintVisible) return;
    const hide = () => setHintVisible(false);
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", "Space"].includes(e.code)) {
        hide();
      }
    };
    window.addEventListener("wheel", hide, { passive: true, once: true });
    window.addEventListener("touchmove", hide, { passive: true, once: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", hide);
      window.removeEventListener("touchmove", hide);
      window.removeEventListener("keydown", onKey);
    };
  }, [hintVisible]);

  const overlayContent = (
    <div id="noomo-home-overlay">
      <NoomoHomeHero onStartByClick={() => setHintVisible(true)} />
      <NoomoAnimatedTexts />
      <NoomoScrollToExploreHint visible={hintVisible} />
      <NoomoFooter />
    </div>
  );

  return (
    <HomeRoot
      $totalScrollLength={totalScrollLength}
      onClick={() => {
        if (noomoStore.getSnapshot().cursorHoverCase) noomoStore.toCase();
      }}
    >
      {mounted ? createPortal(overlayContent, document.body) : overlayContent}
    </HomeRoot>
  );
};
