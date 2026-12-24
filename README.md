# yhnotes

Personal notes and portfolio site for YunHai ("云云亦海"), built with Next.js 16 App Router, React 19, Tailwind CSS v4 and Bun.

## About

Visit `/about` from the site menu to meet YunHai and read about his work and Yunnan roots. The page shares the 3D scene with `/contacts`.

## Public URLs

- `/contacts` serves the 3D contact page, including collaboration details and the FAQ. `/contact` permanently redirects there.
- `/blog` starts the archive. `/blog/page/2` and subsequent pages have their own URLs.
- `/daily` features the latest tech digest and a calendar of past issues. Each issue has a `/daily/YYYY-MM-DD` URL and the column has its own feed at `/daily/rss.xml`.
- `/robots.txt` points to `/sitemap.xml`, which lists the site's canonical pages. Subscribe to recent blog posts at `/rss.xml`.
- The installable tools app opens at `/tools` and includes the individual tool pages.

## Cloudflare Workers

The site uses standard Next.js prerendering on Workers. Keep Cache Components disabled with OpenNext because the Workers timer implementation can cause requests to hang. RSS and the sitemap are regenerated on each build from the repository content.

Next.js generates the Markdown content catalog when loading its configuration. Put new tech digests in `content/digests/YYYY-MM-DD-tech-digest.md`. Restart the development server after editing Markdown to refresh the catalog. The Worker reads the bundled catalog.

## Getting Started

All commands use **Bun** (the manifest pins `bun@1.4.2`).

```bash
bun install          # install dependencies from bun.lock
bun run dev          # start the dev server at http://localhost:3000
bun run build        # production build
bun run start        # serve the production build
bun run lint         # Oxlint
bun run format       # Oxfmt, write in place
bun run format:check # Oxfmt check
bunx tsc --noEmit    # type check (no dedicated script)
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. Edit routes under `app/`; the home page lives at `app/(storytelling)/page.tsx`.

## Project Structure

- `app/(storytelling)/` — home, contacts, about and case pages wrapped in the Noomo WebGL shell.
- `app/(reading)/` — blog, docs and tools routes rendered on the light reading surface.
- `app/media/` — media wall, player and Folia visualizers (dark full-screen route).
- `components/` — shared UI split by area (`noomo/`, `blog/`, `docs/`, `seo/`, `tools/`, `ui/`).
- `hooks/` — shared hooks; `lib/` — shared logic and loaders; `data/` — catalogs; `types/` — shared types.
- `content/` — Markdown sources for blog posts and docs.
- `docs/` — implementation plans (`docs/IMPLEMENTATION_PLAN.md`, `docs/plan/*.md`).

See `AGENTS.md` for project conventions and architecture details.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) — Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) — interactive tutorial.
