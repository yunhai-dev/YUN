# Repository Guidelines

## Project Overview

`yhnotes` is a Next.js 16.5.3 App Router project (React 19.3.1). Migrated from the original `../YUN` site: the storytelling experience (`/` homepage, `/contacts` 3D contact page, `/cases/[slug]` project pages), the blog (`/blog` index, `/blog/[slug]` 174 articles), docs (`/docs` redirect → `/docs/[slug]`, 50 articles), tools (`/tools` + 15 local tool pages), and the `/media` music wall + `/media/[id]` visualizer player (296 tracks). Blog/docs/tools use a redesigned light reading surface; media keeps the original immersive dark full-screen wall/player. Other original routes (`/about`, `/api`, etc.) are not migrated yet.

Purpose: personal notes/portfolio site ("云云亦海") for YunHai.
Internationalization: **x18n** is the chosen i18n solution (not yet implemented in code).

## Architecture & Data Flow

- **Framework**: Next.js App Router at the repository root (`app/`), TypeScript, React Server Components by default; interactive storytelling is client-side.
- **Storytelling routes**: `app/(storytelling)/` route group wraps `/`, `/contacts`, `/cases/[slug]` in `NoomoExperienceShell` (GSAP ScrollSmoother, fixed WebGL canvas, header/site menu, preloader, liquid cursor, sound/audio engine, release spirit). `app/(storytelling)/cases/[slug]/page.tsx` statically generates all `NOOMO_CASES` slugs.
- **State/data flow**: `lib/noomo/store.ts` is a `useSyncExternalStore` store (`noomoStore`) plus a per-frame channel (`onFrame`) driving WebGL and DOM effects without React re-renders; `hooks/use-noomo-store.ts` exposes state to components. `components/noomo/webgl/Sweet3Canvas.tsx` wraps the vendored `sweet3-runtime.js` engine and syncs store transitions.
- **Navigation transitions**: `hooks/use-noomo-navigation.ts` provides `NoomoNavigationContext`; `NoomoExperienceShell` implements `navigateWithTransition` with GSAP tweens between home, contacts, and case pages.
- **Styling**: Tailwind CSS v4 via `@import "tailwindcss"` + Turbopack `@tailwindcss/turbopack`. Storytelling uses the scoped original stylesheet `app/noomo-storytelling.css` (`html.noomo-active` 10px rem base + utility/typography/animation primitives) and `styled-components` for page/component-specific styles (`*.styles.ts`, e.g. `components/noomo/contacts/ContactsPage.styles.ts`, `cases/NoomoCaseView.tsx`, `PreloaderWordmark.tsx`, `webgl/Sweet3Canvas.tsx`).
- **Fonts**: Inter via `next/font/local` (`app/fonts/inter-latin.woff2`, body/`--font-inter`) + `Noto_Serif_SC` via `next/font/google` (`--font-noto-serif-sc`); TheSeasons and TTNeoris are declared in `app/noomo-storytelling.css` and served from `public/noomo/fonts/`. The root layout bootstrap script adds `html.noomo-active` and `--app-vh` on storytelling routes before hydration.
- **Reading surface**: `app/(reading)/layout.tsx` wraps `/blog`, `/docs`, and `/tools` in `.reading-shell` (outside the WebGL shell). `app/reading.css` implements a Linear-inspired light surface (`#f7f8fa` canvas, indigo `#4f5bd5` accent, `#e3e6ec` hairline borders, top radial glow + fading 56px grid, white split latest card, compact uniform archive cards). Index opens directly with a Claude-style five-slot 最新文章 bookshelf carousel (colored 16px spines + page-line dividers, active slot flex-grows and cross-fades into the card; prev / center dots / next controls, no fraction counter; single card below 1024px), then archive header/search/grid with numbered pagination (9 per page, filter/search resets to page 1; category filters come from frontmatter `category`, showing categories used by ≥2 posts; no hero block); standard cards have no icon badge or arrow button. Articles mirror Claude resources detail layout: 12-col hero with category chips + serif title (no watermark tile), right metadata sidebar (category/date/reading time/author/share copy-link), full-bleed hero hairline, cover inside the content column above prose (with card-style fallback cover when `imageUrl` is empty), sticky scroll-spy TOC on the left of a 12-col body grid with centered reading column, serif prose headings and related grid (no boxed card). `ReadingHeader` is always transparent (no bar/background), matching the homepage logo-left/menu-right layout and full-width margins (20px / 54px), and uses the shared full-screen `NoomoSiteMenu`; article pages wrap the params read in `<Suspense>` for instant navigation.
- **Docs surface**: `/docs` is inside the same `(reading)` route group and uses the reading shell, but preserves the original docs layout: left collapsible `docsNavigation` tree in cols 1–2, center reading column in cols 4–9 (same rail as blog detail body; max 720px when single-column; serif title + divider + `BlogClient` markdown, no card wrapper), right sticky "本页目录" Fumadocs-style rail TOC in cols 10–12 (max 268px right-aligned; TextAlignStart icon, flat H2–H4 static SVG rails with curved depth-transition elbows; IntersectionObserver threshold 0.9 tracks visible headings and a measured overlay path + 4px offset-path dot is revealed between first/last active anchors via animated clip-path transition, 16px fade masks, scroll spy, and auto-scroll that keeps the active group in view). `/docs` redirects to `docsSlugs[0]` (no docs list page); `/docs/[slug]` statically generates all 50 leaf pages and decodes paths with `-yun-` → `/`. Mobile sidebar/TOC are drawers with floating controls. Content lives in `content/docs`; loader is `data/docs-structure.ts` (server-only fs scan → `docsNavigation`, `docsSlugs`).
- **Tools surface**: `app/(reading)/tools/` preserves the original `/tools` index (search, category hash tabs, 30-per-page pagination, external links, install prompt) and 15 local client tool pages (`code-to-card`, `color-picker`, `comment-system`, `expense-tracker`, `flv-online`, `json-formatter`, `jwt-decoder`, `lrc-edit`, `markdown-editor`, `mermaid`, `p2p-transfer`, `regex-tester`, `text-diff`, `tree-converter`, `url-encoder`). `tools/layout.tsx` adds metadata/JSON-LD, PWA registration, and `<Toaster />`. Root `:root` tokens and `.reading-shell` share the reading light palette (so Radix portals/Toasts match), `@custom-variant dark` is class-based so legacy `dark:` utilities do not react to OS preference, and `.reading-shell .main` keeps the original tool page rail with 20px/54px padding. Shared dependencies live in `components/ui`, `components/icon`, `components/ai-elements`, `hooks/use-{toast,fullscreen,ai-generate}.ts`; tool metadata in `data/tools`. Legacy tool files have scoped oxlint overrides downgrading inherited React compiler/a11y rules to warnings.
- **Media surface**: `app/media/` is a standalone dark full-screen route (outside `(reading)`, so no site header/light shell). `app/media/layout.tsx` mounts `PlaybackProvider` (two `<audio>` decks + Web Audio crossfade, surviving route changes), `VisualizerStageProvider` (keeps Pixi/Three/WebGL stage alive across `/media/[id]`), `MediaFlightBridge` (rAF cover flight), and `<Toaster />`. `/media` renders `MediaLibrary` (tilted collage wall, drag/wheel/keyboard, search, session focus); `/media/[id]` uses `<Suspense>` and renders `MusicDetail` + 19 Folia visualizer modes/backdrops/mods (`folia-mods`). Catalog: `data/media.ts` (296 items, remote RustFS URLs via `data/baseUrl.ts`), `data/mediaThemes/*` presets, `types/media.ts`, `lib/getImgColor.ts`. `next-view-transitions` was replaced with `next/link`/`useRouter`; trailing slashes dropped. `public/folia-mods/**` (25MB) and `public/tune/fusion-pixel-10px.fpx` are required at runtime; missing `/nebbia-strokes.json` falls back to skeleton tracing.
- **Blog data flow**: `content/blogs/*.md` → `lib/blog-posts.ts` (gray-matter, cached in production) → `lib/markdown.ts` (marked + highlight.js + alert/terminal extensions) → `BlogClient`/`MarkdownView`. Index list uses `BlogResourcesBrowser`, `CategoryFeatureCarousel`, `ResourceCard`.
- **Assets**: `/noomo/**` (models, textures, timelines, audio, fonts, SVG icons) and `/folia-mods/**` + `/tune/**` copied from the original project into `public/`; media tracks/covers/lyrics stay on the remote RustFS host.
- **Next config features enabled**: `cacheComponents: true`, `partialPrefetching: true`, `compiler.styledComponents: true`, Turbopack CSS rule for `*.css`.

