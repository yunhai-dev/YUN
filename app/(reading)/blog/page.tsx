import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog-posts";
import { siteName } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
import { getBlogArchivePageCount } from "@/lib/blog-pagination";
import BlogArchivePage from "@/components/blog/BlogArchivePage";
import { BlogScrollRestoration } from "./BlogScrollRestoration";

const title = "技术博客 - AI 开发与全栈开发文章";
const description = `${siteName} 博客 - 技术文章、AI 开发、全栈开发经验与项目分享。`;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/blog",
  keywords: ["技术博客", "AI 开发", "Python", "Next.js", "全栈开发", "YunHai"],
  openGraphTitle: `博客 | ${siteName}`,
  twitterTitle: `博客 | ${siteName}`,
});

export default async function BlogPage() {
  const allPosts = await getAllBlogPosts();
  const totalPages = getBlogArchivePageCount(allPosts.length);

  return (
    <>
      <BlogScrollRestoration />
      <BlogArchivePage allPosts={allPosts} page={1} totalPages={totalPages} />
    </>
  );
}
