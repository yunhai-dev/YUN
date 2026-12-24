import type { Metadata } from "next";
import { Rss } from "lucide-react";
import { ResourceCard } from "@/components/blog/ResourceCard";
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
    <main className="page-container mx-auto max-w-5xl pt-[clamp(7rem,12vw,10rem)] pb-24">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="font-serif-sc text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <a
          href="/daily/rss.xml"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Rss size={15} aria-hidden="true" />
          RSS 订阅
        </a>
      </div>
      {latest ? (
        <section aria-label="最新一期">
          <h2 className="sr-only">最新一期</h2>
          <ResourceCard
            featured
            href={`/daily/${latest.slug}`}
            post={{
              slug: latest.slug,
              title: latest.title,
              category: latest.category,
              excerpt: latest.excerpt,
              lastEdited: latest.lastEdited,
              imageUrl: latest.imageUrl,
              readingTime: latest.readingTime,
              tags: latest.tags,
            }}
          />
        </section>
      ) : (
        <p className="text-muted-foreground">暂无科技早报。</p>
      )}

      {pastIssues.length > 0 && (
        <DailyCalendar
          issues={pastIssues.map((post) => ({
            date: post.slug,
            title: post.title,
            excerpt: post.excerpt,
          }))}
        />
      )}
    </main>
  );
}
