"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { noomoStore } from "@/lib/noomo/store";
import type { CaseStudyData } from "@/components/noomo/cases/cases-data";

/**
 * Renders the case hero image into an offscreen canvas animation and exposes it to the
 * WebGL runtime as a hidden captured-stream video element.
 */
export function useCaseVideoStream(data: CaseStudyData): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);

    let disposed = false;
    let rafId = 0;

    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    let imgReady = false;
    const handleImageLoad = () => {
      imgReady = true;
    };
    img.addEventListener("load", handleImageLoad);
    img.src = data.image;

    const startTime = performance.now();
    const w = canvas.width;
    const h = canvas.height;
    const bgGradient = ctx?.createLinearGradient(0, 0, w, h) ?? null;
    if (bgGradient) {
      bgGradient.addColorStop(0, data.accentGradient[0]);
      bgGradient.addColorStop(1, data.accentGradient[1]);
    }
    const scrimGradient = ctx?.createLinearGradient(0, 0, 0, h) ?? null;
    if (scrimGradient) {
      scrimGradient.addColorStop(0, "rgba(6, 11, 29, 0.28)");
      scrimGradient.addColorStop(0.65, "rgba(6, 11, 29, 0.38)");
      scrimGradient.addColorStop(1, "rgba(6, 11, 29, 0.72)");
    }

    const drawFrame = () => {
      if (disposed) return;
      if (document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }
      if (ctx && bgGradient && scrimGradient) {
        const elapsed = (performance.now() - startTime) * 0.001;
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, w, h);

        if (imgReady && img.naturalWidth > 0) {
          const scale = 1.04 + Math.sin(elapsed * 0.35) * 0.03;
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const canvasRatio = w / h;
          let drawW = w * scale;
          let drawH = h * scale;
          if (imgRatio > canvasRatio) {
            drawW = drawH * imgRatio;
          } else {
            drawH = drawW / imgRatio;
          }
          const dx = (w - drawW) / 2 + Math.cos(elapsed * 0.25) * 16;
          const dy = (h - drawH) / 2 + Math.sin(elapsed * 0.2) * 10;
          ctx.save();
          ctx.globalAlpha = 0.85;
          ctx.drawImage(img, dx, dy, drawW, drawH);
          ctx.restore();
        }

        ctx.fillStyle = scrimGradient;
        ctx.fillRect(0, 0, w, h);
      }
      rafId = window.requestAnimationFrame(drawFrame);
    };
    drawFrame();

    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.style.display = "none";
    video.style.opacity = "0";
    video.style.pointerEvents = "none";
    if (typeof canvas.captureStream === "function") {
      video.srcObject = canvas.captureStream(30);
    }
    document.body.appendChild(video);

    noomoStore.setVideoElement(video);
    video.play().catch(() => {});

    const handleVisibility = () => {
      const stream = video.srcObject as MediaStream | null;
      stream?.getVideoTracks().forEach((track) => {
        track.enabled = !document.hidden;
      });
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const tweenState = { iceValue: 1 };
    const tween = gsap.to(tweenState, {
      iceValue: 0.1,
      duration: 1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (!noomoStore.getSnapshot().transitionActive) {
          noomoStore.setIceTransition(tweenState.iceValue);
        }
      },
      onComplete: () => setReady(true),
    });

    return () => {
      disposed = true;
      img.removeEventListener("load", handleImageLoad);
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibility);
      tween.kill();
      noomoStore.setVideoElement(null);
      const stream = video.srcObject as MediaStream | null;
      stream?.getTracks().forEach((track) => track.stop());
      video.srcObject = null;
      video.remove();
    };
  }, [data]);

  return ready;
}
