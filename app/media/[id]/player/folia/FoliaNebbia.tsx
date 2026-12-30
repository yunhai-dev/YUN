"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import VisualizerNebbia from "./nebbia/VisualizerNebbia";
import { resolveLineIndex } from "./lineIndex";
import {
  DEFAULT_NEBBIA_TUNING,
  NEBBIA_BEHIND,
  NEBBIA_GLASS,
  type NebbiaBehind,
  type NebbiaGlass,
  type NebbiaTuning,
} from "./nebbia/types";
import { useStyleTuningOverrides } from "./styleTuning";
import type { Line, LyricRenderScale, Theme } from "./types";
import { useAudioSignals } from "./use-audio-signals";

interface FoliaNebbiaProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  lines: Line[];
  theme: Theme;
  seed?: string;
  songTitle?: string;
  songArtist?: string;
  isPlaying: boolean;
  renderScale?: LyricRenderScale;
}

/** Hosts Folia's Nebbia: rain on a window with lyrics fogging the glass. */
export const FoliaNebbia = ({
  audioRef,
  lines,
  theme,
  seed,
  songTitle,
  songArtist,
  isPlaying,
  renderScale = 1,
}: FoliaNebbiaProps) => {
  const { currentTime, audioBands } = useAudioSignals(audioRef);
  const overrides = useStyleTuningOverrides("nebbia");
  const [lineIndex, setLineIndex] = useState(0);
  const lineIndexRef = useRef(0);
  const nebbiaTuning = useMemo<NebbiaTuning>(() => {
    const behind = NEBBIA_BEHIND.includes(overrides.behind as NebbiaBehind)
      ? (overrides.behind as NebbiaBehind)
      : DEFAULT_NEBBIA_TUNING.behind;
    const glass = NEBBIA_GLASS.includes(overrides.glass as NebbiaGlass)
      ? (overrides.glass as NebbiaGlass)
      : DEFAULT_NEBBIA_TUNING.glass;
    const directWrite =
      typeof overrides.directWrite === "boolean"
        ? overrides.directWrite
        : DEFAULT_NEBBIA_TUNING.directWrite;
    return {
      ...DEFAULT_NEBBIA_TUNING,
      behind,
      glass,
      directWrite,
      render: { ...DEFAULT_NEBBIA_TUNING.render, scale: renderScale },
    };
  }, [overrides, renderScale]);

  useEffect(() => {
    lineIndexRef.current = 0;
    setLineIndex(0);

    const update = (time: number) => {
      const next = resolveLineIndex(lines, time);
      if (next !== lineIndexRef.current) {
        lineIndexRef.current = next;
        setLineIndex(next);
      }
    };

    update(currentTime.get());
    return currentTime.on("change", update);
  }, [lines, currentTime]);

  return (
    <VisualizerNebbia
      currentTime={currentTime}
      currentLineIndex={lineIndex}
      lines={lines}
      theme={theme}
      audioBands={audioBands}
      paused={!isPlaying}
      seed={seed}
      songTitle={songTitle}
      songArtist={songArtist}
      nebbiaTuning={nebbiaTuning}
    />
  );
};

export default FoliaNebbia;
