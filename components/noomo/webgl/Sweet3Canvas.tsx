"use client";

import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import { noomoStore } from "@/lib/noomo/store";
import { detectTouchOrTablet } from "@/lib/noomo/viewport";
import type { CrystalViewportEventPayload, Sweet3Engine } from "./sweet3-runtime";

interface CachedSweet3 {
  engine: Sweet3Engine;
  engineCtor: typeof Sweet3Engine;
  hostEl: HTMLDivElement;
  loadPromise: Promise<void>;
}

let cachedSweet3: CachedSweet3 | null = null;

const CanvasRoot = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  pointer-events: none;

  @media (max-width: 1024px) {
    height: calc(var(--app-vh, 1vh) * 100);
  }
`;

export const Sweet3Canvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<Sweet3Engine | null>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let createdHost: HTMLDivElement | null = null;
    let activeEntry: CachedSweet3 | null = null;
    let activeEngine: Sweet3Engine | null = null;
    let activeCtor: typeof Sweet3Engine | null = null;
    let unsubFrame: (() => void) | null = null;

    const handleHover = (hoveredId: string | null) => {
      if (detectTouchOrTablet()) return;
      if (hoveredId === null) {
        noomoStore.setCursorHoverCase(false, "");
      } else {
        noomoStore.setCursorHoverCase(true, hoveredId);
      }
    };

    const handleCrystalViewport = (payload: CrystalViewportEventPayload) => {
      if (noomoStore.getSnapshot().sectionColor === "dark") {
        noomoStore.setIceCubePositionByIndex(payload.id, {
          x: payload.position.x,
          y: payload.position.y,
        });
      }
    };

    const syncEngineState = (engine: Sweet3Engine) => {
      const snap = noomoStore.getSnapshot();
      engine.setIsContact(snap.contactTransition);
      engine.setIsCaseIce(snap.iceTransition);
      engine.setCaseVideo(snap.videoElement);
      engine.setIsCaseVideo(snap.videoTransition);
      engine.setPointerTrail(snap.cursorTransition);
    };

    const init = async () => {
      let entry = cachedSweet3;
      if (!entry) {
        const { Sweet3Engine: EngineCtor } = await import("./sweet3-runtime.js");
        if (cancelled) return;

        // Guard again after async import in case a concurrent mount created it
        if (!cachedSweet3) {
          const hostEl = document.createElement("div");
          createdHost = hostEl;
          hostEl.style.width = "100%";
          hostEl.style.height = "100%";
          container.appendChild(hostEl);

          const isMobileOrTablet = detectTouchOrTablet();
          const engine = new EngineCtor({
            container: hostEl,
            settings: {
              devMode: false,
              timeAtStart: 0,
              useDevCamera: false,
              isMobile: isMobileOrTablet,
            },
          });

          cachedSweet3 = {
            engine,
            engineCtor: EngineCtor,
            hostEl,
            loadPromise: engine.load(),
          };
        }
        entry = cachedSweet3;
      }
      activeEntry = entry;

      if (entry.hostEl.parentElement !== container) {
        container.appendChild(entry.hostEl);
        window.dispatchEvent(new Event("resize"));
      }

      activeEngine = entry.engine;
      activeCtor = entry.engineCtor;
      engineRef.current = entry.engine;

      entry.engine.on(entry.engineCtor.hoverEvent, handleHover as (payload: never) => void);
      entry.engine.on(
        entry.engineCtor.crystalViewportEvent,
        handleCrystalViewport as (payload: never) => void,
      );

      await entry.loadPromise;
      if (cancelled) return;

      loadedRef.current = true;
      noomoStore.setSceneLoaded(true);

      syncEngineState(entry.engine);

      // Frame-rate values never reach React; the engine is driven directly.
      let lastVideoElement = noomoStore.getSnapshot().videoElement;
      unsubFrame = noomoStore.onFrame(() => {
        const engine = engineRef.current;
        if (!engine) return;
        const snap = noomoStore.getSnapshot();
        engine.seek(snap.scrollProgress);
        engine.setScrollSpeed(snap.scrollSpeed);
        engine.setIsCaseIce(snap.iceTransition);
        engine.setIsCaseVideo(snap.videoTransition);
        engine.setPointerTrail(snap.cursorTransition);
        engine.setIsContact(snap.contactTransition);
        if (snap.videoElement !== lastVideoElement) {
          lastVideoElement = snap.videoElement;
          engine.setCaseVideo(snap.videoElement);
        }
      });

      entry.engine.seek(noomoStore.getSnapshot().scrollProgress);
      window.setTimeout(() => {
        if (!cancelled) engineRef.current?.seek(noomoStore.getSnapshot().scrollProgress);
      }, 700);
    };

    init().catch((err) => {
      const failedHost = activeEntry?.hostEl ?? createdHost;
      if (activeEntry && cachedSweet3 === activeEntry) cachedSweet3 = null;
      if (failedHost?.parentElement === container) {
        container.removeChild(failedHost);
      }
      if (activeEngine && activeCtor) {
        activeEngine.off(activeCtor.hoverEvent, handleHover as (payload: never) => void);
        activeEngine.off(
          activeCtor.crystalViewportEvent,
          handleCrystalViewport as (payload: never) => void,
        );
      }
      if (engineRef.current === activeEngine) engineRef.current = null;
      if (!cancelled) noomoStore.setSceneLoaded(true);
      console.error("[Sweet3Canvas] failed to initialize WebGL scene:", err);
    });

    const unsubAction = noomoStore.onAction(({ name, args }) => {
      if (!engineRef.current || !loadedRef.current) return;
      if (name === "changeBirdColor" && args[0] === "bird") {
        engineRef.current.releaseSpiritLight();
      }
    });

    return () => {
      cancelled = true;
      loadedRef.current = false;
      unsubFrame?.();
      unsubAction();
      if (activeEngine && activeCtor) {
        activeEngine.off(activeCtor.hoverEvent, handleHover as (payload: never) => void);
        activeEngine.off(
          activeCtor.crystalViewportEvent,
          handleCrystalViewport as (payload: never) => void,
        );
      }
      if (cachedSweet3 && cachedSweet3.hostEl.parentElement === container) {
        container.removeChild(cachedSweet3.hostEl);
      }
      engineRef.current = null;
    };
  }, []);

  return <CanvasRoot ref={containerRef} data-testid="sweet3-canvas" />;
};
