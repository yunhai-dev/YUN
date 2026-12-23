"use client";

import { useEffect, useRef, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { noomoStore } from "@/lib/noomo/store";
import { PreloaderWordmark } from "./PreloaderWordmark";

const splitLeft = keyframes`
  to { transform: translate3d(-100%, 0, 0); }
`;

const splitRight = keyframes`
  to { transform: translate3d(100%, 0, 0); }
`;

const PreloaderRoot = styled.div<{ $pointerThrough: boolean }>`
  position: fixed;
  z-index: 100;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: transparent;
  overflow: hidden;
  pointer-events: ${({ $pointerThrough }) => ($pointerThrough ? "none" : "auto")};
`;

const Panel = styled.div<{ $side?: "left" | "right"; $splitting?: boolean }>`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(45deg, #cebdf8, #e2dbf8);
  will-change: transform;

  ${({ $side }) =>
    $side === "left" &&
    css`
      clip-path: polygon(0 0, 70% 0, 30% 100%, 0 100%);
    `}
  ${({ $side }) =>
    $side === "right" &&
    css`
      clip-path: polygon(70% 0, 100% 0, 100% 100%, 30% 100%);
    `}
  ${({ $side, $splitting }) =>
    $splitting &&
    $side &&
    css`
      animation-duration: 1400ms;
      animation-timing-function: cubic-bezier(0.76, 0, 0.24, 1);
      animation-fill-mode: forwards;
      animation-name: ${$side === "left" ? splitLeft : splitRight};
    `}
`;

export const NoomoPreloader: React.FC = () => {
  const [returning] = useState(() => noomoStore.getSnapshot().sceneLoaded);
  return returning ? null : <NoomoOpening />;
};

const NoomoOpening: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [revealing, setRevealing] = useState(false);
  const [hold, setHold] = useState(false);
  const [lineReady, setLineReady] = useState(false);
  const [wordmarkDone, setWordmarkDone] = useState(false);
  const lineRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const mode = new URLSearchParams(window.location.search).get("preloader");
    if (mode === "hold") setHold(true);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setWordmarkDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let raf = 0;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const loaded = noomoStore.getSnapshot().sceneLoaded;
      const elapsed = (now - startedAt) / 1000;
      const progress = loaded ? 1 : 0.97 * (1 - Math.exp(-elapsed / 3));
      if (lineRef.current) {
        lineRef.current.style.strokeDashoffset = String(1 - progress);
      }
      if (loaded) {
        setLineReady(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!lineReady || !wordmarkDone || revealing || !visible || hold) return;

    setRevealing(true);
    noomoStore.getSnapshot().scroll?.paused(false);
  }, [lineReady, wordmarkDone, revealing, visible, hold]);

  useEffect(() => {
    if (!revealing) return;
    const timer = window.setTimeout(() => setVisible(false), 1600);
    return () => window.clearTimeout(timer);
  }, [revealing]);

  if (!visible) return null;

  return (
    <PreloaderRoot $pointerThrough={revealing}>
      {!revealing ? (
        <Panel>
          <PreloaderWordmark lineRef={lineRef} />
        </Panel>
      ) : (
        <>
          <Panel $side="left" $splitting>
            <PreloaderWordmark still />
          </Panel>
          <Panel $side="right" $splitting>
            <PreloaderWordmark still />
          </Panel>
        </>
      )}
    </PreloaderRoot>
  );
};
