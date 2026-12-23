import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllBlogPosts } from "@/lib/blog-posts";
import { getBlogArchivePageCount } from "@/lib/blog-pagination";
import { avatarImage, baseUrl, siteName } from "@/lib/site";
import BlogArchivePage from "@/components/blog/BlogArchivePage";
import { BlogScrollRestoration } from "../../BlogScrollRestoration";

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
  const url = `${baseUrl}/blog/page/${page}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${title} | ${siteName}`,
      description,
      url,
      siteName,
      locale: "zh_CN",
      images: [avatarImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [avatarImage] },
  };
}

export default async function BlogArchiveRoute({ params }: { params: Promise<{ page: string }> }) {
  const { page: rawPage } = await params;
  const page = Number(rawPage);
  const allPosts = await getAllBlogPosts();
  const totalPages = getBlogArchivePageCount(allPosts.length);
  if (String(page) !== rawPage || !Number.isInteger(page) || page < 2 || page > totalPages)
    notFound();

  return (
    <>
      <BlogScrollRestoration />
      <BlogArchivePage allPosts={allPosts} page={page} totalPages={totalPages} />
    </>
  );
}
