import type { Line, Theme } from "../types";
import {
  buildWordColorRangesFromMatchers,
  prepareWordColorMatchers,
  resolveWordColor as resolveLocalWordColor,
  type WordColorCjkMatchMode,
} from "../wordColoring";
import {
  resolveThemeFontStack,
  resolveThemeFontWeight,
  resolveThemeTranslationFontStack,
} from "../utils/fontStacks";
import { getLineRenderEndTime } from "../utils/lyrics/renderHints";
import { segmentLyricWords } from "../utils/lyrics/wordSegmentation";
import { getModClientUrl } from "./catalog";
import { normalizeSettingFields, resolveModSettingValues } from "./modSettings";
import type {
  ModManifestEntry,
  ModSettingAccess,
  ModSettingField,
  ModSettingValue,
  ModVisualizerDef,
} from "./types";

interface ModModule {
  default?: (folium: unknown) => unknown;
  activate?: (folium: unknown) => unknown;
}

export interface ActivatedMod {
  defs: Map<string, ModVisualizerDef>;
}

const activationCache = new Map<string, Promise<ActivatedMod>>();

/**
 * Runtime imports are intentionally kept opaque to Next's bundler: mod clients live under
 * `public/folia-mods/` and import their own sibling files or vendor libraries by relative URL.
 */
const importExternalModule = (url: string): Promise<ModModule> =>
  import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url) as Promise<ModModule>;

const disposeValue = (value: unknown) => {
  if (typeof value === "function") {
    try {
      (value as () => void)();
    } catch {
      // A failed cleanup must not break the host.
    }
  }
};

