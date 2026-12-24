import type { MetadataRoute } from "next";
import { getAllBlogPosts, getAllDigests, parsePublishedDate } from "@/lib/blog-posts";
import { getBlogArchivePageCount } from "@/lib/blog-pagination";
import { getAllMediaItems } from "@/data/media";
import { getAllTools } from "@/data/tools";
import { docsNavigation, docsSlugs } from "@/data/docs-structure";
import { NOOMO_CASE_SLUGS } from "@/components/noomo/cases/cases-data";
import { localToolSlugs } from "@/lib/tool-metadata";
import { baseUrl } from "@/lib/site";
import type { DocItem } from "@/types/docs";

export const dynamic = "force-static";

const siteUrl = baseUrl.replace(/\/+$/, "");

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
  add("/blog", latestBlogDate?.toISOString());
  const digests = getAllDigests();
  add("/daily", parsePublishedDate(digests[0]?.lastEdited)?.toISOString());
  const blogPageCount = getBlogArchivePageCount(posts.length);
  for (let page = 2; page <= blogPageCount; page += 1) add(`/blog/page/${page}`);
  add("/tools");
  add("/media");

  for (const post of posts) {
    add(`/blog/${post.slug}`, parsePublishedDate(post.lastEdited)?.toISOString());
  }
  for (const digest of digests) {
    add(`/daily/${digest.slug}`, parsePublishedDate(digest.lastEdited)?.toISOString());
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
