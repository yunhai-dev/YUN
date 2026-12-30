# Implementation Plan Index

## Noomo storytelling migration

- Status: completed
- Detailed plan: [docs/plan/noomo-storytelling-migration.md](./plan/noomo-storytelling-migration.md)
- Phases:
  1. [x] Dependencies, assets, stylesheet and WebGL runtime
  2. [x] Storytelling shell, store, hooks and shared components
  3. [x] Home page migration
  4. [x] Contacts 3D page migration
  5. [x] Project case pages migration
  6. [x] Verification (lint, typecheck, format, build)

## Blog migration (reading surface redesign)

- Status: completed
- Detailed plan: [docs/plan/blog-migration.md](./plan/blog-migration.md)
- Phases:
  1. [x] Content, dependencies, markdown pipeline and data loader
  2. [x] Reading route group, ink-to-paper background and header/footer
  3. [x] Blog index (hero + carousel/search/tags/cards)
  4. [x] Blog article page (metadata, markdown, related, reading progress)
  5. [x] Verification (lint, typecheck, format, build)

## Docs migration

- Status: completed
- Detailed plan: [docs/plan/docs-migration.md](./plan/docs-migration.md)
- Phases:
  1. [x] Copy docs content and navigation tree loader
  2. [x] Add `/docs` redirect and `/docs/[slug]` static route
  3. [x] Restyle docs client preserving original three-column layout
  4. [x] Verification (lint, typecheck, format, build)

## Tools migration

- Status: completed
- Detailed plan: [docs/plan/tools-migration.md](./plan/tools-migration.md)
- Phases:
  1. [x] Copy tools pages, metadata, and shared UI/hooks dependencies
  2. [x] Wrap `/tools` under the reading shell with shared light palette tokens
  3. [x] Adapt PWA manifest/service worker, imports, types, and legacy lint overrides
  4. [x] Verification (format, lint, typecheck, build)

## Media migration

- Status: completed
- Detailed plan: [docs/plan/media-migration.md](./plan/media-migration.md)
- Phases:
  1. [x] Copy media wall/player app tree, catalog data, themes, and assets
  2. [x] Install visualizer dependencies and adapt Next.js 16 imports/routes
  3. [x] Add Suspense-wrapped media detail route and layout providers
  4. [x] Verification (format, lint, typecheck, build; 296 media pages)

## About migration

- Status: completed; browser smoke not run
- Detailed plan: [docs/plan/about-migration.md](./plan/about-migration.md)
- Phases:
  1. [x] Migrate profile content and metadata
  2. [x] Reuse the contact scene and connect storytelling navigation
  3. [x] Verify the targeted build and prerendered output

## Storytelling ↔ reading transitions

- Status: completed; browser smoke not run
- Detailed plan: [docs/plan/storytelling-reading-transition.md](./plan/storytelling-reading-transition.md)
- Phases:
  1. [x] Bridge the two route groups without moving WebGL
  2. [x] Connect shared navigation and verify both directions

## Code and performance audit

- Status: completed; browser and GPU smoke not run
- Detailed plan: [docs/plan/code-performance-audit.md](./plan/code-performance-audit.md)
- Phases:
  1. [x] Audit application paths, dependencies, and runtime hotspots
  2. [x] Remove verified dead code and fix measurable overhead
  3. [x] Verify affected routes and record remaining findings

## Folia 0.8.6 visual effects (non-handwriting) port

- Status: completed; browser/GPU smoke not run
- Detailed plan: [docs/plan/folia-0.8.6-visual-effects.md](./plan/folia-0.8.6-visual-effects.md)
- Phases:
  1. [x] Shared types/helpers and Nebbia tuning/beat IDs
  2. [x] Miro style (no stroke service) + registration
  3. [x] Nebbia 0.8.6 updates trimmed of font-stroke paths
  4. [x] Monet portrait loader fix
  5. [x] Verification (format, lint, typecheck, build)

## SEO remediation

- Status: completed. Browser and deployed-site checks remain unverified.
- Detailed plan: [docs/plan/seo-remediation.md](./plan/seo-remediation.md)
- Phases:
  1. [x] Fix page-level metadata, canonical URLs, and structured data
  2. [x] Restore robots, sitemap, RSS, and legacy contact content
  3. [x] Fix heading semantics, crawlable links, and PWA manifest scope
  4. [x] Verify generated routes and SEO output
