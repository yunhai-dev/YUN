# Blog Migration (Reading Surface Redesign)

## Goals & Acceptance

- Migrate the original `../YUN` blog to `yhnotes`:
  - `/blog` index with featured book-spine carousel, search, tag filter drawer, load-more grid.
  - `/blog/[slug]` article pages (174 markdown posts), markdown rendering (highlight.js, alerts, mermaid, terminal blocks), copy-code feedback, reading progress, related articles.
  - `/blog/` URLs preserved; static generation via `generateStaticParams`.
- Rethink the background so long-form reading stays comfortable and the jump from the dark WebGL homepage is intentional.

## Background / reading design decision

- **Linear-inspired light reading surface**:
  - Canvas `#f7f8fa`; foreground `#111318`, body copy `#2c3038`, muted `#5f6672`; hairline borders `#e3e6ec`; indigo accent `#4f5bd5` / `#5e6ad2`.
  - Top atmosphere: three restrained radial glows (indigo, cyan, violet) over a cool `#eef1f8` wash plus a 56px soft hairline grid masked to fade out — no image assets, no heavy animation.
  - Header overlaps the page like the homepage `NoomoHeader` light variant: no background, border, or separate bar; just the `#29345a` logo left and Menu pill right, transparent at every scroll position. Padding-top 20px (mobile) / 38px (desktop), 32px avatar, `noomo-menu-sans-18` brand.
  - Page container mirrors homepage header margins: full width with horizontal padding 20px (mobile) / 54px (≥1024px).
  - Cards: white surface, 12px radius, 1px `#e3e6ec` border, subtle elevation; hover lifts border and adds a faint indigo ring. 最新文章 carousel mirrors Claude's resources bookshelf at desktop (`≥1024px`): a 396px shelf flex row with five 16px slots; inactive slots are solid brand-colored spines (clay/mineral/plum/gray, hover to 20px), separated by small groups of rotated page-line dividers; the active slot grows via `flex-grow` (0.6s power3) and cross-fades into the full card with `carousel-card-in` animation, all five cards stay in the DOM (inactive ones `inert`). Below `1024px` only the active card shows. Controls keep prev / center dots / next without a fraction counter. Standard cards are compact text cards without document icon or arrow button: category/date, 2-line title/excerpt, reading time and hairline tag chips; the index grid is uniform 3-col (no featured span).
  - Index layout: 最新文章 carousel first (directly below header), then "Archive / 全部文章" hairline header with search + filter controls, count row, uniform card grid, numbered pagination (9 per page, prev/next + windowed page numbers with ellipses on desktop, compact `x / y` on mobile; changing search/category resets to page 1 and page changes scroll back to the archive heading); white filter drawer with a soft scrim, showing the 11 categories with at least 2 posts from the frontmatter `category` field (44 total; search still covers tags/keywords). Card chips display secondary frontmatter categories, so filter and card taxonomy stay aligned. The standalone hero block was removed.
  - Article layout: Claude resources article grid — 12-col hero with back link, category chips, serif Noto Serif SC title + large sans subheading in cols 4–9, right metadata sidebar in cols 11–12 (category, date, reading time, author, copy-link share, each with 20px icon); full-bleed hairline under hero; cover sits inside the content column above the prose (16/9, 12px radius, falls back to the card's `YUN Blog bg N.svg` when `imageUrl` is empty); 12-col body grid with sticky scroll-spy TOC in cols 1–2 (`ArticleToc`, H2 anchors) and the six-column reading area in cols 4–9 (~650px at 1440); serif prose H2–H4, underlined ink links, 68ch paragraph max width; tag footer; related-article grid. No boxed card.
  - Typography: index uses Inter/PingFang sans headings with tight tracking (`-0.025em` to `-0.045em`); article detail uses serif Noto Serif SC hero title and H2–H4, 17px sans body at 1.8 line-height, 68ch paragraph max width, and underlined ink links that turn indigo on hover.
  - Code: light `#f8f9fb` panel with JetBrains Mono and highlight.js github light tokens, plus a 14px lucide-style copy icon that swaps to a check + indigo copied state and toast; markdown tables use the shadcn `Table` component composition/classes (`components/ui/table.tsx`: `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`) inside a subtle bordered container, wrapped by `not-prose` so typography defaults don't interfere; alerts use light tinted surfaces.
- Tokens are scoped to `.reading-shell` and mapped in Tailwind `@theme inline`, leaving storytelling CSS variables untouched.

## Modules & Data Flow

- `content/blogs/*.md`: 174 markdown posts (3.8MB) copied from the original project.
- `lib/blog-posts.ts`: gray-matter loader, reading time, date sorting, production cache.
- `lib/markdown.ts` + `marked-extensions.ts` + `terminal-player-extension.ts`: marked + highlight.js pipeline, alerts, terminal custom element.
- `types/blog.ts`: post shape.
- `app/(reading)/layout.tsx` + `app/reading.css`: paper surface, dark band, header/footer and markdown/reading styles.
- `components/blog/ReadingHeader.tsx` / `ReadingFooter.tsx`: fixed dark nav using shared `NoomoSiteMenu`, paper footer.
- `app/(reading)/blog/page.tsx`: metadata, JSON-LD, hero, `BlogResourcesBrowser`.
- `app/(reading)/blog/[slug]/page.tsx`: metadata, static params, Suspense-wrapped article params read, markdown, related posts.
- `components/blog/`: `ResourceCard`, `CategoryFeatureCarousel`, `markdown-view`, `blog-client`, `reading-progress`, terminal player components.
- `hooks/use-scroll-restoration.ts`: list scroll restoration.

## Phases

1. Content/deps: copy `content/blogs`, JetBrains Mono fonts; install `gray-matter`, `marked@15`, `highlight.js`, `lucide-react@0.560.0`, `mermaid`, `clsx`, `tailwind-merge`, `@tailwindcss/typography`.
2. Reading shell: `(reading)` route group, `reading.css`, header/footer, theme tokens.
3. Index page: hero + browser, responsive overlap.
4. Article page: article sheet, markdown rendering, related cards, Suspense/instant navigation.
5. Verification.

## Validation

- `bun run format:check`, `bun run lint`, `bunx tsc --noEmit`, `bun run build`.
- Build output: `/blog` static + `/blog/[slug]` partial prerender with 174 concrete static pages.

## Risks / Rollback

- 3.8MB content copied under `content/blogs`; rollback deletes directory and blog route group.
- Remote cover assets use `STORAGE_HOST` (`https://rustfs-endpoint.yhnotes.com/content`), matching the original site.
- Mermaid is dynamically imported only for articles containing diagrams; terminal custom element uses a client `<terminal-player>`.
- Manual browser smoke (scroll, menu, carousel, code copy, background transition) has not been run; dev server requires permission per repo rules.
