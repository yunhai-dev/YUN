"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import type { MotionValue } from "framer-motion";
import { notifyStageReady } from "../../../mediaCoverFlight";
import { resolveLineIndex } from "./lineIndex";
import { getModEntry, loadModCatalog, useModCatalog } from "./mods/catalog";
import { disposeValue, loadModActivation } from "./mods/foliumShim";
import { resolveModSettingValues, useModSettingOverrides } from "./mods/modSettings";
import type {
  ModAudio,
  ModAudioBands,
  ModDisplay,
  ModDisposer,
  ModResizeSize,
  ModSettingValue,
  ModSong,
  ModStageContext,
  ModSurface,
  ModTheme,
} from "./mods/types";
import type { AudioBands, Line, Theme } from "./types";
import type { VisualizerMode } from "../visualizers/types";
import { useAudioSignals } from "./use-audio-signals";
import { resolveThemeFontStack, resolveThemeFontWeight } from "./utils/fontStacks";

interface FoliaModStageProps {
  mode: VisualizerMode;
  audioRef: RefObject<HTMLAudioElement | null>;
  lines: Line[];
  theme: Theme;
  seed?: string;
  songId: string;
  songTitle: string;
  songArtist: string;
  coverUrl: string;
  duration: number;
  isPlaying: boolean;
  concealed?: boolean;
  chromeHidden?: boolean;
}

interface LatestStageState {
  theme: Theme;
  themeDto: ModTheme;
  duration: number;
  coverUrl: string;
  paused: boolean;
  settingsValues: Record<string, ModSettingValue>;
  surface: ModSurface;
  display: ModDisplay;
  audioPower: MotionValue<number>;
  audioBands: AudioBands;
}

const applyThemeVariables = (target: HTMLElement, theme: Theme) => {
  target.style.setProperty("--folium-bg", theme.backgroundColor);
  target.style.setProperty("--folium-primary", theme.primaryColor);
  target.style.setProperty("--folium-secondary", theme.secondaryColor);
  target.style.setProperty("--folium-accent", theme.accentColor);
  target.style.setProperty("--folium-font", resolveThemeFontStack(theme));
};

const normalizeAudio = (value: number | undefined): number => {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return 0;
  return value > 1 ? Math.min(1, value / 255) : value;
};

/**
 * Hosts a marketplace Folium visualizer mod (pure client rendering) through a small
 * compatibility layer: ShadowRoot container, ctx subset, lazy ESM import and per-mod error isolation.
 */
