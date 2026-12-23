// Minimal local tuning definition for Tune (vendored from Folia's tune/tuning.ts). Folia's tuning
// registry and settings panel are not part of this port, so only the defaults and value types remain.

// A single choice owns both the actor and the scenery accents; the scene is picked by the song unless fixed.
export const characters = [
  "original",
  "chatgpt",
  "claude",
  "deepseek",
  "gemini",
  "folia",
  "kimi",
  "glm",
] as const;
export type Character = (typeof characters)[number];
/** In the order of the runtime's scene numbers: flight 0, hills 1, room 2, snow 3. */
export const scenes = ["flight", "hills", "room", "snow"] as const;
export type SceneChoice = "auto" | (typeof scenes)[number];
/** `keywordColors`: the theme's keyword colours on the lyrics (wordColors), on unless turned off. */
export type TuneTuning = { character: Character; scene: SceneChoice; keywordColors: boolean };
export const DEFAULT_TUNE_TUNING: TuneTuning = {
  character: "original",
  scene: "auto",
  keywordColors: true,
};
