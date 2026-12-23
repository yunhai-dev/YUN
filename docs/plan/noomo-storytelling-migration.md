# Noomo Storytelling Migration

Source: `../YUN` (original Next.js site).

## Goals & Acceptance

- Reproduce the original storytelling experience in `yhnotes`:
  - `/` homepage (GSAP ScrollSmoother narrative + WebGL crystals + text animations)
  - `/contacts` 3D contact page (footer overlay + WebGL contact scene)
  - `/cases/[slug]` project introduction pages (7 case studies)
- Follow repository conventions:
  - Page/feature-specific styles encapsulated in styled-components components (`*.styles.ts`).
  - Reusable hooks extracted under `hooks/`; reusable UI under `components/`.
  - Universal styles/animations remain in the scoped `app/noomo-storytelling.css` design system.
- Preserve original content, interactions and asset paths (`/noomo/**`).

## Modules & Data Flow

- `lib/noomo/store.ts`: external store (`useSyncExternalStore`) driving shell, WebGL, cursor, audio.
- `components/noomo/NoomoExperienceShell.tsx`: installs `html/body.noomo-active`, GSAP ScrollSmoother, fixed WebGL canvas, header/menu, preloader, cursor, sound/audio, release spirit.
- `components/noomo/webgl/Sweet3Canvas.tsx` + `sweet3-runtime.js`: vendored WebGL runtime, synchronized from store frames/actions.
- `app/(storytelling)/layout.tsx`: mounts shell for `/`, `/contacts`, `/cases/[slug]`.
- `hooks/`: `use-noomo-store`, `use-noomo-navigation`, `use-window-size`, `use-case-video-stream`, `use-case-scroll-frost`.

## Phases

1. Dependencies/assets: install `gsap`, `react-icons`; copy `public/noomo`, stylesheet, WebGL runtime.
2. Shell/core: store, hooks, shell, cursor/preloader/audio/header/menu, styled canvas.
3. Home: hero, animated texts, footer, portal overlay; styled page root.
4. Contacts: styled page component matching original footer layout; contact transition via store.
5. Cases: data + case view with styled sections, video stream hook, navigation transitions.
6. Verification: lint, typecheck, format check, production build.

## Validation

- `bun run lint`, `bunx tsc --noEmit`, `bun run format:check`, `bun run build`.
- Routes `/`, `/contacts`, `/cases/clouisle` build statically.
- Manual dev smoke deferred (requires user permission to start dev server/browser).

## Risks / Rollback

- 11 MB WebGL/audio assets copied into `public/noomo` — rollback by deleting directory.
- Vendored runtime (`sweet3-runtime.js`) is minified 3rd-party code; ignored by lint.
- Header/menu links to routes not yet migrated (`/blog`, `/docs`, etc.) mirror original menu; they will 404 until those pages land.
- Removed menu features that depend on non-migrated subsystems (command palette search, hand-gesture control).
