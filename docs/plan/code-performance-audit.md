# Code and Performance Audit

## Scope and acceptance

Review the app routes, storytelling shell, reading surface, tools, media player and visualizers, shared code, and build dependencies. Trace suspected dead code to route conventions, static and dynamic imports, registries, and public runtime entry points before removing it. Preserve published routes and user-facing behavior.

## Phases

1. Audit the storytelling, reading/tools, media playback, and visualizer paths in parallel. Review shared loaders, dependency use, and build configuration alongside those audits. Prioritize repeated I/O, frame work, retained resources, and client payloads.
2. Apply scoped changes supported by call sites or measurements. Check catalog/search ordering, document metadata, cleanup on route exit, and typical and edge-case inputs where affected.
3. Use targeted builds, lint and formatting checks, and small benchmarks or functional scripts. Record browser and GPU checks separately. Revert individual audit commits to roll back changes without affecting data or published content.

## Completed findings

- Removed unused UI primitives, unused hooks, obsolete Folia frame-rate and lyric helpers, unreachable tool catalog entries, and dead blog metadata fields after tracing their imports and route entry points.
- Reduced repeated client work by caching blog metadata, using immutable catalog and navigation ordering, deferring the terminal-player module until its custom element is present, and removing redundant frame and render paths.
- Hardened route-exit cleanup for the playback engine, visualizer overlays, noomo cursor and sound tweens, and failed WebGL scene initialization.
- Verified regex zero-width matches, playback teardown and remount behavior, formatting, lint, TypeScript, and the full production build.

## Remaining findings

- Browser and GPU smoke checks remain pending because this audit run did not start a development server or control a browser.
- The production build still reports Turbopack warnings for dynamic filesystem access in `data/docs-structure.ts`. The docs loader remains functionally correct, but its tracing scope should be narrowed in a separate change with deployment-size verification.
