import { cache } from "react";
import { blogFiles, digestFiles } from "@/data/content-catalog";
import matter from "gray-matter";
import type { BlogPost } from "@/types/blog";

// 计算文章的阅读时间
function calculateReadingTime(content: string): string {
  const wordsPerMinute = 200;
  const wordCount = content.replace(/<[^>]*>/g, "").length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);
  return `${readingTime} 分钟阅读`;
}

// 日期转数字
function convertChineseDateToNumber(dateStr: string) {
  // 使用正则提取年月日
  const match = dateStr.match(/(\d{4}).(\d{1,2}).(\d{1,2})./);
  if (!match) return 0;

  const year = match[1];
  const month = match[2].padStart(2, "0");
  const day = match[3].padStart(2, "0");

  return parseInt(`${year}${month}${day}`, 10);
}

/**
 * Parse a post date (Chinese `YYYY年M月D日` or an ISO/date string) into a Date, or null when the
 * value is missing or unparseable.
 */
export function parsePublishedDate(value: string | undefined): Date | null {
  if (!value) return null;
  const trimmed = value.trim().replace(/^["']|["']$/g, "");
  const match = trimmed.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  const iso = match
    ? `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}T00:00:00+08:00`
    : trimmed;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** ISO-8601 form of {@link parsePublishedDate}, or undefined when the date is missing/invalid. */
export function formatPublishedDateISO(value: string | undefined): string | undefined {
  return parsePublishedDate(value)?.toISOString();
}

function readBlogPost(slug: string, file: (typeof blogFiles)[string]): BlogPost {
  const { data, content } = matter(file.source);
  return {
    slug,
    title: data.title || "无标题",
    category: data.category || "未分类",
    lastEdited: data.lastEdited || new Date(file.mtimeMs).toISOString(),
    author: data.author || "YunHai",
    authorRole: data.authorRole || "",
    tags: data.tags || [],
    content,
    excerpt: data.excerpt || content.slice(0, 200) + "...",
    imageUrl: data.imageUrl || "",
    readingTime: calculateReadingTime(content),
  };
}

function readAllBlogPosts(): Promise<BlogPost[]> {
  const posts = Object.entries(blogFiles).map(([slug, file]) => readBlogPost(slug, file));
  posts.sort(
    (a, b) => convertChineseDateToNumber(b.lastEdited) - convertChineseDateToNumber(a.lastEdited),
  );
  return Promise.resolve(posts);
}

let allPostsCache: Promise<BlogPost[]> | null = null;

export function getAllBlogPosts(): Promise<BlogPost[]> {
  allPostsCache ??= readAllBlogPosts();
  return allPostsCache;
}

// 获取特定博客文章
export const getBlogPostBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  const file = Object.hasOwn(blogFiles, slug) ? blogFiles[slug] : undefined;
  return file ? readBlogPost(slug, file) : null;
});

let digestsCache: BlogPost[] | undefined;

export function getAllDigests(): BlogPost[] {
  return (digestsCache ??= Object.keys(digestFiles)
    .toSorted((a, b) => b.localeCompare(a))
    .map((date) => readBlogPost(date, digestFiles[date])));
}

export function getDigestByDate(date: string): BlogPost | null {
  return Object.hasOwn(digestFiles, date) ? readBlogPost(date, digestFiles[date]) : null;
}
