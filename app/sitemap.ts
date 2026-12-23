import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getAllBlogPosts } from "@/lib/blog-posts";
import { getBlogArchivePageCount } from "@/lib/blog-pagination";
import { getAllMediaItems } from "@/data/media";
import { getAllTools } from "@/data/tools";
import { docsNavigation, docsSlugs } from "@/data/docs-structure";
import { NOOMO_CASE_SLUGS } from "@/components/noomo/cases/cases-data";
import { localToolSlugs } from "@/lib/tool-metadata";
import { baseUrl } from "@/lib/site";
import type { DocItem } from "@/types/docs";

const siteUrl = baseUrl.replace(/\/+$/, "");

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

function normalizePath(pathname: string): string {
  const [withoutHash] = pathname.split("#");
  const [pathOnly] = withoutHash.split("?");
  if (!pathOnly || !pathOnly.startsWith("/") || pathOnly.startsWith("//")) return "";
  const slashless = pathOnly.replace(/\/+$/, "");
  return slashless === "" ? "/" : slashless;
}

function collectDocMtimes(items: DocItem[], mtimes: Map<string, number>) {
  for (const item of items) {
    if (item.items && item.items.length > 0) {
      collectDocMtimes(item.items, mtimes);
    } else {
      mtimes.set(item.slug, item.mtimeMs);
    }
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const entries = new Map<string, MetadataRoute.Sitemap[number]>();
  const add = (pathname: string, lastModified?: string) => {
    const normalized = normalizePath(pathname);
    if (!normalized) return;
    const url = normalized === "/" ? siteUrl : `${siteUrl}${normalized}`;
    if (entries.has(url)) return;
    entries.set(url, lastModified ? { url, lastModified } : { url });
  };

  const posts = await getAllBlogPosts();
  let latestBlogDate: Date | null = null;
  for (const post of posts) {
    const date = parsePublishedDate(post.lastEdited);
    if (date && (!latestBlogDate || date > latestBlogDate)) latestBlogDate = date;
  }

  add("/");
  add("/about");
  add("/contacts");
  add("/contact");
  add("/blog", latestBlogDate?.toISOString());
  const blogPageCount = getBlogArchivePageCount(posts.length);
  for (let page = 2; page <= blogPageCount; page += 1) add(`/blog/page/${page}`);
  add("/tools");
  add("/media");

  for (const post of posts) {
    add(`/blog/${post.slug}`, parsePublishedDate(post.lastEdited)?.toISOString());
  }

  for (const slug of NOOMO_CASE_SLUGS) add(`/cases/${slug}`);

  for (const slug of localToolSlugs) add(`/tools/${slug}`);
  for (const tool of getAllTools()) {
    if (tool.href.startsWith("/")) add(tool.href);
  }

  const docMtimes = new Map<string, number>();
  collectDocMtimes(docsNavigation, docMtimes);
  for (const slug of docsSlugs) {
    const mtime = docMtimes.get(slug);
    add(`/docs/${slug}`, mtime ? new Date(mtime).toISOString() : undefined);
  }

  for (const item of getAllMediaItems()) add(`/media/${item.id}`);

  return Array.from(entries.values());
}
