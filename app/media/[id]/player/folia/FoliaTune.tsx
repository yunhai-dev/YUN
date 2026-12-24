"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { resolveLineIndex } from "./lineIndex";
import { useVisualizerPixiHost } from "./pixi/pixiRuntimeHost";
import { createRuntime, type RuntimeProps, type Song, type TuneRuntime } from "./tune/runtime";
import { DEFAULT_TUNE_TUNING } from "./tune/tuning";
import type { Line, Theme } from "./types";
import { useAudioSignals } from "./use-audio-signals";
import { resolveThemeFontStack, resolveThemeFontWeight } from "./utils/fontStacks";

interface FoliaTuneProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  lines: Line[];
  theme: Theme;
  seed?: string;
  isPlaying: boolean;
  concealed?: boolean;
}

/**
 * Hosts Folia's Tune (调谐) runtime: a pixel character walks through four ASCII scenes while the
 * pixel-font lyric banners drift across the upper screen. One Pixi context survives track changes;
 * theme, line and playback changes are pushed in place through the runtime's props reader.
 */
export const FoliaTune = ({
  audioRef,
  lines,
  theme,
  seed,
  isPlaying,
  concealed = false,
}: FoliaTuneProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const { currentTime, audioPower, audioBands } = useAudioSignals(audioRef);
  const [lineIndex, setLineIndex] = useState(0);
  const [runtimeFailed, setRuntimeFailed] = useState(false);
  const lineIndexRef = useRef(0);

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

  const song = useMemo<Song>(() => ({ seed: seed ?? "tune", lines }), [lines, seed]);

  // Inputs read through the create closure; a change while it is still starting is applied
  // once create resolves instead of waiting for the next prop effect.
  const latestRef = useRef<RuntimeProps>({
    currentTime,
    audioPower,
    audioBands,
    theme,
    currentLineIndex: lineIndex,
    seed: seed ?? "tune",
    showText: true,
    paused: !isPlaying,
    staticMode: false,
    lyricsFontScale: 1,
    transparent: false,
    reserveTop: 0,
    ...DEFAULT_TUNE_TUNING,
  });
  latestRef.current = {
    ...DEFAULT_TUNE_TUNING,
    currentTime,
    audioPower,
    audioBands,
    theme,
    currentLineIndex: lineIndex,
    seed: seed ?? "tune",
    showText: true,
    paused: !isPlaying,
    staticMode: false,
    lyricsFontScale: 1,
    transparent: false,
    reserveTop: 0,
  };

  const runtimeRef = useVisualizerPixiHost<TuneRuntime, Song>({
    hostRef,
    label: "Tune",
    rebuildKey: [currentTime, audioPower],
    song,
    create: (host, initialSong, signal) =>
      createRuntime(host, initialSong, signal, () => latestRef.current),
    swap: (runtime, next) => runtime.swap(next),
    destroy: (runtime) => runtime.destroy(),
    onFailedChange: setRuntimeFailed,
  });

  useEffect(() => {
    runtimeRef.current?.refresh();
  }, [theme, lineIndex, isPlaying, concealed, runtimeRef]);

  // A paused runtime stops its ticker; a seek must still repaint the new moment.
  useEffect(() => {
    if (isPlaying || concealed) return undefined;
    return currentTime.on("change", () => runtimeRef.current?.refresh());
  }, [concealed, currentTime, isPlaying, runtimeRef]);

  const fallbackText = lineIndex >= 0 && lineIndex < lines.length ? lines[lineIndex].fullText : "";

  return (
    <div className="absolute inset-0">
      <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />
      {runtimeFailed ? (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-10 text-center"
          style={{
            color: theme.primaryColor,
            fontFamily: resolveThemeFontStack(theme),
            fontWeight: resolveThemeFontWeight(theme, 800),
            fontSize: "clamp(2rem, 5.4vw, 5.6rem)",
          }}
        >
          {fallbackText}
        </div>
      ) : null}
    </div>
  );
};

export default FoliaTune;
