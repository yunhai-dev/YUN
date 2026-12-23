import { cache } from "react";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost } from "@/types/blog";

// 获取博客文件目录
const blogsDirectory = path.join(process.cwd(), "content/blogs");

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

function readBlogPost(slug: string): BlogPost {
  const fullPath = path.join(blogsDirectory, `${slug}.md`);
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
  return {
    slug,
    title: data.title || "无标题",
    category: data.category || "未分类",
    lastEdited: data.lastEdited || fs.statSync(fullPath).mtime.toISOString(),
    author: data.author || "YunHai",
    authorRole: data.authorRole || "",
    tags: data.tags || [],
    content,
    excerpt: data.excerpt || content.slice(0, 200) + "...",
    imageUrl: data.imageUrl || "",
    readingTime: calculateReadingTime(content),
  };
}

// 获取所有博客文章
async function readAllBlogPosts(): Promise<BlogPost[]> {
  try {
    // 确保目录存在
    if (!fs.existsSync(blogsDirectory)) {
      console.warn("博客目录不存在:", blogsDirectory);
      return [];
    }

    // 读取所有 .md 文件
    const fileNames = fs.readdirSync(blogsDirectory);

    const allPosts = fileNames
      .filter((fileName) => fileName.endsWith(".md"))
      .map((fileName) => readBlogPost(fileName.slice(0, -3)));

    // 按修改时间排序（新的在前）
    return allPosts.sort((a, b) => {
      return convertChineseDateToNumber(b.lastEdited) - convertChineseDateToNumber(a.lastEdited);
    });
  } catch (error) {
    console.error("获取博客文章列表出错:", error);
    return [];
  }
}

// Blog pages share the parsed catalog in production. Development reads the current files.
let allPostsCache: Promise<BlogPost[]> | null = null;

export function getAllBlogPosts(): Promise<BlogPost[]> {
  if (process.env.NODE_ENV === "development") return readAllBlogPosts();
  allPostsCache ??= readAllBlogPosts();
  return allPostsCache;
}

// 获取特定博客文章
export const getBlogPostBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  try {
    return readBlogPost(slug);
  } catch (error) {
    console.error(`获取博客文章 ${slug} 出错:`, error);
    return null;
  }
});
