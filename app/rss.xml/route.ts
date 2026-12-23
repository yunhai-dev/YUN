import { cacheLife } from "next/cache";
import { getAllBlogPosts } from "@/lib/blog-posts";
import { markdownToHtml } from "@/lib/markdown";
import { baseUrl, siteName } from "@/lib/site";
import type { BlogPost } from "@/types/blog";

const siteUrl = baseUrl.replace(/\/+$/, "");
const feedUrl = `${siteUrl}/rss.xml`;
const MAX_ITEMS = 20;
const FEED_CACHE_CONTROL = "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";

// oxlint-disable-next-line no-control-regex -- XML 1.0 forbids these control characters.
const INVALID_XML_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;
const LONE_SURROGATES = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;
const XML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function sanitizeXml(value: string): string {
  return value.replace(INVALID_XML_CHARS, "").replace(LONE_SURROGATES, "\uFFFD");
}

function escapeXml(value: string): string {
  return sanitizeXml(value).replace(/[&<>"']/g, (char) => XML_ENTITIES[char]);
}

function escapeCdata(value: string): string {
  return sanitizeXml(value).replace(/\]\]>/g, "]]]]><![CDATA[>");
}

function parsePublishedDate(value: string | undefined): Date | null {
  if (!value) return null;
  const trimmed = value.trim().replace(/^["']|["']$/g, "");
  const match = trimmed.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/);
  const iso = match
    ? `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}T00:00:00+08:00`
    : trimmed;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

async function renderItem(post: BlogPost): Promise<string> {
  const link = `${siteUrl}/blog/${post.slug}`;
  const published = parsePublishedDate(post.lastEdited);
  const html = (await markdownToHtml(post.content)).content;

  return [
    "<item>",
    `<title>${escapeXml(post.title)}</title>`,
    `<link>${escapeXml(link)}</link>`,
    `<guid isPermaLink="true">${escapeXml(link)}</guid>`,
    ...(published ? [`<pubDate>${published.toUTCString()}</pubDate>`] : []),
    `<description>${escapeXml(post.excerpt ?? "")}</description>`,
    `<category>${escapeXml(post.category.split(",")[0]?.trim() ?? "未分类")}</category>`,
    `<content:encoded><![CDATA[${escapeCdata(html)}]]></content:encoded>`,
    "</item>",
  ].join("\n");
}

async function buildFeed(): Promise<string> {
  "use cache";
  cacheLife("hours");

  const posts = (await getAllBlogPosts()).slice(0, MAX_ITEMS);
  const items = await Promise.all(posts.map(renderItem));
  const latest = posts
    .map((post) => parsePublishedDate(post.lastEdited))
    .filter((date): date is Date => date !== null)
    .reduce<Date | null>((max, date) => (!max || date > max ? date : max), null);

  return `${[
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${escapeXml(siteName)}</title>`,
    `<link>${escapeXml(siteUrl)}</link>`,
    `<description>${escapeXml(`${siteName} - 技术博客、开发笔记与项目分享`)}</description>`,
    "<language>zh-CN</language>",
    `<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    ...(latest ? [`<lastBuildDate>${latest.toUTCString()}</lastBuildDate>`] : []),
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n")}\n`;
}

export async function GET(): Promise<Response> {
  const xml = await buildFeed();
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": FEED_CACHE_CONTROL,
    },
  });
}
