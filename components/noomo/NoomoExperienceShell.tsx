"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { noomoStore } from "@/lib/noomo/store";
import { NoomoNavigationContext } from "@/hooks/use-noomo-navigation";
import { Sweet3Canvas } from "./webgl/Sweet3Canvas";
import { NoomoHeader } from "./NoomoHeader";
import { NoomoPreloader } from "./NoomoPreloader";
import { NoomoLiquidCursor } from "./NoomoLiquidCursor";
import { NoomoSoundButton } from "./NoomoSoundButton";
import { NoomoAudioEngine } from "./NoomoAudioEngine";
import { NoomoReleaseSpirit } from "./NoomoReleaseSpirit";
import "@/app/noomo-storytelling.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, ScrollToPlugin);
}

export const NoomoExperienceShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const smootherRef = useRef<ScrollSmoother | null>(null);
  const speedResetTimerRef = useRef<number | null>(null);
  const routeTransitionRef = useRef<{
    pathname: string | null;
    cancel: () => void;
  } | null>(null);

  // Sync html/body .noomo-active and --app-vh before child effects run
  useLayoutEffect(() => {
    document.documentElement.classList.add("noomo-active");
    document.body.classList.add("noomo-active");

    const updateVh = () => {
      const vh = (window.visualViewport?.height ?? window.innerHeight) * 0.01;
      document.documentElement.style.setProperty("--app-vh", `${vh}px`);
      const isDesktop = window.innerWidth >= 1024;
      noomoStore.setScrollSections(isDesktop);
    };

    updateVh();
    window.addEventListener("resize", updateVh);

    return () => {
      window.removeEventListener("resize", updateVh);
      document.documentElement.classList.remove("noomo-active");
      document.body.classList.remove("noomo-active");
    };
  }, []);

  // Setup GSAP ScrollSmoother
  useEffect(() => {
    const wrapper = document.getElementById("smooth-wrapper");
    const content = document.getElementById("smooth-content");
    if (!wrapper || !content) return;

    const computeAppVhPx = () => {
      const b = getComputedStyle(document.documentElement).getPropertyValue("--app-vh").trim();
      const parsed = Number.parseFloat(b);
      return Number.isFinite(parsed) && parsed > 0
        ? parsed * 100
        : (window.visualViewport?.height ?? window.innerHeight);
    };

    const computeSectionProgress = (scrollTop: number) => {
      const sections = noomoStore.getSnapshot().scrollSections;
      const isTouchOrTablet = window.innerWidth < 1024;
      const vhPx = Math.max(1, isTouchOrTablet ? computeAppVhPx() : window.innerHeight);
      const totalPx = sections.reduce((acc, s) => acc + (s.scrollLength * vhPx) / 100, 0);
      const clamped = Math.max(0, Math.min(scrollTop, totalPx));
      let cursor = 0;
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        if (!sec) continue;
        const lenPx = (sec.scrollLength * vhPx) / 100;
        const start = cursor;
        const end = cursor + lenPx;
        if (clamped >= start && clamped <= end) {
          const localProgress = lenPx > 0 ? (clamped - start) / lenPx : 0;
          const val = i + 1 + localProgress;
          return Math.max(1, Math.min(val, sections.length + 1)) - 1;
        }
        cursor += lenPx;
      }
      return sections.length + 1;
    };

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: false,
      normalizeScroll: true,
      ignoreMobileResize: true,
      smoothTouch: true,
      onUpdate: (self) => {
        const scrollTop = self.scrollTop();
        const progress = computeSectionProgress(scrollTop);
        noomoStore.setScrollProgress(progress);
        noomoStore.setScrollSpeed(self.getVelocity());
      },
    });

    smootherRef.current = smoother;
    if (!noomoStore.getSnapshot().sceneLoaded) {
      smoother.paused(true);
    }

    noomoStore.setScroll({
      scrollTo: (target, smooth = false) => smoother.scrollTo(target, smooth),
      scrollTop: (val, smooth = false) => {
        if (typeof val === "number") {
          smoother.scrollTo(val, smooth);
          return;
        }
        return smoother.scrollTop();
      },
      paused: (val) => {
        if (val === undefined) return smoother.paused();
        smoother.paused(val);
      },
      scrollTrigger: {
        refresh: () => ScrollTrigger.refresh(),
        update: () => ScrollTrigger.update(),
      },
    });

    return () => {
      if (speedResetTimerRef.current) window.clearTimeout(speedResetTimerRef.current);
      smoother.kill();
      smootherRef.current = null;
      noomoStore.setScroll(null);
    };
  }, []);

  useLayoutEffect(() => {
    const transitionRef = routeTransitionRef;
    return () => {
      const transition = transitionRef.current;
      if (transition?.pathname !== pathname) return;
      transition?.cancel();
      transitionRef.current = null;
    };
  }, [pathname]);

  // Refresh ScrollTrigger on route change inside Storytelling
  useEffect(() => {
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const navigateWithTransition = useCallback(
    (targetPath: string) => {
      const normalize = (p: string | null) => {
        if (!p) return "/";
        return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
      };
      const cur = normalize(pathname);
      const next = normalize(targetPath);
      if (cur === next) return;
      const snap = noomoStore.getSnapshot();
      if (snap.transitionActive) return;

      noomoStore.setTransitionActive(true);
      noomoStore.setCursorHoverCase(false, "");
      noomoStore.setCursorTextState(false);

      const fromHome = cur === "/";
      const fromCase = cur.startsWith("/cases/");
      const fromContactScene = cur === "/contacts" || cur === "/about";

      const toHome = next === "/";
      const toCase = next.startsWith("/cases/");
      const contactPage = next === "/about" ? "about" : next === "/contacts" ? "contacts" : null;

      const tweenObj = {
        ice: snap.iceTransition,
        contact: snap.contactTransition,
      };
      const content = document.getElementById("smooth-content")!;
      const homeOverlay = fromHome ? document.getElementById("noomo-home-overlay") : null;
      const layers = homeOverlay ? [content, homeOverlay] : [content];
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let resumeScroll: (() => void) | undefined;
      const keepHomeScroll = fromCase && toHome;

      const timeline = gsap.timeline({
        paused: true,
        onComplete: () => {
          if (keepHomeScroll) {
            noomoStore.setVideoTransition(0);
            noomoStore.setScrollCrutch(true);
            noomoStore.setVideoElement(null);
            router.push(targetPath, { scroll: false });
          } else {
            router.push(targetPath);
          }
        },
      });

      routeTransitionRef.current = {
        pathname,
        cancel: () => {
          timeline.kill();
          gsap.set(layers, { clearProps: "opacity" });
          for (const layer of layers) layer.inert = false;
          resumeScroll?.();
          noomoStore.setTransitionActive(false);
        },
      };

      for (const layer of layers) layer.inert = true;
      router.prefetch(targetPath);
      timeline.to(layers, { opacity: 0, duration: reducedMotion ? 0 : 0.22, ease: "power1.out" });

      const pauseCaseScroll = () => {
        const scroll = snap.scroll;
        if (!scroll || scroll.paused()) return;
        scroll.paused(true);
        resumeScroll = () => scroll.paused(false);
      };

      if (fromHome && contactPage) {
        timeline.to(tweenObj, {
          contact: 1,
          duration: reducedMotion ? 0 : 1.5,
          onStart: () => {
            noomoStore.setCursorTransition(1);
            noomoStore.setSectionColor("dark");
          },
          onUpdate: () => noomoStore.setContactTransition(tweenObj.contact),
        });
      } else if (fromHome && toCase) {
        noomoStore.setSavedScrollTop(snap.scroll?.scrollTop() ?? 0);
        timeline.to(tweenObj, {
          ice: 1,
          duration: reducedMotion ? 0 : 1.5,
          ease: "power1.inOut",
          onStart: () => {
            noomoStore.setCursorTransition(1);
            noomoStore.setSectionColor("dark");
          },
          onUpdate: () => noomoStore.setIceTransition(tweenObj.ice),
        });
      } else if (fromCase) {
        timeline.call(pauseCaseScroll);
        timeline.to(tweenObj, {
          ice: 1,
          ...(contactPage ? { contact: 1 } : {}),
          duration: reducedMotion ? 0 : toCase ? 0.7 : 1,
          ease: toCase ? "power2.out" : undefined,
          onUpdate: () => {
            noomoStore.setIceTransition(tweenObj.ice);
            if (contactPage) noomoStore.setContactTransition(tweenObj.contact);
            if (toHome) noomoStore.setCursorTransition(1 - tweenObj.ice);
          },
        });
      } else if (fromContactScene && (toHome || toCase)) {
        timeline.to(tweenObj, {
          contact: 0,
          duration: reducedMotion ? 0 : 1,
          onUpdate: () => {
            noomoStore.setContactTransition(tweenObj.contact);
            if (toHome) noomoStore.setCursorTransition(tweenObj.contact);
            if (toCase) noomoStore.setIceTransition(1 - tweenObj.contact);
          },
        });
      }

      timeline.play();
    },
    [pathname, router],
  );

  return (
    <NoomoNavigationContext.Provider value={{ navigateWithTransition }}>
      <div className="noomo-root relative min-h-screen">
        <Sweet3Canvas />
        <NoomoHeader onNavigate={navigateWithTransition} />

        <div id="smooth-wrapper">
          <div id="smooth-content">{children}</div>
        </div>

        <NoomoPreloader />
        <NoomoLiquidCursor />
        <NoomoSoundButton />
        <NoomoAudioEngine />
        <NoomoReleaseSpirit />
      </div>
    </NoomoNavigationContext.Provider>
  );
};
