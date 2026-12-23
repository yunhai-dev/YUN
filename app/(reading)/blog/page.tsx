import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog-posts";
import { avatarImage, baseUrl, siteName } from "@/lib/site";
import type { BlogResourceSummary } from "@/components/blog/ResourceCard";
import { BlogScrollRestoration } from "./BlogScrollRestoration";
import { BlogResourcesBrowser } from "./BlogResourcesBrowser";

export const metadata: Metadata = {
  title: "技术博客 - AI开发与全栈开发文章",
  description: `${siteName} 博客 - 技术文章、AI开发、全栈开发经验与项目分享。`,
  keywords: ["技术博客", "AI开发", "Python", "Next.js", "全栈开发", "YunHai"],
  openGraph: {
    title: `博客 | ${siteName}`,
    description: `${siteName} 博客 - 技术文章、AI开发、全栈开发经验与项目分享。`,
    url: `${baseUrl}/blog`,
    images: [avatarImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `博客 | ${siteName}`,
    description: `${siteName} 博客 - 技术文章、AI开发、全栈开发经验与项目分享。`,
    images: [avatarImage],
  },
  alternates: {
    canonical: `${baseUrl}/blog`,
  },
};

export default async function BlogPage() {
  const allPosts = await getAllBlogPosts();

  const summaries: BlogResourceSummary[] = allPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    category: post.category,
    lastEdited: post.lastEdited,
    excerpt: post.excerpt,
    imageUrl: post.imageUrl,
    tags: post.tags,
    readingTime: post.readingTime,
  }));

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `博客 | ${siteName}`,
    description: `${siteName} 博客 - 技术文章、AI开发、全栈开发经验与项目分享。`,
    url: `${baseUrl}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allPosts.slice(0, 10).map((post, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${baseUrl}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <BlogScrollRestoration />

      <BlogResourcesBrowser allPosts={summaries} />
    </>
  );
}
