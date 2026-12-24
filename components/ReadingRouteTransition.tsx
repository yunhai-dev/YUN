"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useTransition,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import styled from "styled-components";

const Veil = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  opacity: 0;
  background: radial-gradient(ellipse at 50% 0%, #f0eafa, #e5e5f6 58%, #d2d3f2);

  &[data-destination="reading"] {
    background: radial-gradient(ellipse at 50% 0%, #ede5fa, #eef1f8 58%, #f7f8fa);
  }
`;

function getSurface(path: string) {
  if (/^\/(blog|daily|docs|tools)(\/|$)/.test(path)) return "reading";
  if (path === "/" || /^\/(about|contacts)\/?$|^\/cases\/.+/.test(path)) return "storytelling";
  return null;
}

const TransitionContext = createContext<(href: string) => boolean>(() => false);

export function useReadingRouteTransition() {
  return useContext(TransitionContext);
}

export function ReadingRouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const veilRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const flightRef = useRef<{ from: string; navigating: boolean } | null>(null);

  const reset = useCallback(() => {
    animationRef.current?.cancel();
    animationRef.current = null;
    flightRef.current = null;
    if (veilRef.current) veilRef.current.hidden = true;
  }, []);

  useEffect(() => {
    window.addEventListener("popstate", reset);
    return () => {
      window.removeEventListener("popstate", reset);
      reset();
    };
  }, [reset]);

  useLayoutEffect(() => {
    const flight = flightRef.current;
    if (!flight || (flight.navigating && pending)) return;
    if (!flight.navigating) {
      if (flight.from !== pathname) reset();
      return;
    }
    // /docs redirects to the first article, so don't reveal its intermediate route.
    if (pathname === "/docs" || pathname === "/docs/") return;

    const veil = veilRef.current!;
    animationRef.current?.cancel();
    const reveal = veil.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 420,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "both",
    });
    animationRef.current = reveal;
    flightRef.current = null;
    reveal.onfinish = () => {
      if (animationRef.current === reveal) reset();
    };
  }, [pathname, pending, reset]);

  const navigate = useCallback(
    (href: string) => {
      const from = getSurface(pathname);
      const to = getSurface(href);
      if (!from || !to || from === to) return false;
      const veil = veilRef.current;
      if (!veil?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return false;
      }
      if (flightRef.current) return true;

      const opacity = veil.hidden ? 0 : getComputedStyle(veil).opacity;
      animationRef.current?.cancel();
      veil.dataset.destination = to;
      veil.hidden = false;
      const flight = { from: pathname, navigating: false };
      flightRef.current = flight;
      router.prefetch(href);

      const cover = veil.animate([{ opacity }, { opacity: 1 }], {
        duration: 250,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "both",
      });
      animationRef.current = cover;
      cover.onfinish = () => {
        if (flightRef.current !== flight) return;
        flight.navigating = true;
        startTransition(() => router.push(href));
      };
      return true;
    },
    [pathname, router],
  );

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <Veil ref={veilRef} hidden aria-hidden="true" />
    </TransitionContext.Provider>
  );
}
