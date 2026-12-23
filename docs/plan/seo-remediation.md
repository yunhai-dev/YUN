# SEO Remediation

## Goal and acceptance

Make every public route expose route-specific titles, descriptions, canonical URLs, and social metadata. Restore the public crawl and RSS endpoints used by the deployed site. Preserve legacy contact and article URLs, and make their content available in the migrated project. Ensure index pages have a clear primary heading, Markdown articles do not create duplicate document H1s, and important content URLs are present in server-rendered links or the sitemap.

Acceptance checks:

- Static HTML has one self-referencing canonical for each indexable route and no route inherits the homepage or `/tools` canonical by accident.
- `/robots.txt`, `/sitemap.xml`, and `/rss.xml` return useful content, with sitemap URLs limited to canonical routes that exist.
- `/contact/` resolves to a real contact/FAQ page. Recent public RSS articles missing from local content are migrated as Markdown articles.
- Blog, docs, tools, cases, contact, media index, and media details have descriptive page titles and a usable heading hierarchy.
- The tools manifest start URL and scope include the same canonical route and the service worker registration matches that scope.

## Scope and data flow

App Router metadata drives document titles, canonical URLs, social previews, and robots directives. Blog and docs Markdown flow through `lib/markdown.ts` into article HTML. Sitemap and RSS route handlers consume the existing blog, docs, cases, tools, and media catalogs. The `/contact` route preserves the old `/contact/` content, while `/contacts` remains the separate 3D contact scene.

## Phases

### 1. Metadata and route identity

Files: `app/layout.tsx`, `app/(storytelling)/about/page.tsx`, `app/(storytelling)/contacts/page.tsx`, `app/(storytelling)/cases/[slug]/page.tsx`, `app/media/page.tsx`, `app/media/[id]/page.tsx`, `app/(reading)/blog/[slug]/page.tsx`, `app/(reading)/docs/[slug]/page.tsx`, `app/(reading)/tools/layout.tsx`, `app/(reading)/tools/page.tsx`, `app/(reading)/tools/*/layout.tsx`, and shared SEO helpers.

Give story, case, contact, media index, media detail, blog, docs, tools index, and each local tool page independent metadata and canonical URLs. Keep structured data attached only to the page it describes. Normalize publication dates before writing Open Graph and Article data. Mark not-found metadata noindex.

Verify canonical route mapping against generated static HTML for all seven cases, fifteen local tools, media routes, and core index routes.

### 2. Discovery endpoints and legacy URLs

Files: `app/robots.ts`, `app/sitemap.ts`, `app/rss.xml/route.ts`, `app/(reading)/contact/page.tsx`, `app/(reading)/docs/page.tsx`, `components/noomo/contacts/ContactsPage.tsx`, and `public/tools/manifest.json` plus `components/tools-pwa-register.tsx`.

Generate sitemap URLs from the current content catalogs, including every blog, document, case, local tool, and media detail. Restore an RSS 2.0 feed at the existing `/rss.xml` URL. Restore `/contact/` content at `/contact` and let Next's standard trailing-slash canonical redirect resolve the legacy slash form. Use a stable permanent redirect from `/docs` to the first current doc. Align the PWA manifest and registration scope with the slashless `/tools` route.

Verify sitemap destinations resolve to routes, feed XML escapes content and emits valid dates, and legacy paths redirect or render content.

### 3. Content semantics and crawlable navigation

Files include `lib/markdown.ts`, the blog and docs routes, `components/blog/BlogResourcesBrowser.tsx`, the tool expense-tracker page, the storytelling hero and contact components, the music player, and the Vue document.

Offset Markdown headings on docs pages so frontmatter titles are the page H1 and body headings begin at H2. Add H1 headings to the blog/tool/contact indexes and music detail pages. Provide static archive pagination URLs for blog pages while retaining client-side search and filtering. Use descriptive metadata or decorative empty alt text for content versus decorative images.

Verify a representative doc containing Markdown H1 renders one document H1, blog archive pages have direct article links, and every generated page has a non-empty title and one primary H1 where applicable.

### 4. Verification

Run Oxfmt on changed files, Oxlint on changed source, TypeScript, focused scripts for sitemap/feed/canonical/headings, and the production build. Inspect generated route output for metadata and route table coverage. Record any remaining browser-only or deployment-only checks.

The production build and TypeScript checks passed. The generated HTML exposed 572 sitemap URLs, each with one primary heading, a unique page title, a self-referencing canonical, and social metadata. The 20 archive pages linked to all 179 blog posts without gaps or repeats. The RSS feed returned 20 full-text posts in archive order. The generated robots file, redirect metadata, and tools manifest passed their checks.

Focused checks covered invalid archive page numbers, Markdown heading levels, and the service worker's offline handling for `/tools` and its subpaths. Oxlint reported warnings and no errors. Turbopack reported filesystem tracing warnings from the docs loader. PWA installation, browser interactions, and the deployed site remain unverified.

## Risks and rollback

The legacy contact route has substantive FAQ and collaboration content, so retain it as a real page instead of removing it. New RSS article content must be taken from the published source pages and preserve titles, dates, summaries, article text, and attribution. Sitemap inclusion follows the route's self-canonical URL to avoid index aliases. PWA scope changes must remain limited to `/tools` and must not take control of the rest of the site.

Rollback is limited to the SEO remediation commit. Content source files and app route changes are reversible without data migrations.
