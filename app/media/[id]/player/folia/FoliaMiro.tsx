"use client";

import { useMemo, type RefObject } from "react";
import VisualizerMiro from "./miro/VisualizerMiro";
import { DEFAULT_MIRO_TUNING, type MiroTuning } from "./miro/tuning";
import { useStyleTuningOverrides } from "./styleTuning";
import type { Line, LyricRenderScale, Theme } from "./types";
import { useAudioSignals } from "./use-audio-signals";

interface FoliaMiroProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  lines: Line[];
  theme: Theme;
  songTitle?: string;
  songArtist?: string;
  renderScale?: LyricRenderScale;
}

/** Hosts Folia's Miro: paper and flowing lines, with a per-character lyric reveal. */
export const FoliaMiro = ({
  audioRef,
  lines,
  theme,
  songTitle,
  songArtist,
  renderScale = 1,
}: FoliaMiroProps) => {
  const { currentTime, audioPower } = useAudioSignals(audioRef);
  const overrides = useStyleTuningOverrides("miro");
  const miroTuning = useMemo<MiroTuning>(() => {
    const mix =
      typeof overrides.themeColorMix === "number" && Number.isFinite(overrides.themeColorMix)
        ? Math.min(1, Math.max(0, overrides.themeColorMix))
        : DEFAULT_MIRO_TUNING.themeColorMix;
    return {
      snowNight:
        typeof overrides.snowNight === "boolean"
          ? overrides.snowNight
          : DEFAULT_MIRO_TUNING.snowNight,
      swapTranslation:
        typeof overrides.swapTranslation === "boolean"
          ? overrides.swapTranslation
          : DEFAULT_MIRO_TUNING.swapTranslation,
      transparent:
        typeof overrides.transparent === "boolean"
          ? overrides.transparent
          : DEFAULT_MIRO_TUNING.transparent,
      keywordColors:
        typeof overrides.keywordColors === "boolean"
          ? overrides.keywordColors
          : DEFAULT_MIRO_TUNING.keywordColors,
      themeColorMix: mix,
    };
  }, [overrides]);

  return (
    <VisualizerMiro
      currentTime={currentTime}
      lines={lines}
      theme={theme}
      audioPower={audioPower}
      songTitle={songTitle}
      songArtist={songArtist}
      renderScale={renderScale}
      miroTuning={miroTuning}
    />
  );
};

export default FoliaMiro;
