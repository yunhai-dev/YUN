# Media Migration Plan

## Goal & Acceptance

- Migrate the original `/media` music wall and `/media/[id]` visualizer player from `../YUN` while keeping the original immersive dark, full-screen experience (site header intentionally hidden; wall carries its own chrome).
- Preserve the complete media catalog (296 tracks), Folia visualizer modes/backdrops/mods, playback engine (dual-deck crossfade + Media Session), lyrics/palette caching, cover-flight transitions, and static metadata/JSON-LD.
- Acceptance: `/media` and all 296 `/media/[id]` static routes build; TypeScript, lint, format, and production build pass.

## Architecture & Data Flow

- Routes live in `app/media/` (outside `(reading)` so no light reading shell/header):
  - `layout.tsx` mounts `PlaybackProvider` (dual `<audio>` decks surviving track navigation), `VisualizerStageProvider` (keeps Pixi/Three/WebGL stage alive while switching tracks), `MediaFlightBridge`, and `<Toaster />`.
  - `page.tsx` renders `MediaLibrary` (believable pan/tilt collage wall, drag/wheel/keyboard navigation, search, session focus restore).
  - `[id]/page.tsx` is a sync shell wrapping `MediaDetailContent` in `<Suspense>`; `MusicDetail` binds track audio/lyrics to the shared stage.
- Data: `data/media.ts` (`getAllMediaItems`, `getMediaItemById`, 296 items using remote RustFS content URLs), `data/mediaThemes/*` (preset per-track palettes/fonts/word colors/icon vocab), `types/media.ts`.
- Assets: `public/folia-mods/**` (17 dynamic visualizer mods + manifests), `public/tune/fusion-pixel-10px.fpx`; missing `/nebbia-strokes.json` falls back to skeleton tracing as in the original source.
- Routing adaptation: `next-view-transitions` was not part of this repo, so `MediaLibrary`, `VisualizerPlayer`, and `PlaybackProvider` use `next/link` + `useRouter` from `next/navigation`, and media links drop trailing slashes (`/media`, `/media/[id]`). The rAF cover-flight overlay in `mediaCoverFlight.ts` remains the cross-route visual handoff.

## Phases

1. Copy original media app tree, data, themes, types and helpers (`lib/getImgColor.ts`, `data/baseUrl.ts`, `types/lucide-deep-imports.d.ts`); copy Folia mods and tune font assets to `public/`.
2. Install media dependencies (`pixi.js@8.23.0`, `framer-motion@12.43.0`, `three@0.167.1` + `@types/three@0.186.0`, `@react-three/fiber@9.8.2`, `@paper-design/shaders{,-react}@0.0.80`, `@chenglou/pretext@0.0.9`, `twgl.js@7.0.0`, `react-hotkeys-hook@5.4.0`).
3. Adapt imports/routes for Next.js 16 / App Router: strip trailing slashes, move media metadata import to `@/lib/site`, fix React 19 ref types, and wrap `[id]` param access in `<Suspense>` for instant navigation.
4. Scoped `.oxlintrc.json` overrides for the vendored visualizer source (rules downgraded to warnings to keep `bun run lint` at 0 errors).
5. Verify format, lint, typecheck and production build; confirm all 296 media detail pages are generated.

## Visual Quality Notes

- Sonnet/WebGL lyric styles render at `textureResolution (1.5×) × prefs.renderScale`, then snap down to the Pixi power-of-two texture pool. The original player default (`renderScale: 0.5` → 0.75× before snapping, often ~0.57×) made glyph edges soft/grey on high-DPR screens; the migrated default is now `1×` (`高清 1×`), with `0.5×` / `0.75×` still available for low-power devices.
- Folia theme primary text color is now pure `#ffffff` (instead of `#f2f5fb`) for stronger lyric brightness against dark themed backdrops.
- Sonnet keeps the cyan/red fringe during glyph entry and fades it out entirely as each glyph settles.

## Verification

- `bun run format:check`
- `bun run lint`
- `bunx tsc --noEmit`
- `bun run build` (routes: `/media`, `/media/[id]` + 296 static track pages)

## Risks & Rollback

- Media relies on browser audio/Web Audio, Canvas/WebGL/Pixi/Three, dynamic mod module loading from `/folia-mods`, and remote RustFS media URLs; static build passing does not validate runtime playback or GPU visualizers. Manual browser smoke requires permission.
- Missing `/nebbia-strokes.json` uses the original skeleton fallback; original repo did not include that generated file.
- View-transition CSS for media handoff/flight was not ported because the project does not wrap routes with `next-view-transitions`; the custom flight overlay still handles wall ↔ player transitions.
- Rollback: remove `app/media`, `data/media.ts`, `data/mediaThemes`, `data/baseUrl.ts`, `lib/getImgColor.ts`, `types/media.ts`, `types/lucide-deep-imports.d.ts`, `public/folia-mods`, `public/tune`, and the added media dependencies.
