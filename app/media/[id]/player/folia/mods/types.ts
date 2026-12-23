import type { ModVisualizerMode } from "../../visualizers/types";

export interface ModSettingOption {
  value: string;
  label: string;
}

export type ModSettingValue = string | number | boolean;

export interface ModSettingField {
  key: string;
  type: "number" | "text" | "boolean" | "select" | "color";
  label: string;
  description?: string;
  group?: string;
  defaultValue: ModSettingValue;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  options?: ModSettingOption[];
}

export interface ModHostLayers {
  background: boolean;
  subtitles: boolean;
}

export interface ModManifestEntry {
  modeId: ModVisualizerMode;
  modId: string;
  entryId: string;
  client: string;
  label: string;
  order: number;
  hostLayers: ModHostLayers;
  settings: ModSettingField[];
  modName: string;
  version: string;
  author: string;
  folia: string;
  license: string;
  licenseFile: string | null;
  experimental: string[];
  source: string;
}

export interface ModManifest {
  version: number;
  source: string;
  generatedAt?: string;
  mods: ModManifestEntry[];
}

export interface ModSong {
  id: string;
  title: string;
  artist: string;
  album: null;
  source: null;
  ref: null;
}

export interface ModDisplay {
  showText: boolean;
  lyricsFontScale: number;
  subtitleFontScale: number;
  subtitleOverlayOpacity: number;
  subtitleOverlayBackground: boolean;
  subtitleUpcomingLyricsBlur: boolean;
  showHarmonySubtitle: boolean;
  harmonySubtitleBackground: boolean;
  showSubtitleTranslation: boolean;
  hideTranslationSubtitle: boolean;
  subtitleContentMode: "translation";
  isPlayerChromeHidden: boolean;
  isPanelOpen: boolean;
  visualizerOpacity: number;
}

export interface ModSurface {
  transparent: boolean;
  hostBackground: boolean;
}

export interface ModAudioBands {
  bass: number;
  lowMid: number;
  mid: number;
  vocal: number;
  treble: number;
}

export interface ModAudio {
  getPower(): number;
  getBands(): ModAudioBands;
  getSpectrum(): Uint8Array | null;
}

export interface ModTheme {
  name: string;
  backgroundColor: string;
  primaryColor: string;
  accentColor: string;
  secondaryColor: string;
  fontStyle: "sans" | "serif" | "mono";
  fontFamily?: string;
  fontFamilyStack?: string[];
  fontWeight?: number;
  animationIntensity: "calm" | "normal" | "chaotic";
  wordColors?: { word: string; color: string }[];
  lyricsIcons?: string[];
  provider?: string;
  description?: string;
  isDaylight: boolean;
}

export interface ModResizeSize {
  readonly width: number;
  readonly height: number;
}

export type ModDisposer = () => void;

export interface ModStageContext {
  readonly lines: readonly unknown[];
  readonly song: ModSong | null;
  readonly staticMode: boolean;
  readonly staticLineIndex: number | null;
  readonly seed: string | null;
  readonly isPreview: boolean;
  readonly lyricTime: {
    get(): number;
    on(listener: (seconds: number) => void): ModDisposer;
  };
  /** Legacy MotionValue-like alias still read by older visualizers. */
  readonly currentTime: {
    get(): number;
    on(event: "change", listener: (seconds: number) => void): ModDisposer;
  };
  readonly playbackTime: {
    get(): number;
    on(listener: (seconds: number) => void): ModDisposer;
  };
  getDuration(): number;
  getLineIndex(): number;
  isPaused(): boolean;
  getTheme(): ModTheme;
  getSubtitleTheme(): ModTheme;
  getCoverUrl(): string | null;
  getDisplay(): ModDisplay;
  getSettings(): Record<string, ModSettingValue>;
  getSurface(): ModSurface;
  getLayout(): null;
  readonly audio: ModAudio;
  onLyricTime(listener: (seconds: number) => void): ModDisposer;
  onChange(listener: () => void): ModDisposer;
  subscribe(listener: () => void): ModDisposer;
  onFrame(listener: (timestamp: number) => void): ModDisposer;
  onResize(listener: (size: ModResizeSize) => void): ModDisposer;
  every(ms: number, listener: () => void): ModDisposer;
  onDispose(disposer: ModDisposer): void;
}

export interface ModVisualizerDef {
  id: string;
  label?: Record<string, string | undefined> | string;
  order?: number;
  hostLayers?: { background?: boolean; subtitles?: boolean };
  settings?: unknown[];
  mount(
    container: HTMLElement,
    ctx: ModStageContext,
  ): void | ModDisposer | Promise<void | ModDisposer>;
}

export interface ModSettingAccess {
  readonly schema: readonly unknown[];
  get(): Record<string, ModSettingValue>;
  set(patch: Record<string, unknown>): void;
  reset(): void;
  onChange(listener: () => void): ModDisposer;
}
