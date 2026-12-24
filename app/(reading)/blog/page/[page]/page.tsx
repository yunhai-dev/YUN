import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getAllBlogPosts } from "@/lib/blog-posts";
import { getBlogArchivePageCount } from "@/lib/blog-pagination";
import { createPageMetadata } from "@/lib/seo";
import { siteName } from "@/lib/site";
import BlogArchivePage from "@/components/blog/BlogArchivePage";
import { BlogScrollRestoration } from "@/app/(reading)/blog/BlogScrollRestoration";

// Last page of the combined archive before the daily digests moved.
const LAST_LEGACY_ARCHIVE_PAGE = 20;

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  const totalPages = getBlogArchivePageCount(posts.length);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page: rawPage } = await params;
  const page = Number(rawPage);
  const posts = await getAllBlogPosts();
  const totalPages = getBlogArchivePageCount(posts.length);
  if (String(page) !== rawPage || !Number.isInteger(page) || page < 2 || page > totalPages) {
    return { title: "文章归档未找到", robots: { index: false, follow: false } };
  }

  const title = `博客文章第 ${page} 页`;
  const description = `${siteName} 博客第 ${page} 页，收录 AI 开发、全栈工程与项目实践文章。`;
  return createPageMetadata({
    title,
    description,
    path: `/blog/page/${page}`,
    openGraphTitle: `${title} | ${siteName}`,
    twitterTitle: title,
  });
}

export default async function BlogArchiveRoute({ params }: { params: Promise<{ page: string }> }) {
  const { page: rawPage } = await params;
  const page = Number(rawPage);
  const allPosts = await getAllBlogPosts();
  const totalPages = getBlogArchivePageCount(allPosts.length);
  if (String(page) !== rawPage || !Number.isInteger(page) || page < 2) notFound();
  if (page > totalPages) {
    if (page <= LAST_LEGACY_ARCHIVE_PAGE) redirect("/daily");
    notFound();
  }

  return (
    <>
      <BlogScrollRestoration />
      <BlogArchivePage allPosts={allPosts} page={page} totalPages={totalPages} />
    </>
  );
}
