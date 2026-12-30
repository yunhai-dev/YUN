import React, { useEffect, useMemo, useRef } from "react";
import type { MotionValue } from "framer-motion";
import {
  resolveThemeFontStack,
  resolveThemeFontWeight,
  resolveThemeTranslationFontStack,
} from "../utils/fontStacks";
import { resolveLyricPixelRatio } from "../utils/lyricRenderQuality";
import {
  resolveLyricSubtitleTracks,
  resolveSubtitleContentMode,
} from "../utils/lyrics/alternateText";
import MiroSnowNight from "./MiroSnowNight";
import { miroPage, miroPageMotion, miroTiming, readableMiroText, swapMiroLine } from "./miroTiming";
import { drawMiroPaper, miroPalette } from "./miroPaper";
import { DEFAULT_MIRO_TUNING, type MiroTuning } from "./tuning";
import type { Line, LyricRenderScale, SubtitleContentMode, Theme } from "../types";

// 米偌的主行和题注共用一页的入场和退场；笔画按每字进度逐字淡入（逐笔手写留待 fontStrokes 移植）。

interface VisualizerMiroProps {
  currentTime: MotionValue<number>;
  lines: Line[];
  theme: Theme;
  subtitleTheme?: Theme;
  audioPower: MotionValue<number>;
  /** Playback defaults to 255. Synthetic preview clocks emit unit power. */
  audioPowerMax?: 1 | 255;
  showText?: boolean;
  isDaylight?: boolean;
  lyricsFontScale?: number;
  subtitleFontScale?: number;
  hideTranslationSubtitle?: boolean;
  subtitleContentMode?: SubtitleContentMode;
  showSubtitleTranslation?: boolean;
  songTitle?: string | null;
  songArtist?: string | null;
  staticMode?: boolean;
  backgroundStaticMode?: boolean;
  renderScale?: LyricRenderScale;
  miroTuning?: MiroTuning;
}

const resolveMiroLineIndex = (lines: readonly Line[], time: number) => {
  if (lines.length === 0 || time < lines[0].startTime) return -1;
  let low = 0;
  let high = lines.length - 1;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (lines[middle].startTime <= time) low = middle;
    else high = middle - 1;
  }
  return low;
};