export const FoliaModStage = ({
  mode,
  audioRef,
  lines,
  theme,
  seed,
  songId,
  songTitle,
  songArtist,
  coverUrl,
  duration,
  isPlaying,
  concealed = false,
  chromeHidden = false,
}: FoliaModStageProps) => {
  const catalog = useModCatalog();
  const entry = useMemo(() => getModEntry(catalog.entries, mode), [catalog.entries, mode]);
  const hostRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const notifyRef = useRef<(() => void) | null>(null);
  const updateThemeRef = useRef<((nextTheme: Theme) => void) | null>(null);
  const lineIndexRef = useRef(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const { currentTime, audioPower, audioBands } = useAudioSignals(audioRef);
  const overrides = useModSettingOverrides(mode);

  useEffect(() => {
    void loadModCatalog();
  }, []);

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

  const settingsValues = useMemo(
    () => resolveModSettingValues(entry?.settings ?? [], overrides),
    [entry?.settings, overrides],
  );
  const themeDto = useMemo<ModTheme>(() => ({ ...theme, isDaylight: false }), [theme]);
  const surface = useMemo<ModSurface>(
    () => ({
      transparent: false,
      hostBackground: entry?.hostLayers.background !== false,
    }),
    [entry],
  );
  const display = useMemo<ModDisplay>(
    () => ({
      showText: true,
      lyricsFontScale: 1,
      subtitleFontScale: 1,
      subtitleOverlayOpacity: 0.6,
      subtitleOverlayBackground: true,
      subtitleUpcomingLyricsBlur: true,
      showHarmonySubtitle: true,
      harmonySubtitleBackground: true,
      showSubtitleTranslation: true,
      hideTranslationSubtitle: false,
      subtitleContentMode: "translation",
      isPlayerChromeHidden: chromeHidden,
      isPanelOpen: false,
      visualizerOpacity: 1,
    }),
    [chromeHidden],
  );
  const paused = !isPlaying || concealed;

  const latestRef = useRef<LatestStageState>({
    theme,
    themeDto,
    duration,
    coverUrl,
    paused,
    settingsValues,
    surface,
    display,
    audioPower,
    audioBands,
  });
  latestRef.current = {
    theme,
    themeDto,
    duration,
    coverUrl,
    paused,
    settingsValues,
    surface,
    display,
    audioPower,
    audioBands,
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !entry) return undefined;
    setFailed(false);
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    const baseStyle = document.createElement("style");
    baseStyle.textContent = ":host{display:block;position:absolute;inset:0;}";
    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.inset = "0";
    container.style.overflow = "hidden";
    container.dataset.foliumOwner = entry.modId;
    container.dataset.foliumKind = "visualizer";
    container.dataset.foliumEntry = `${entry.modId}:${entry.entryId}`;
    applyThemeVariables(host, latestRef.current.theme);
    applyThemeVariables(container, latestRef.current.theme);
    shadow.replaceChildren(baseStyle, container);
    containerRef.current = container;

    const prefix = `[FoliaMod:${entry.modId}]`;
    const reportError = (context: string, error: unknown) => {
      console.error(`${prefix} ${context}`, error);
    };
    let disposed = false;
    let mountDisposer: ModDisposer | undefined;
    const cleanupCallbacks = new Set<ModDisposer>();
    const changeListeners = new Set<() => void>();
    const frameListeners = new Set<(timestamp: number) => void>();
    const resizeListeners = new Set<(size: ModResizeSize) => void>();
    const lyricUnsubscribers = new Set<() => void>();
    const intervalIds = new Set<number>();
    let rafId = 0;
    let initialResizeFrame = 0;
    let resizeObserver: ResizeObserver | null = null;

    const guard =
      <Args extends unknown[]>(listener: (...args: Args) => void, context: string) =>
      (...args: Args) => {
        if (disposed) return;
        try {
          listener(...args);
        } catch (error) {
          reportError(context, error);
        }
      };

    const notifyChange = () => {
      if (disposed) return;
      for (const listener of [...changeListeners]) {
        guard(listener, "onChange listener")();
      }
    };

    const frameStep = (timestamp: number) => {
      rafId = 0;
      if (disposed) return;
      for (const listener of [...frameListeners]) {
        if (disposed) break;
        guard(listener, "onFrame listener")(timestamp);
      }
      if (!disposed && frameListeners.size > 0) rafId = requestAnimationFrame(frameStep);
    };

    const ensureFrameLoop = () => {
      if (!rafId && !disposed && frameListeners.size > 0) rafId = requestAnimationFrame(frameStep);
    };

    const containerSize = (): ModResizeSize => ({
      width: Math.max(1, container.clientWidth),
      height: Math.max(1, container.clientHeight),
    });

    const notifyResize = (size?: ModResizeSize) => {
      if (disposed) return;
      const next = size ?? containerSize();
      for (const listener of [...resizeListeners]) {
        guard(listener, "onResize listener")(next);
      }
    };

    const ensureResize = () => {
      if (disposed) return;
      if (!resizeObserver && typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver((entries) => {
          const rect = entries[0]?.contentRect;
          if (rect)
            notifyResize({ width: Math.max(1, rect.width), height: Math.max(1, rect.height) });
          else notifyResize();
        });
        resizeObserver.observe(container);
      }
      if (!initialResizeFrame) {
        initialResizeFrame = requestAnimationFrame(() => {
          initialResizeFrame = 0;
          notifyResize();
        });
      }
    };

    const audioBandsValue: ModAudioBands = { bass: 0, lowMid: 0, mid: 0, vocal: 0, treble: 0 };
    const audio: ModAudio = {
      getPower: () => normalizeAudio(latestRef.current.audioPower?.get()),
      getBands: () => {
        const source = latestRef.current.audioBands;
        audioBandsValue.bass = normalizeAudio(source?.bass.get());
        audioBandsValue.lowMid = normalizeAudio(source?.lowMid.get());
        audioBandsValue.mid = normalizeAudio(source?.mid.get());
        audioBandsValue.vocal = normalizeAudio(source?.vocal.get());
        audioBandsValue.treble = normalizeAudio(source?.treble.get());
        return audioBandsValue;
      },
      getSpectrum: () => {
        const spectrum = latestRef.current.audioBands?.spectrum?.get();
        return spectrum && spectrum.length > 0 ? spectrum : null;
      },
    };

    const destroy = () => {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (initialResizeFrame) cancelAnimationFrame(initialResizeFrame);
      resizeObserver?.disconnect();
      resizeObserver = null;
      intervalIds.forEach((id) => window.clearInterval(id));
      intervalIds.clear();
      lyricUnsubscribers.forEach((off) => {
        try {
          off();
        } catch (error) {
          reportError("onLyricTime cleanup failed", error);
        }
      });
      lyricUnsubscribers.clear();
      frameListeners.clear();
      resizeListeners.clear();
      changeListeners.clear();
      disposeValue(mountDisposer);
      mountDisposer = undefined;
      for (const cleanup of [...cleanupCallbacks].reverse()) disposeValue(cleanup);
      cleanupCallbacks.clear();
      if (containerRef.current === container) containerRef.current = null;
      if (notifyRef.current === notifyChange) notifyRef.current = null;
      updateThemeRef.current = null;
      container.remove();
    };

    const subscribeChange = (listener: () => void): ModDisposer => {
      const wrapped = guard(listener, "onChange listener");
      changeListeners.add(wrapped);
      return () => {
        changeListeners.delete(wrapped);
      };
    };

    const subscribeLyricTime = (listener: (seconds: number) => void): ModDisposer => {
      const wrapped = guard(listener, "lyric time listener");
      const unsubscribe = currentTime.on("change", wrapped);
      const off = () => {
        lyricUnsubscribers.delete(off);
        unsubscribe();
      };
      lyricUnsubscribers.add(off);
      return off;
    };

    const lyricTime = {
      get: () => currentTime.get(),
      on: (listener: (seconds: number) => void) => subscribeLyricTime(listener),
    };
    const currentTimeAlias = {
      get: () => currentTime.get(),
      on: (_event: "change", listener: (seconds: number) => void) => subscribeLyricTime(listener),
    };

    const ctx: ModStageContext = {
      lines,
      song: {
        id: songId,
        title: songTitle,
        artist: songArtist,
        album: null,
        source: null,
        ref: null,
      } satisfies ModSong,
      staticMode: false,
      staticLineIndex: null,
      seed: seed ?? songId ?? null,
      isPreview: false,
      lyricTime,
      currentTime: currentTimeAlias,
      playbackTime: lyricTime,
      getDuration: () => Math.max(0, latestRef.current.duration),
      getLineIndex: () => lineIndexRef.current,
      isPaused: () => latestRef.current.paused,
      getTheme: () => latestRef.current.themeDto,
      getSubtitleTheme: () => latestRef.current.themeDto,
      getCoverUrl: () => latestRef.current.coverUrl || null,
      getDisplay: () => latestRef.current.display,
      getSettings: () => latestRef.current.settingsValues,
      getSurface: () => latestRef.current.surface,
      getLayout: () => null,
      audio,
      onLyricTime: (listener) => {
        return subscribeLyricTime(listener);
      },
      onChange: subscribeChange,
      subscribe: subscribeChange,
      onFrame: (listener) => {
        const wrapped = guard(listener, "onFrame listener");
        frameListeners.add(wrapped);
        ensureFrameLoop();
        return () => {
          frameListeners.delete(wrapped);
        };
      },
      onResize: (listener) => {
        const wrapped = guard(listener, "onResize listener");
        resizeListeners.add(wrapped);
        ensureResize();
        return () => {
          resizeListeners.delete(wrapped);
        };
      },
      every: (ms, listener) => {
        const delay = Math.min(2_147_483_647, Math.max(16, Number(ms) || 16));
        const wrapped = guard(listener, "every listener");
        const id = window.setInterval(wrapped, delay);
        intervalIds.add(id);
        return () => {
          intervalIds.delete(id);
          window.clearInterval(id);
        };
      },
      onDispose: (disposer) => {
        if (typeof disposer !== "function") return;
        if (disposed) {
          disposeValue(disposer);
          return;
        }
        cleanupCallbacks.add(disposer);
      },
    };

    notifyRef.current = notifyChange;
    updateThemeRef.current = (nextTheme) => {
      if (disposed) return;
      applyThemeVariables(host, nextTheme);
      applyThemeVariables(container, nextTheme);
      notifyChange();
    };

    let cancelled = false;
    loadModActivation(entry)
      .then((activated) => {
        if (disposed || cancelled) return undefined;
        const def = activated.defs.get(entry.entryId);
        if (!def) throw new Error(`visualizer ${entry.entryId} was not registered`);
        const result = def.mount(container, ctx);
        if (result && typeof (result as { then?: unknown }).then === "function") {
          return Promise.resolve(result as Promise<void | ModDisposer>).then((disposer) => {
            if (typeof disposer !== "function") return;
            if (disposed) disposeValue(disposer);
            else mountDisposer = disposer;
          });
        }
        if (typeof result === "function") {
          if (disposed) disposeValue(result);
          else mountDisposer = result;
        }
        return undefined;
      })
      .then(() => {
        if (!disposed) notifyStageReady();
      })
      .catch((error) => {
        if (disposed) return;
        reportError("failed to start visualizer", error);
        setFailed(true);
        notifyStageReady();
        destroy();
      });

    return () => {
      cancelled = true;
      destroy();
    };
  }, [entry, lines, seed, songId, songTitle, songArtist, currentTime]);

  useEffect(() => {
    updateThemeRef.current?.(theme);
  }, [theme]);

  useEffect(() => {
    notifyRef.current?.();
  }, [lineIndex, isPlaying, concealed, chromeHidden, duration, coverUrl, settingsValues, display]);

  const fallbackText = lineIndex >= 0 && lineIndex < lines.length ? lines[lineIndex].fullText : "";
  const showFallback = failed || !entry;

  return (
    <div className="absolute inset-0">
      <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />
      {showFallback ? (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-10 text-center"
          style={{
            color: theme.primaryColor,
            fontFamily: resolveThemeFontStack(theme),
            fontWeight: resolveThemeFontWeight(theme, 700),
            fontSize: "clamp(1.8rem, 5vw, 4.8rem)",
          }}
        >
          {fallbackText}
        </div>
      ) : null}
    </div>
  );
};

export default FoliaModStage;
