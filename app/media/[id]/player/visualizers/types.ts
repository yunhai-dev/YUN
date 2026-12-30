export const BUILTIN_VISUALIZER_MODES = [
  "sonnet",
  "diorama",
  "tilt",
  "monet",
  "tempera",
  "partita",
  "cadenza",
  "cappella",
  "claddagh",
  "classic",
  "nebbia",
  "miro",
  "fume",
  "hanabi",
  "lumiere",
  "machi",
  "still",
  "pendolo",
  "metaphor",
  "tune",
] as const;

export type BuiltinVisualizerMode = (typeof BUILTIN_VISUALIZER_MODES)[number];
export type ModVisualizerMode = `mod:${string}`;
export type VisualizerMode = BuiltinVisualizerMode | ModVisualizerMode;

export const isBuiltinVisualizerMode = (value: string): value is BuiltinVisualizerMode =>
  (BUILTIN_VISUALIZER_MODES as readonly string[]).includes(value);

export const isModVisualizerMode = (value: string): value is ModVisualizerMode =>
  value.startsWith("mod:");