const VisualizerMiro: React.FC<VisualizerMiroProps> = (props) => {
  const {
    currentTime,
    lines: original,
    theme,
    subtitleTheme = theme,
    audioPower,
    audioPowerMax = 255,
    showText = true,
    isDaylight = false,
    lyricsFontScale = 1,
    subtitleFontScale = 1,
    hideTranslationSubtitle = false,
    subtitleContentMode,
    showSubtitleTranslation = true,
    songTitle,
    songArtist,
    staticMode = false,
    backgroundStaticMode = false,
    renderScale = 1,
    miroTuning = DEFAULT_MIRO_TUNING,
  } = props;
  const {
    transparent: hidePaper,
    swapTranslation,
    keywordColors,
    themeColorMix,
    snowNight,
  } = miroTuning;
  const transparent = hidePaper || snowNight;
  const lines = useMemo(
    () =>
      swapTranslation
        ? original.map((item, i) => swapMiroLine(item, original[i + 1]?.startTime))
        : original,
    [original, swapTranslation],
  );
  const ref = useRef<HTMLCanvasElement>(null);
  const paperTheme = useMemo(
    () =>
      theme.fontFamily?.trim() ? theme : { ...theme, fontFamily: snowNight ? "KaiTi" : "SimSun" },
    [theme, snowNight],
  );
  const weight = resolveThemeFontWeight(paperTheme, 400);
  const scale = renderScale;
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const family = resolveThemeFontStack(paperTheme);
    const subFamily = subtitleTheme.fontFamily
      ? resolveThemeTranslationFontStack(subtitleTheme)
      : "Georgia, serif";
    const mode = resolveSubtitleContentMode(subtitleContentMode, showSubtitleTranslation);
    const subWeight = resolveThemeFontWeight(subtitleTheme, 400);
    const palette = miroPalette(paperTheme, subtitleTheme, isDaylight, themeColorMix);
    const color = snowNight ? "#fff9ee" : palette.ink;
    const frozen = staticMode || backgroundStaticMode;
    let width = 0,
      height = 0,
      margin = 0;
    const preparePage = (index: number) => {
      const line = lines[index];
      const next = lines[index + 1]?.startTime ?? Infinity;
      const timeline = miroTiming(line, next, keywordColors ? paperTheme.wordColors : undefined);
      const tracks = resolveLyricSubtitleTracks(
        line,
        hideTranslationSubtitle ? "none" : mode,
        readableMiroText,
      );
      ctx.font = `${weight} 100px ${family}`;
      const advances = timeline.map((g) => ctx.measureText(g.char).width / 100 + 0.065);
      const total = advances.reduce((sum, v) => sum + v, 0);
      const fontPx = Math.min(
        height * 0.23,
        height * (snowNight ? 0.108 : 0.136) * lyricsFontScale,
        (width * 0.84) / Math.max(1, total),
      );
      let x = (-total * fontPx) / 2;
      const glyphs = timeline.map((g, i) => {
        const placed = { ...g, x, key: `${index}/${i}` };
        x += advances[i] * fontPx;
        return placed;
      });
      return { index, timing: miroPage(line, next), tracks, fontPx, glyphs };
    };
    let page: ReturnType<typeof preparePage> | null = null;

    const draw = () => {
      if (!width || !height) return;
      const t = currentTime.get();
      ctx.save();
      ctx.scale(canvas.width / 1600, canvas.height / 900);
      if (transparent) ctx.clearRect(0, 0, 1600, 900);
      else
        drawMiroPaper(
          ctx,
          frozen ? 74 : t,
          frozen ? 0 : audioPower.get(),
          isDaylight,
          audioPowerMax,
          palette,
        );
      ctx.restore();
      if (!showText) return;
      // The player can report -1 during a breath. Use the same lyric clock for the page and its fade,
      // including when seeking into a gap or stepping through frames during export.
      const lineIndex = resolveMiroLineIndex(lines, t);
      if (page?.index !== lineIndex) page = lineIndex < 0 ? null : preparePage(lineIndex);
      const motion = page && miroPageMotion(page.timing, t, staticMode);
      ctx.save();
      ctx.scale(canvas.width / width, canvas.height / height);
      ctx.textBaseline = "middle";
      ctx.fillStyle = color;
      const small = Math.min(width / 85, height / 46);
      if (snowNight) {
        ctx.textAlign = "center";
        ctx.font = `italic ${subWeight} ${small * 1.55}px Georgia, serif`;
        ctx.fillText(songTitle || "", width / 2, height * 0.936, width * 0.8);
        ctx.textAlign = "left";
      } else {
        ctx.font = `500 ${small}px sans-serif`;
        ctx.letterSpacing = `${small * 0.15}px`;
        ctx.fillText("FOLIA   /   MIRO", margin, height * 0.076, width * 0.36);
        ctx.textAlign = "right";
        ctx.fillText(songTitle || "", width - margin, height * 0.076, width * 0.48);
        ctx.letterSpacing = "0px";
        ctx.globalAlpha = 0.2;
        ctx.fillRect(margin, height * 0.122, width - margin * 2, 1);
        ctx.globalAlpha = 1;
        ctx.textAlign = "left";
        ctx.font = `italic ${small * 1.3}px Georgia, serif`;
        ctx.fillText(String(Math.max(0, lineIndex + 1)).padStart(2, "0"), margin, height * 0.92);
        ctx.fillRect(margin + small * 4, height * 0.92, small * 4, 1);
        ctx.font = `${small * 1.15}px sans-serif`;
        ctx.fillText(songArtist || "", margin + small * 10, height * 0.92, width * 0.64);
      }
      if (page && motion && motion.opacity > 0) {
        const { tracks, glyphs, fontPx } = page;
        const { zoom, opacity, lift } = motion;
        ctx.translate(
          width / 2,
          height * ((tracks.length ? (snowNight ? 0.45 : 0.475) : 0.5) + lift / 900),
        );
        ctx.scale(zoom, zoom);
        const font = `${weight} ${fontPx}px ${family}`;
        ctx.font = font;
        for (const glyph of glyphs) {
          const { char, startTime, x } = glyph;
          if (t < startTime) continue;
          const progress = Math.min(1, (t - startTime) / glyph.duration);
          if (progress <= 0) continue;
          ctx.fillStyle = glyph.color ?? color;
          ctx.globalAlpha = opacity * progress;
          ctx.fillText(char, x, 0);
        }
        if (tracks.length) {
          ctx.globalAlpha = opacity;
          ctx.fillStyle = snowNight ? "#ffdda6" : palette.caption;
          ctx.textAlign = "center";
          const size = Math.min(
            height * 0.07,
            small * (snowNight ? 2.1 : 1.85) * subtitleFontScale,
          );
          ctx.font = `italic ${subWeight} ${size}px ${subFamily}`;
          tracks.forEach(({ text }, i) => {
            ctx.fillText(
              text,
              0,
              Math.max(fontPx * 0.85, height * (snowNight ? 0.165 : 0.15)) + i * size * 1.25,
              width * 0.82,
            );
          });
        }
      }
      ctx.restore();
    };
    const layout = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = resolveLyricPixelRatio(Math.min(2, window.devicePixelRatio || 1), scale);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      margin = width * 0.054;
      page = null;
      draw();
    };
    const observer = new ResizeObserver(layout);
    observer.observe(canvas);
    document.fonts.addEventListener("loadingdone", layout);
    layout();
    const stop = showText || (!transparent && !frozen) ? currentTime.on("change", draw) : undefined;
    return () => {
      stop?.();
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", layout);
    };
  }, [
    audioPower,
    audioPowerMax,
    backgroundStaticMode,
    currentTime,
    hideTranslationSubtitle,
    isDaylight,
    keywordColors,
    lines,
    lyricsFontScale,
    paperTheme,
    scale,
    showSubtitleTranslation,
    showText,
    snowNight,
    songArtist,
    songTitle,
    staticMode,
    subtitleContentMode,
    subtitleFontScale,
    subtitleTheme,
    themeColorMix,
    transparent,
    weight,
  ]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {snowNight && (
        <MiroSnowNight
          theme={theme}
          currentTime={currentTime}
          frozen={Boolean(staticMode || backgroundStaticMode)}
        />
      )}
      <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
};

export default VisualizerMiro;
