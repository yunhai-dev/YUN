"use client";

import { useEffect, type RefObject } from "react";
import { noomoStore } from "@/lib/noomo/store";

export function useCaseScrollFrost(
  ready: boolean,
  vignetteRef: RefObject<HTMLDivElement | null>,
): void {
  useEffect(() => {
    if (!ready) return;

    const apply = () => {
      const snap = noomoStore.getSnapshot();
      if (snap.transitionActive || snap.currentPage !== "cases") return;
      const clamped = Math.min(Math.max(snap.scrollProgress / 0.8, 0), 1);
      if (vignetteRef.current) {
        vignetteRef.current.style.transform = `translateY(${clamped * 300}vh)`;
      }
      const nextIce = 0.1 + clamped * 0.7;
      if (Math.abs(nextIce - snap.iceTransition) > 0.001) {
        noomoStore.setIceTransition(nextIce);
      }
    };

    apply();
    return noomoStore.onFrame(apply);
  }, [ready, vignetteRef]);
}
