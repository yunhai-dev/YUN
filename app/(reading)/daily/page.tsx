import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Rss } from "lucide-react";
import { getAllDigests } from "@/lib/blog-posts";
import { createPageMetadata } from "@/lib/seo";
import { DailyCalendar } from "./DailyCalendar";

const title = "科技早报";
const description = "查阅最新科技早报，按日期回看人工智能、开发者工具和科技行业动态。";

const pageMetadata = createPageMetadata({ title, description, path: "/daily" });
export const metadata: Metadata = {
  ...pageMetadata,
  alternates: {
    ...pageMetadata.alternates,
    types: { "application/rss+xml": [{ url: "/daily/rss.xml", title }] },
  },
};

export default function DailyPage() {
  const [latest, ...pastIssues] = getAllDigests();

  return (
    <main className="page-container pt-[clamp(7rem,12vw,10rem)] pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex items-center justify-between gap-4 sm:mb-9">
          <h1 className="font-serif-sc text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <a
            href="/daily/rss.xml"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Rss size={15} aria-hidden="true" />
            RSS 订阅
          </a>
        </div>

        {latest ? (
          <div
            className={
              pastIssues.length > 0
                ? "grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6"
                : undefined
            }
          >
            <section aria-labelledby="daily-latest-title" className="min-w-0">
              <Link
                href={`/daily/${latest.slug}`}
                className="group flex h-full min-h-72 flex-col rounded-2xl border border-border bg-linear-to-br from-card from-55% to-primary/8 p-6 shadow-sm transition-colors hover:border-primary/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-9 lg:min-h-96 lg:p-10"
              >
                <p className="text-sm font-medium text-primary">最新一期</p>
                <h2
                  id="daily-latest-title"
                  className="mt-7 max-w-2xl font-serif-sc text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl xl:text-5xl"
                >
                  {latest.title}
                </h2>
                {latest.excerpt && (
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {latest.excerpt}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-10">
                  <span className="text-sm text-muted-foreground">{latest.readingTime}</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-shadow group-hover:shadow-md">
                    阅读本期 <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </section>

            {pastIssues.length > 0 && (
              <DailyCalendar
                issues={pastIssues.map((post) => ({
                  date: post.slug,
                  title: post.title,
                  excerpt: post.excerpt,
                }))}
              />
            )}
          </div>
        ) : (
          <p className="text-muted-foreground">暂无科技早报。</p>
        )}
      </div>
    </main>
  );
}
