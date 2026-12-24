This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## About

Visit `/about` from the site menu to meet YunHai and read about his work and Yunnan roots. The page shares the 3D scene with `/contacts`.

## Public URLs

- `/contacts` serves the 3D contact page, including collaboration details and the FAQ. `/contact` permanently redirects there.
- `/blog` starts the archive. `/blog/page/2` and subsequent pages have their own URLs.
- `/robots.txt` points to `/sitemap.xml`, which lists the site's canonical pages. Subscribe to recent blog posts at `/rss.xml`.
- The installable tools app opens at `/tools` and includes the individual tool pages.

## Cloudflare Workers

The site uses standard Next.js prerendering on Workers. Keep Cache Components disabled with OpenNext because the Workers timer implementation can cause requests to hang. RSS and the sitemap are regenerated on each build from the repository content.

Next.js generates the Markdown content catalog when loading its configuration. Restart the development server after editing Markdown to refresh the catalog. The Worker reads the bundled catalog.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
