import type { BlogPost } from "@/types/blog";
import {
  getBlogArchivePageHref,
  BLOG_ARCHIVE_PAGE_SIZE,
  BLOG_FEATURED_POST_COUNT,
} from "@/lib/blog-pagination";
import { baseUrl, siteName } from "@/lib/site";
import type { BlogResourceSummary } from "@/components/blog/ResourceCard";
import { BlogResourcesBrowser } from "@/components/blog/BlogResourcesBrowser";

export default function BlogArchivePage({
  allPosts,
  page,
  totalPages,
}: {
  allPosts: BlogPost[];
  page: number;
  totalPages: number;
}) {
  const archiveOffset = BLOG_FEATURED_POST_COUNT + (page - 1) * BLOG_ARCHIVE_PAGE_SIZE;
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
  const listedPosts =
    page === 1
      ? allPosts.slice(0, BLOG_FEATURED_POST_COUNT + BLOG_ARCHIVE_PAGE_SIZE)
      : allPosts.slice(archiveOffset, archiveOffset + BLOG_ARCHIVE_PAGE_SIZE);
  const pageUrl = `${baseUrl}${getBlogArchivePageHref(page)}`;
  const description = `${siteName} 博客第 ${page} 页，收录 AI 开发、全栈工程与项目实践文章。`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page === 1 ? `博客 | ${siteName}` : `博客文章第 ${page} 页 | ${siteName}`,
    description,
    url: pageUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: listedPosts.map((post, index) => ({
        "@type": "ListItem",
        position: page === 1 ? index + 1 : archiveOffset + index + 1,
        url: `${baseUrl}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <BlogResourcesBrowser
        key={page}
        allPosts={summaries}
        initialPage={page}
        totalPages={totalPages}
      />
    </>
  );
}
