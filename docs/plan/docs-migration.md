# Docs Migration Plan

## Goal

Migrate the original `../YUN` documentation under `/docs` into the current App Router project using the blog's reading-surface visual language, while keeping the original docs layout and UX:

- No standalone docs list page. `/docs` redirects to the first document; documentation is read in place via `/docs/[slug]`.
- Preserve the original three-column documentation layout and align its rails with the blog detail 12-column grid on desktop: left category navigation in cols 1–2, center reading column in cols 4–9 (same as blog article body; ≤720px on smaller screens), right hierarchical "本页目录" rail TOC in cols 10–12 (max 268px, right-aligned): TextAlignStart icon header, flat H2/H3/H4 list with per-item static 1px SVG rails at depth-specific x and curved cubic elbows between depth changes; IntersectionObserver threshold 0.9 tracks all visible headings, a measured continuous overlay path is revealed only between first/last active item via animated CSS clip-path (320ms cubic-bezier) and a 4px dot moves along the path with offset-path/offset-distance transition, matching docs.clouisle.asia; 16px top/bottom scroll fade masks, scroll spy; the TOC list auto-scrolls smoothly to keep the current active group within view (disabled under prefers-reduced-motion). No docs list page.
- Reuse the reading shell header/footer, light Linear-inspired surface, prose typography, code block copy toast and mobile controls.

## Acceptance

- `/docs` redirects to the first leaf document.
- All 50 docs markdown files under `content/docs` are copied unchanged from `../YUN/src/content/docs`.
- `/docs/[slug]` is statically generated for every leaf slug; slug paths encode folder separators as `-yun-`.
- Desktop layout retains sidebar / article / TOC columns; below `lg`, sidebar and TOC are drawers with floating controls.
- Code copy, TOC active tracking, collapsible nav trees, and mobile drawers work with the reading theme tokens.

## Modules and data flow

- `content/docs/**/*.md` + frontmatter (`title`, `description`, `keywords`).
- `data/docs-structure.ts` scans the directory once per server build to produce `docsNavigation` (tree, sorted by mtime desc) and `docsSlugs` (leaf slugs).
- `app/(reading)/docs/page.tsx` redirects to `docsSlugs[0]`.
- `app/(reading)/docs/[slug]/page.tsx` reads markdown, runs `markdownToHtml`, emits TechArticle + Breadcrumb JSON-LD and renders `DocsClient` inside `<Suspense>`.
- `components/docs-client.tsx` renders the original three-column layout with `BlogClient` for markdown; all styling lives in `app/reading.css` `.reading-docs*` / `.docs-*` classes and scoped reading tokens.

## Risks / rollback

- `data/docs-structure.ts` uses filesystem scanning at module load; Turbopack emits a whole-project tracing warning (same pattern as the original project). If deployment size becomes an issue, replace with generated static navigation JSON.
- Rollback: remove `app/(reading)/docs`, `components/docs-client.tsx`, `data/docs-structure.ts`, `types/docs.ts`, `content/docs`, `docs/plan/docs-migration.md`, and the docs CSS block in `app/reading.css`.

## Verification

- `bun run format:check`
- `bun run lint`
- `bunx tsc --noEmit`
- `bun run build` (50 `/docs/[slug]` pages + `/docs` redirect)
