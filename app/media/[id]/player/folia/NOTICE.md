# Third-party notice

The code in this directory is vendored from **Folia**:

- Project: Folia (https://github.com/chthollyphile/folia-major)
- Version: 0.8.4 (selected visualizer updates from 0.8.5/0.8.6 are ported below;
  the font-stroke handwriting service `services/fontStrokes`, `services/analysis/strokesWgsl`,
  its Dexie cache and the per-style handwriting toggles are not vendored)
- License: GNU Affero General Public License v3.0 (see `LICENSE` in this directory)
- Modifications: removed application shell, settings panels, i18n and song-transition UI;
  rewrote import paths; replaced missing app-level services with neutral stubs
  (`stores/motionSignals.ts`, `services/beatFx/*`); reimplemented `sonnet/sonnetIcons.ts`
  without `react-dom/server` (icons are serialised from lucide's `__iconNode` into SVG data
  URLs); adjusted one
  regex literal in `utils/lyrics/wordSegmentation.ts` for the project's TS target.
  `tilt/VisualizerTilt.tsx` drops the shell and subtitle overlay and is hosted by
  `FoliaTilt.tsx`; `utils/lyrics/sentenceLayout.ts` inlines the `LyricLayoutUnit` type it needs.
  `monet/*` drops the shell, settings panel, i18n, tooltip kit, song hand-off and asset stores,
  and is hosted by `FoliaMonet.tsx`; its chrome-visibility helper is inlined into
  `monet/VisualizerMonet.tsx`.
  `tempera/*` drops the shell, subtitle overlay, settings panel, i18n, song-hand-off service,
  cover-colour extraction and IndexedDB layer images, is hosted by `FoliaTempera.tsx`, and
  replaces the app-level Pixi host/song-commit hooks with a local lifecycle in
  `tempera/VisualizerTempera.tsx`.
  `partita/*`, `cadenza/*`, `cappella/*`, `claddagh/*`, `classic/*`, `nebbia/*`, `fume/*`,
  `hanabi/*`, `lumiere/*`, `machi/*`, `pendolo/*` and `still/*` each drop the shell, subtitle
  overlay, settings panel, i18n and preview/first-frame markers, are hosted by their matching
  `Folia<Mode>.tsx`, and share the local font wrapper and props contract described above.
  `metaphor/*` (added upstream in 0.8.0) drops the registry entry, settings panel, i18n, style
  switch transition and song-hand-off shared props; `FoliaMetaphor.tsx` hosts the runtime with the
  local audio-signal bridge and line index. `utils/whenIdle.ts` is vendored as-is;
  `services/beatFx/beatEffects.ts` only gains the unused `metaphorAnnihilation` id.
  The 0.8.2 fixes for Sonnet/Hanabi/Lumiere filter resolution and antialiasing, Sonnet's
  viewport-based tear/halftone layout, and Monet's title shadow and cover pipeline are applied;
  see `docs/plan/folia-0.8.2-visual-fixes.md` for the source commits.
  `tune/*` (added upstream in 0.8.3/0.8.4) drops `entry.tsx`, `TuneSettingsPanel.tsx`, i18n, the
  tuning registry, quick controls and the shown-scene registry; `FoliaTune.tsx` hosts the runtime
  with the local audio-signal bridge and line index. `tune/tuning.ts` is reduced to the character,
  scene and keyword-colour types plus `DEFAULT_TUNE_TUNING`; `tune/runtime.ts` defines local
  `RuntimeProps`/`TuneRuntime` contracts and fetches the pixel font from
  `public/tune/fusion-pixel-10px.fpx` (OFL texts in `public/licenses/tune/`) instead of Vite `?url`;
  the `__tuneDebug` hook uses `process.env.NODE_ENV !== 'production'`.
  `utils/oklab.ts` is vendored and `utils/themeColorMath.ts` gains `hexToOklch`, `oklchToHex` and
  `adjustOklchLightnessForContrast` for Tune's keyword contrast solver. Partita's layout cache is
  now `PartitaLayoutCache` with a last-request fast path, and its grapheme count is computed only
  for chaotic themes. `services/beatFx/beatEffects.ts` gains the unused `tuneActorBeat` id.
  Nomand's new `ascii` background effect, the settings playground UI and the beat-analysis source
  changes from 0.8.3/0.8.4 are not ported: the local Nomand background exposes no effect picker
  and keeps its default dithering tuning, and the beat engine remains a neutral stub.
  `mods/*` and `FoliaModStage.tsx` are a local Folium pure-visualizer compatibility layer:
  they implement the small `folium` client shim (`visualizers`/`settingsSections` registries,
  `lyrics` and `theme` helpers, `visualizer.getRenderQuality`) and the `ctx` stage subset used by
  permission-free client visualizer mods. The 16 kept pure-render mods are vendored
  unmodified under `public/folia-mods/<modId>/` from the Folium marketplace
  (https://folium-compound.cielaniska.top/?c=visualizer; previews and signatures removed) and keep
  their own licenses/readmes; see `public/folia-mods/NOTICE.md` for the per-mod attribution and
  `scripts/sync-folia-mods.mjs` for refreshing them. The marketplace sync also excludes the 25
  modes removed by site configuration (`EXCLUDED_MOD_IDS` in that script). Mods requiring
  permissions, a Node `main` entry, network/playback services or a background picker are excluded. Mods without a license file
  in the marketplace distribution are listed explicitly in that NOTICE.
  Two directories were renamed because Next.js treats their upstream names as route-special:
  `hanabi/text/` → `hanabi/textLayers/` (with `layout.ts` → `textLayout.ts`) and
  `lumiere/text/` → `lumiere/textLayers/`; the Machi scene `layout.ts` files became
  `sceneLayout.ts` for the same reason.
  From 0.8.5/0.8.6 the non-handwriting visual effects are ported: `miro/*` (new lyric style,
  hosted by `FoliaMiro.tsx`; per-character reveal replaces the font-stroke handwriting path),
  Nebbia's direct write (`directWrite`), snow-night street scene (`behind: "snowNight"`), day/night
  street palette, snow ground/ride fallback (`nebbiaSnowRide.ts`), and Monet's portrait loader
  retry/cancel fix (`monet/monetPortraitLoader.ts`). The local `folia/styleTuning.ts` store and
  `PlayerSettingsPanel` controls expose the new Nebbia/Miro options.
  `services/lucideIconResolver.ts` is implemented locally against a closed 37-icon vocabulary,
  using static deep imports of `lucide-react` icon modules.
  Additional neutral stubs: `services/analysis/{drumHits,vocalEnvelope}`,
  `stores/useVisualizerSettingsStore.ts`,
  `pixi/firstFrameStub.ts`, `tuningDefinition.ts`, `utils/lyrics/parserCore.ts` (interlude
  predicate only), `utils/lyrics/glowBlurQuantize` consumers and `utils/themeColorMath.ts`.
  Shared hosts `songHandover.ts` and `pixi/pixiRuntimeHost.ts` are vendored as-is apart from the
  first-frame stub. Cappella's Vite `import.meta.glob` assets were replaced with explicit static
  imports (`cappella/avatarImages.ts`, `cappella/emoImages.ts`) preserving selection order.
  The `/media` list page also adapts the upstream library wall: the 12-slot block templates and
  reflections from `components/wall/blockTemplates.ts`, the infinite field period and culling from
  `components/wall/layout.ts`, the slot item sequence from `components/wall/startTile.ts`, the wall
  camera metrics from `library/suites/bravais/bravaisConstants.ts`, and the poster/shade/badge
  presentation from `components/wall/wall.css`, reimplemented in
  `src/app/media/mediaWallGeometry.ts` and `src/app/media/MediaLibrary.tsx` against this site's
  static media catalog and playback routes.

This project's source code is distributed under AGPL-3.0 (see the repository root `LICENSE`).
Distributing a build that includes this directory requires complying with the AGPL-3.0 for
this code, including providing its complete corresponding source. The project's written
content under `src/content/` is separately licensed CC BY-NC-SA 4.0.
