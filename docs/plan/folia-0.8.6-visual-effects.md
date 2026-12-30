# Folia 0.8.6 visual effects (non-handwriting) port

## Goal & Acceptance

- Port upstream `chthollyphile/folia-major` v0.8.4 → v0.8.6 visualizer updates that do not depend on the new WebGPU font-stroke handwriting service (`services/fontStrokes`, `strokesWgsl`, Dexie cache).
- In scope:
  - New built-in style 米偌 (Miro): paper/wave backdrop, per-character reveal, snow-night backdrop, translation swap, transparent paper, keyword colours, theme colour mix. Stroke-order handwriting is intentionally deferred.
  - Nebbia (雾笺): direct writing on the frosted glass (`directWrite`), snow-night street scene (`behind: "snowNight"`), day/night street palette, snow ground/crystals and snow-ride fallback.
  - Nebbia/Miro tuning controls in the player settings panel backed by `folia/styleTuning.ts` (localStorage overrides).
  - Monet portrait loader retry/cancel fix from 0.8.6.
- Out of scope: font-stroke handwriting toggles for classic/partita/fume/cadenza/Nebbia/Miro, Dexie cache, WebGPU stroke inference, voice/drum analysis for snow-ride (local analysis stubs stay neutral).
- Acceptance: `bun run format:check`, `bun run lint`, `bunx tsc --noEmit`, `bun run build` pass; new style appears in the style picker and media player compiles.

## Modules & Data flow

- `app/media/[id]/player/folia/miro/*`: adapted Miro canvas renderer + snow backdrop; `FoliaMiro.tsx` host binds `currentTime`/`audioPower` from `useAudioSignals` and merges `styleTuning` overrides.
- `app/media/[id]/player/folia/nebbia/*`: upstream 0.8.6 non-fontStrokes shader/runtime changes.
- `app/media/[id]/player/folia/monet/*`: upstream 0.8.6 portrait loader/crossfade fix.
- Mode registration: `visualizers/types.ts`, `styles/VisualizerStageProvider.tsx`, `styles/PlayerSettingsPanel.tsx`.
- Shared helpers: `folia/types.ts` (`estimatedWordTiming`), `folia/adapters.ts`, `folia/utils/lyrics/alternateText.ts`, `folia/styleTuning.ts`.

## Phases

1. Shared types/helpers and Nebbia tuning/beat IDs.
2. Miro style (no stroke service) + registration.
3. Nebbia 0.8.6 updates trimmed of font-stroke paths.
4. Monet portrait loader fix.
5. Verify format, lint, typecheck, build; note visual/browser smoke not run.

## Verification

- `bun run format:check`
- `bun run lint`
- `bunx tsc --noEmit`
- `bun run build` (296 static `/media/[id]` routes still prerender)
- Browser/GPU visual smoke was not run (requires starting the dev server with permission).

## Risks & Rollback

- GPU shader paths cannot be validated by static checks; browser/GPU smoke needs a dev run.
- Snow-ride vocal/kick analysis stays inert because the port's analysis stubs return null.
- Rollback: revert the touched folia files and mode registration entries; no new dependencies or persistent data schema.
