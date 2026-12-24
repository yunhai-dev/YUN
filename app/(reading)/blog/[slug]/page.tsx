import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleFallback, BlogArticle, getArticleMetadata } from "@/components/blog/BlogArticle";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog-posts";

type BlogPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllBlogPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params;
  return getArticleMetadata(await getBlogPostBySlug(slug), "/blog");
}

async function BlogPostContent({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <BlogArticle
      post={post}
      allPosts={await getAllBlogPosts()}
      archivePath="/blog"
      archiveLabel="博客"
    />
  );
}

export default function BlogPostPage({ params }: BlogPageProps) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
