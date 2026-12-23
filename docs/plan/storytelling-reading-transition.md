# Storytelling ↔ Reading Transitions

## Goals & Acceptance

- Navigation between a 3D page and `/blog`, `/docs`, or `/tools` (including descendants) dissolves through a soft shared color instead of abruptly switching layouts. Old and new content never overlap at the route swap.
- The destination keeps its own layout and scroll behavior. Reading routes do not mount WebGL. Returning to a loaded 3D scene does not replay the opening wordmark.
- Media, intra-group navigation, modified clicks, browser history, and reduced-motion preferences keep their existing behavior.

## Approach

1. Mount a small client bridge under the common root layout. The overlay covers the outgoing viewport, stays covered for the React navigation transition, then reveals the destination. The router stays responsible for redirects, history, and scrolling. Cancel a pending cover when a history navigation interrupts it.
2. Use the bridge from the shared menu, reading header, and reading footer. Leave the existing GSAP timeline in charge of 3D-to-3D routes; guard the storytelling preloader when the scene has already loaded.

## Verification & Rollback

- Exercise both directions, docs redirect, same-group and media exclusions, reduced motion, delayed commit and history interruption. Use targeted builds and verify the generated route output even when no browser/server permission is available.
- Revert the transition commit to remove the bridge and restore native navigation across the two groups. No WebGL, data, or content migration is required.

Targeted production build and TypeScript passed for Home, About, Contact, Blog, Docs, and Tools. Generated HTML confirmed that the veil starts hidden, reading routes do not mount the canvas, and `/docs` still redirects. Lifecycle checks exercised both directions, pending commits, redirect handoff, duplicate navigation, history interruption, overlapping reveals, and motion fallback. Browser animation and scroll handoff were not exercised.