const createSettingAccess = (rawSettings: unknown): ModSettingAccess => {
  const fields: ModSettingField[] = normalizeSettingFields(rawSettings);
  const defaults = resolveModSettingValues(fields, {});
  let values = defaults;
  const listeners = new Set<() => void>();
  const emit = () => {
    listeners.forEach((listener) => {
      try {
        listener();
      } catch (error) {
        console.error("[FoliaMod] settings listener failed", error);
      }
    });
  };
  return {
    schema: fields,
    get: () => values,
    set: (patch) => {
      if (!patch || typeof patch !== "object") return;
      values = resolveModSettingValues(fields, { ...values, ...patch });
      emit();
    },
    reset: () => {
      values = defaults;
      emit();
    },
    onChange: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
};

const wordColorOptions = (options: unknown): { cjkMatchMode?: WordColorCjkMatchMode } => {
  if (!options || typeof options !== "object") return {};
  const mode = (options as { cjkMatchMode?: unknown }).cjkMatchMode;
  if (mode === "target-contains-token" || mode === "bidirectional-contains" || mode === "exact") {
    return { cjkMatchMode: mode };
  }
  return {};
};

const fontTheme = (value: unknown): Pick<Theme, "fontStyle" | "fontFamily" | "fontFamilyStack"> => {
  const record = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const fontStyle =
    record.fontStyle === "serif" || record.fontStyle === "mono" ? record.fontStyle : "sans";
  const fontFamily = typeof record.fontFamily === "string" ? record.fontFamily : undefined;
  const fontFamilyStack = Array.isArray(record.fontFamilyStack)
    ? record.fontFamilyStack.filter((item): item is string => typeof item === "string")
    : undefined;
  return { fontStyle, fontFamily, fontFamilyStack };
};

const weightTheme = (value: unknown): Pick<Theme, "fontWeight"> => {
  const record = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  return { fontWeight: typeof record.fontWeight === "number" ? record.fontWeight : undefined };
};

const lineShape = (
  value: unknown,
): Pick<Line, "fullText" | "wordSegments" | "autoWordSegments"> => {
  const record = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  return {
    fullText: typeof record.fullText === "string" ? record.fullText : "",
    wordSegments: Array.isArray(record.wordSegments)
      ? record.wordSegments.filter((item): item is string => typeof item === "string")
      : undefined,
    autoWordSegments: Array.isArray(record.autoWordSegments)
      ? record.autoWordSegments.filter((item): item is string => typeof item === "string")
      : undefined,
  };
};

const lineList = (value: unknown): Array<Line & { startTime: number; endTime: number }> =>
  Array.isArray(value) ? (value as Array<Line & { startTime: number; endTime: number }>) : [];

const createLyricsHelpers = () => ({
  getLineRenderEndTime: (line: unknown) =>
    getLineRenderEndTime(line && typeof line === "object" ? (line as Line) : null),
  segmentWords: (line: unknown) => segmentLyricWords(lineShape(line)),
  getUpcomingLine: (lines: unknown, lineIndex: number, time: number) => {
    const list = lineList(lines);
    const start = Math.max(0, lineIndex + 1);
    for (let index = start; index < list.length; index += 1) {
      if (list[index].startTime > time) return list[index];
    }
    return null;
  },
  getUpcomingLines: (lines: unknown, lineIndex: number, count = 2) => {
    const list = lineList(lines);
    const start = Math.max(0, lineIndex + 1);
    return list.slice(start, start + Math.max(0, count));
  },
  getRecentCompletedLine: (lines: unknown, _lineIndex: number, time: number) => {
    const list = lineList(lines);
    for (let index = list.length - 1; index >= 0; index -= 1) {
      if (list[index].endTime <= time) return list[index];
    }
    return null;
  },
  buildWordColorRanges: (fullText: unknown, wordColors: unknown) => {
    if (typeof fullText !== "string" || !fullText) return [];
    return buildWordColorRangesFromMatchers(
      fullText,
      prepareWordColorMatchers(
        Array.isArray(wordColors) ? (wordColors as Theme["wordColors"]) : undefined,
      ),
    );
  },
  resolveWordColor: (
    wordText: string,
    wordColors: unknown,
    fallbackColor: string,
    options?: unknown,
  ) =>
    resolveLocalWordColor(
      wordText,
      Array.isArray(wordColors) ? (wordColors as Theme["wordColors"]) : undefined,
      fallbackColor,
      wordColorOptions(options),
    ),
  parse: () => Promise.reject(new Error("lyrics.parse is not available in this port")),
  isPureMusicText: () => false,
});

const createThemeHelpers = () => ({
  resolveFontStack: (theme: unknown) => resolveThemeFontStack(fontTheme(theme)),
  resolveTranslationFontStack: (theme: unknown) =>
    resolveThemeTranslationFontStack(fontTheme(theme)),
  resolveFontWeight: (theme: unknown, fallback = 700) =>
    resolveThemeFontWeight(weightTheme(theme), fallback),
});

const createFoliumObject = (entry: ModManifestEntry, defs: Map<string, ModVisualizerDef>) => {
  const modId = entry.modId;
  const prefix = `[FoliaMod:${modId}]`;
  const handleFor = (id: string) => ({
    id: `${modId}:${id}`,
    unregister() {},
  });

  const visualizerRegistry = {
    register(def: unknown) {
      if (!def || typeof def !== "object")
        throw new Error("visualizers.register: invalid definition");
      const candidate = def as Partial<ModVisualizerDef>;
      if (typeof candidate.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(candidate.id)) {
        throw new Error("visualizers.register: invalid id");
      }
      if (typeof candidate.mount !== "function") {
        throw new Error("visualizers.register: mount must be a function");
      }
      const normalized: ModVisualizerDef = {
        id: candidate.id,
        label: candidate.label,
        order: typeof candidate.order === "number" ? candidate.order : undefined,
        hostLayers: candidate.hostLayers,
        settings: Array.isArray(candidate.settings) ? candidate.settings : undefined,
        mount: candidate.mount,
      };
      defs.set(normalized.id, normalized);
      return handleFor(normalized.id);
    },
  };

  const settingsSectionRegistry = {
    register(def: unknown) {
      const record = def && typeof def === "object" ? (def as Record<string, unknown>) : {};
      const id = typeof record.id === "string" ? record.id : "entry";
      return {
        ...handleFor(id),
        settings: createSettingAccess(record.settings),
      };
    },
  };

  const genericRegistry = {
    register(def: unknown) {
      const id =
        def && typeof def === "object" && typeof (def as { id?: unknown }).id === "string"
          ? (def as { id: string }).id
          : "entry";
      return handleFor(id);
    },
  };

  const registries = new Proxy(
    {
      visualizers: visualizerRegistry,
      settingsSections: settingsSectionRegistry,
    } as Record<string, unknown>,
    {
      get(target, prop) {
        if (typeof prop === "string" && Object.prototype.hasOwnProperty.call(target, prop)) {
          return target[prop];
        }
        return genericRegistry;
      },
    },
  );

  const experimentalRegistry = {
    register() {
      return handleFor("experimental");
    },
  };
  const experimental = new Proxy(
    {},
    {
      get() {
        return experimentalRegistry;
      },
    },
  );

  const lyricHelpers = createLyricsHelpers();
  const themeHelperFunctions = createThemeHelpers();

  const safeLog =
    (level: "info" | "warn" | "error" | "debug") =>
    (...args: unknown[]) => {
      const output = console[level] ?? console.log;
      try {
        output.call(console, prefix, ...args);
      } catch {
        // Logging must never break a mod.
      }
    };

  return {
    modId,
    host: { folium: { major: 1, minor: 10 }, folia: "0.8.4" },
    env: { context: "main" },
    log: {
      info: safeLog("info"),
      warn: safeLog("warn"),
      error: safeLog("error"),
      debug: safeLog("debug"),
    },
    registries,
    experimental,
    lyrics: lyricHelpers,
    theme: themeHelperFunctions,
    events: {
      on: () => () => {},
    },
    visualizer: {
      getRenderQuality: () => ({ scale: 1, antialias: "auto" }),
      listModes: () => [],
      getMode: () => "",
      getBackground: () => "latent",
      getAnimationIntensity: () => "normal",
    },
    every: () => () => {},
    onDispose: () => {},
  };
};

const activateMod = async (entry: ModManifestEntry): Promise<ActivatedMod> => {
  const defs = new Map<string, ModVisualizerDef>();
  const folium = createFoliumObject(entry, defs);
  const url = getModClientUrl(entry);
  const loadedModule = await importExternalModule(url);
  const activate = loadedModule.default ?? loadedModule.activate;
  if (typeof activate !== "function") {
    throw new Error(`mod ${entry.modId} has no activate export`);
  }
  await activate(folium);
  return { defs };
};

/** Imports and activates one mod's client module once per page load. */
export const loadModActivation = (entry: ModManifestEntry): Promise<ActivatedMod> => {
  const key = `${entry.modId}|${entry.client}`;
  const existing = activationCache.get(key);
  if (existing) return existing;
  const pending = activateMod(entry).catch((error) => {
    activationCache.delete(key);
    throw error;
  });
  activationCache.set(key, pending);
  return pending;
};

export { disposeValue };
export type { ModSettingValue };