## Key Directories

| Path                                  | Purpose                                                                                                                                                                                                                       |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/`                                | App Router source: `layout.tsx`, `globals.css`, `noomo-storytelling.css`, `reading.css`; `(storytelling)/` story routes, `(reading)/blog/` + `(reading)/docs/` + `(reading)/tools/` reading routes, `media/` dark wall/player |
| `app/media/`                          | Media wall, detail/player route, Folia visualizers (19 modes + backgrounds), playback engine, mods catalog, cover-flight helpers                                                                                              |
| `components/noomo/`                   | Storytelling shell and page components (`home/`, `cases/`, `contacts/`, `webgl/`)                                                                                                                                             |
| `components/blog/`                    | Blog UI: reading header/footer, resource cards, carousel, markdown view, terminal player, reading progress, article TOC/share/mark; files are PascalCase (`BlogClient.tsx`, `MarkdownView.tsx`)                               |
| `components/docs/`                    | Docs three-column shell split into `DocsClient.tsx`, `DocNavigation.tsx`, `TableOfContents.tsx` and `DocsMobilePanels.tsx`                                                                                                    |
| `components/seo/`                     | `JsonLd.tsx` — shared JSON-LD script renderer (escapes `<` in payloads)                                                                                                                                                       |
| `components/tools/`                   | Shared tool UI: `ToolbarButton.tsx` (editor toolbar), `ToolsInstallButton.tsx`, `ToolsPwaRegister.tsx`                                                                                                                        |
| `components/ui/`                      | Copied shadcn/Radix primitives used by tools and shared views (button, dialog, select, toast, pagination, table, etc.); keep upstream kebab-case filenames                                                                    |
| `content/`                            | `content/blogs/` (174 markdown posts) and `content/docs/` (50 markdown docs) from the original project                                                                                                                        |
| `data/`                               | `docs-structure.ts` (docs tree), `tools/*` (tool catalog), `media.ts` + `mediaThemes/*` (296 music tracks + visualizer presets), `baseUrl.ts` (media URL helper)                                                              |
| `hooks/`                              | Reusable hooks: noomo store/navigation/viewport/case hooks, `use-scroll-restoration`, tools' `use-toast`/`use-fullscreen`/`use-ai-generate`                                                                                   |
| `lib/`                                | Shared code: `noomo/store.ts`, `blog-posts.ts`, `markdown.ts`, `marked-extensions.ts`, `json-to-code.ts`, `markdown-to-docx.ts`, `getImgColor.ts`, `seo.ts`, `utils.ts`, `site.ts`, `registry.tsx`                            |
| `types/`                              | Shared TypeScript types (`blog.ts`, `docs.ts`, `tools.ts`, `media.ts`, `lucide-deep-imports.d.ts`)                                                                                                                            |
| `public/noomo/`                       | Copied WebGL models/textures/timelines, audio, fonts, SVG/PNG icons for storytelling                                                                                                                                          |
| `public/folia-mods/` + `public/tune/` | Runtime-loaded Folia visualizer mods/manifests and Tune bitmap font (`fusion-pixel-10px.fpx`)                                                                                                                                 |
| `docs/`                               | Implementation plans (`docs/IMPLEMENTATION_PLAN.md`, `docs/plan/*.md`)                                                                                                                                                        |
| `.next/`                              | Generated build output; ignored by git, do not edit                                                                                                                                                                           |
| Root configs                          | `next.config.ts`, `tsconfig.json`, `.oxlintrc.json`, `.oxfmtrc.json`, `package.json`, `bun.lock`                                                                                                                              |

No `src/`, `scripts/`, or test directories exist yet. Place new App Router files under `app/` (not `src/app/`). Use the `@/*` path alias (maps to repo root) for imports that cross areas (routes, shared components, hooks, lib, data). Inside a self-contained feature folder (`app/media/...`, `app/(reading)/tools/<tool>/`, `app/(reading)/tools/expense-tracker/`) relative imports among its own files are fine. Shared components live in `components/`, hooks in `hooks/`, shared logic/config in `lib/`.

## Development Commands

All commands use **Bun** (manifest pins `bun@1.4.2`):

```bash
bun install        # install dependencies from bun.lock
bun run dev          # start dev server (http://localhost:3000)
bun run build        # production build
bun run start        # serve production build
bun run lint         # oxlint (.oxlintrc.json)
bun run format       # oxfmt, write in place (.oxfmtrc.json)
bun run format:check # oxfmt --check
bunx tsc --noEmit    # standalone type check (no dedicated script)
```

## Code Conventions & Common Patterns

- **TypeScript**: `strict: true`, `noEmit`, `jsx: "react-jsx"`, bundler module resolution, `isolatedModules`. Keep types explicit; prefer generated route types (`LayoutProps<"/">`, `PageProps<...>`) over manual props.
- **Naming**: App Router files follow Next conventions (`layout.tsx`, `page.tsx`, `route.ts`); components are PascalCase filenames and exports (`BlogClient.tsx`, `DocsClient.tsx`); copied library primitives under `components/ui/` and `components/ai-elements/` keep upstream kebab-case names. Hooks are kebab-case `use-*.ts` everywhere, including feature-local hook folders. Default-export route components and layouts; named exports for `metadata` and configs.
- **Components**: Default to Server Components. Add `"use client"` only when interactivity/hooks are required. There is no component library or `components.json` yet — extract shared components per Agent Development Conventions; do not add another styling system beyond the Tailwind + styled-components split below.
- **Styling**: Inline Tailwind utility classes with responsive (`sm:`, `md:`) and `dark:` variants. Use theme tokens (`bg-background`, `text-foreground`) from `app/globals.css`; arbitrary values are acceptable (`bg-black/[.06]`). Dark mode follows `prefers-color-scheme` via CSS variables, not a class toggle.
- **Internationalization (i18n)**: Use **x18n** (`x18n@^2.0.3`, installed) as the single i18n solution for multilingual content. No locale dictionaries, language detection, or React bindings exist yet; when localization is implemented, use x18n (`x18n.register` + `x18n.t` / pluralization) rather than introducing another library (e.g., `next-intl`, `i18next`). x18n is a client-side library and ships no TypeScript types (nor `@types/x18n`); add a local `*.d.ts` module declaration when importing it. Components using it need `"use client"`.
- **Images**: Use `next/image` with explicit dimensions; static assets live in `public/`.
- **Metadata**: Export `metadata: Metadata` from layouts/pages.
- **Error handling / async / state**: No established application patterns yet (no data layer, API routes, or state management). Add simple, conventional patterns when features land; avoid inventing abstractions for one-time logic.
- **Formatting**: Oxfmt (`.oxfmtrc.json`): 2-space indentation, double quotes, semicolons, trailing commas (`all`), `printWidth: 100`. Run `bun run format` to format and `bun run lint` after changes; do not hand-tune formatting against the formatter.

## Agent Development Conventions

- **Styling split**: Use Tailwind utilities and theme tokens for generic/universal styles. For non-universal (page/feature-specific) styles, encapsulate them in a standalone **styled-components** component instead of scattering them in page markup.
  - Keep styled primitives colocated with the component they style (same file, or adjacent `*.styles.ts` when shared); export only the semantic component.
  - `styled-components@^6.7.0` is installed and wired for Next.js: `compiler.styledComponents: true` in `next.config.ts`, SSR registry in `lib/registry.tsx` (`ServerStyleSheet` + `StyleSheetManager` + `useServerInsertedHTML`), wrapped around the root layout children. Keep this setup in place; mark components using styled-components with `"use client"`.
- **Reusable hooks**: Extract repeated or stateful logic into custom hooks (`hooks/use-*.ts` for app-wide hooks, or a kebab-case `use-*.ts` next to a feature page/folder for feature-local ones; typed, single responsibility, `"use client"` when they rely on browser APIs). Do not duplicate logic across components or pages.
- **Reusable components**: Extract repeated UI into shared components under `components/` (PascalCase file per component, e.g. `components/tools/ToolbarButton.tsx`), import via the `@/*` alias, and reuse existing components before creating new ones. Keep props typed explicitly.

## Important Files

- `app/layout.tsx` — root layout, local Inter + Noto Serif SC fonts, metadata, noomo bootstrap script, styled-components registry.
- `app/(storytelling)/layout.tsx` — mounts `NoomoExperienceShell` for `/`, `/contacts`, `/cases/[slug]`.
- `app/(storytelling)/page.tsx` — home route rendering `NoomoHomePage`.
- `app/(storytelling)/contacts/page.tsx` — 3D contact route rendering `ContactsPage`.
- `app/(storytelling)/cases/[slug]/page.tsx` — static case pages from `components/noomo/cases/cases-data.ts`.
- `app/globals.css` — Tailwind v4 import, CSS variables and `@theme inline` tokens, dark-mode media query.
- `app/noomo-storytelling.css` — copied original scoped storytelling stylesheet (`html.noomo-active` utility/typography/animation layer); vendored, ignored by oxfmt.
- `components/noomo/NoomoExperienceShell.tsx` — GSAP ScrollSmoother, WebGL canvas, header/menu, preloader, cursor, audio, release spirit, route transitions.
- `components/noomo/webgl/Sweet3Canvas.tsx` + `sweet3-runtime.js` — vendored WebGL engine wrapper/runtime (runtime ignored by oxlint/oxfmt).
- `lib/noomo/store.ts` — external store + frame channel (`noomoStore`, `useNoomoStore` hook in `hooks/use-noomo-store.ts`).
- `lib/seo.ts` — `createPageMetadata` (canonical, Open Graph, Twitter card) and `buildBreadcrumbList`; `components/seo/JsonLd.tsx` renders JSON-LD blocks.
- `components/docs/DocsClient.tsx` — docs three-column shell composed from `DocNavigation.tsx`, `TableOfContents.tsx` and `DocsMobilePanels.tsx`.
- `components/tools/ToolbarButton.tsx` — shared toolbar icon button with tooltip for the JSON and Markdown editors.
- `app/(reading)/tools/expense-tracker/` — fixed-expense tracker split into `model.ts` (pure logic + localStorage), `use-expense-tracker.ts` (state/actions) and `components/*` views/dialogs.
- `hooks/use-noomo-navigation.ts` — navigation context/hook used by transitions.
- `hooks/use-case-video-stream.ts` — offscreen canvas → hidden video stream for case hero blur.
- `hooks/use-case-scroll-frost.ts` — case scroll frost/vignette driver.
- `components/noomo/cases/ViewCaseButton.tsx` / `ViewCaseButton.styles.ts` — reusable styled case CTA button.
- `components/noomo/PreloaderWordmark.tsx` — reusable styled SVG wordmark for the preloader.
- `lib/registry.tsx` — client styled-components SSR registry (`ServerStyleSheet`, `StyleSheetManager`, `useServerInsertedHTML`); wraps root layout children.
- `app/media/layout.tsx` — media route providers (dual audio decks, persistent visualizer stage, flight bridge, toaster).
- `app/media/MediaLibrary.tsx` — dark tilted collage wall with drag/wheel/keyboard navigation, search and session focus.
- `app/media/[id]/player/playback/playbackEngine.ts` — two-deck audio engine with Web Audio crossfade and Media Session integration.
- `types/lucide-deep-imports.d.ts` — declaration for lucide per-icon deep imports used by media theme resolver.
- `next.config.ts` — `cacheComponents`, `partialPrefetching`, `compiler.styledComponents`, Turbopack `@tailwindcss/turbopack` CSS rule.
- `tsconfig.json` — strict TS, `@/*` alias, Next plugin, includes `.next/types`.
- `.oxlintrc.json` — Oxlint config: plugins (`react`, `nextjs`, `jsx-a11y`, `import`, `typescript`, etc.), `correctness` errors, `suspicious` warnings; notable off rules for legacy/UI patterns: `react/react-in-jsx-scope`, `react/set-state-in-effect`, `nextjs/no-img-element`, `nextjs/no-html-link-for-pages`, a11y click/role/media rules; ignores `.next`, `out`, `build`, `next-env.d.ts`, `public`, vendored `sweet3-runtime.js`.
- `.oxfmtrc.json` — Oxfmt config (print width 100, 2 spaces, double quotes, semicolons, trailing commas all) with generated/vendor paths ignored (including `sweet3-runtime.js`, `noomo-storytelling.css`).
- `docs/IMPLEMENTATION_PLAN.md` + `docs/plan/noomo-storytelling-migration.md` — migration plan/status.
- `package.json` — scripts, dependencies, Bun `packageManager`, `trustedDependencies`/`ignoreScripts`.
- `bun.lock` — lockfile; do not edit manually.
- `next-env.d.ts` — auto-generated by Next; do not edit.
- `AGENTS.md` — this file, including the Next.js-managed blocks below (auto re-added by `next dev`).

## Runtime/Tooling Preferences

- **Runtime / package manager**: Bun (`bun@1.4.2`), lockfile `bun.lock`. Do not introduce npm/yarn/pnpm lockfiles.
- **TypeScript**: `typescript@^7` (native TypeScript 7 compiler; `tsc`/`tsserver` binaries). `tsconfig.json` keeps `strict`, `noEmit`, bundler resolution, Next plugin.
- **Lint / format**: Oxlint (`oxlint@^1`, resolved `1.99.0`) and Oxfmt (`oxfmt@^0.84`, resolved `0.84.0`); no ESLint or Prettier configs remain.
- **Toolchain changes (recent)**: migrated from `eslint@^10` + `eslint-config-next` to Oxlint (`bun run lint`), from Prettier-style manual formatting to Oxfmt (`bun run format` / `bun run format:check`), and from `typescript@^5` to `typescript@^7` (`7.1.2`). `eslint.config.mjs` was deleted; `tsconfig.json` required no changes. `package.json` now includes `lint`, `format`, and `format:check` scripts; `eslint`/`eslint-config-next` were removed from devDependencies and `oxlint`/`oxfmt` added.
- **Node/Browser targets**: TS `target: "ES2017"`, libs `dom`, `dom.iterable`, `esnext`.
- **i18n library**: x18n (`^2.0.3`) is the project's chosen internationalization library; do not add a competing i18n package.
- **UI/styling deps**: `styled-components@^6.7.0` installed for non-universal styles; Tailwind CSS 4 handles universal styles.
- **Storytelling deps**: `gsap@^3.15.1` (ScrollTrigger/ScrollSmoother/SplitText/ScrollToPlugin) and `react-icons@^5.7.0` (site menu social icons) installed for the migrated storytelling pages; WebGL runtime is vendored (`components/noomo/webgl/sweet3-runtime.js`, no `three` dependency).
- **Blog deps**: `gray-matter`, `marked@^15.0.12`, `highlight.js@^11.12`, `lucide-react@0.560.0`, `mermaid@^11.17`, `clsx`, `tailwind-merge`, `@tailwindcss/typography@^0.5.20`. Read surface CSS lives in `app/reading.css` (scoped `.reading-shell` tokens mapped to Tailwind theme colors in `globals.css`). Blog content dir is `content/blogs`, not `src/content/blogs`.
- **Media deps**: `pixi.js@8.23.0`, `three@0.167.1` + `@types/three@0.186.0`, `@react-three/fiber@9.8.2`, `framer-motion@12.43.0`, `@paper-design/shaders{,-react}@0.0.80`, `@chenglou/pretext@0.0.9`, `twgl.js@7.0.0`, `react-hotkeys-hook@5.4.0`. Media visualizer code lives in `app/media/`; note `three`/Pixi modules load client-side only.
- **Migration notes**: original storytelling pages, blog, docs, tools, and media migrated from `../YUN`; assets under `public/noomo/`, `public/folia-mods/`, `public/tune/`; page-specific components use styled-components (`*.styles.ts` / styled roots) and shared hooks under `hooks/`. Menu search/hand-gesture actions were intentionally omitted (depend on non-migrated subsystems). Menu links to `/about`, `/api`, `/anniversary`, `/test` remain as original but those routes are not migrated yet.
- **Next.js 16 caveats**: APIs and conventions differ from older Next.js versions and training data. Before writing code, read the relevant guide under `node_modules/next/dist/docs/` (resolved from the repo root) and heed deprecation notices.
- **Dependencies install policy**: `sharp` and `unrs-resolver` are trusted dependencies with install scripts ignored (`package.json`).

## Testing & QA

- **No test framework, test files, or CI workflows exist.** There is no `test` script.
- Available checks: `bun run lint`, `bunx tsc --noEmit`, `bun run format:check`, `bun run build` (production compile), `bun run dev` for manual verification.
- Current state: `bun run lint`, `bunx tsc --noEmit`, `bun run format:check`, `bun run build` pass; build statically renders `/`, `/contacts`, `/cases/*`, `/blog`, `/blog/[slug]` (174 posts; partial-prerender shell + static pages), `/docs` redirect, `/docs/[slug]` (50 docs), `/tools` + 15 local tools, and `/media` + `/media/[id]` (296 tracks; partial-prerender shell + static pages).
- Manual browser/dev-server smoke has not been run; WebGL/GSAP/media playback behavior needs a dev run when permitted.
- When adding a feature, verify with the narrowest appropriate check: type check + lint for refactors/typing, build for compile/routing changes, and manual smoke via `bun run dev` for behavior. If tests are introduced, add a `test` script and document the runner here. No coverage expectations are defined.

## Next.js Managed Agent Rules

The blocks below are generated/updated by the installed Next.js CLI (`next dev` / `next build`). Keep them in place and preserve them when editing this file.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
