import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog-posts";
import { markdownToHtml } from "@/lib/markdown";
import { avatarImage, baseUrl, siteName, storageHost } from "@/lib/site";
import { CalendarDays, Clock3, Layers, Share2, UserRound } from "lucide-react";
import BlogClient from "@/components/blog/blog-client";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ResourceCard, type BlogResourceSummary } from "@/components/blog/ResourceCard";
import { ArticleToc } from "@/components/blog/ArticleToc";
import { ArticleShareButton } from "@/components/blog/ArticleShareButton";

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "文章未找到", robots: { index: false, follow: false } };

  const imageUrl = post.imageUrl || avatarImage;
  const keywords = post.tags.join(", ");
  const canonicalUrl = `${baseUrl}/blog/${slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: formatDateToISO(post.lastEdited),
      authors: [post.author],
      images: [imageUrl],
      url: canonicalUrl,
      siteName,
      locale: "zh_CN",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
      creator: post.author,
    },
    alternates: { canonical: canonicalUrl },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  };
}

function formatDateToISO(dateStr: string): string | undefined {
  const match = dateStr.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  if (match) {
    const year = match[1];
    const month = match[2].padStart(2, "0");
    const day = match[3].padStart(2, "0");
    const parsed = new Date(`${year}-${month}-${day}T00:00:00+08:00`);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <BlogArticle params={params} />
    </Suspense>
  );
}

function ArticleFallback() {
  return (
    <div className="article-detail page-container">
      <div className="article-skeleton" aria-hidden="true" />
    </div>
  );
}

async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getBlogPostBySlug(slug), getAllBlogPosts()]);

  if (!post) {
    notFound();
  }

  const { content, headings } = await markdownToHtml(post.content, { headingOffset: 1 });
  const isoDate = formatDateToISO(post.lastEdited);
  const articleUrl = `${baseUrl}/blog/${slug}`;

  const primaryCat = post.category.split(",")[0]?.trim();
  const sameCategory: typeof allPosts = [];
  const fallback: typeof allPosts = [];
  for (const candidate of allPosts) {
    if (candidate.slug === slug) continue;
    if (primaryCat && candidate.category.includes(primaryCat)) {
      sameCategory.push(candidate);
      if (sameCategory.length === 3) break;
    } else if (fallback.length < 3) {
      fallback.push(candidate);
    }
  }
  const relatedPosts: BlogResourceSummary[] = sameCategory
    .concat(fallback.slice(0, 3 - sameCategory.length))
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      category: p.category,
      lastEdited: p.lastEdited,
      excerpt: p.excerpt,
      imageUrl: p.imageUrl,
      tags: p.tags,
      readingTime: p.readingTime,
    }));

  const displayCategories = post.category
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean)
    .slice(0, 3);

  const coverIndex = slug.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % 6;
  const coverSrc = post.imageUrl || `${storageHost}/YUN Blog bg ${coverIndex + 1}.svg`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.imageUrl ? [post.imageUrl] : [avatarImage],
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole,
      url: `${baseUrl}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      logo: { "@type": "ImageObject", url: avatarImage },
    },
    datePublished: isoDate,
    dateModified: isoDate,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    url: articleUrl,
    articleSection: post.category,
    keywords: post.tags.join(", "),
  };

  const breadcrumbItems = [
    { name: "首页", url: "/" },
    { name: "博客", url: "/blog" },
    { name: post.title, url: `/blog/${slug}` },
  ];

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbItems.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />

      <main className="article-detail page-container">
        <header className="article-hero">
          <div className="article-hero-content">
            <Link href="/blog" className="article-hero-back">
              ← 全部文章
            </Link>
            <div className="article-hero-eyebrow">
              {displayCategories.map((cat) => (
                <span key={cat} className="article-hero-category">
                  {cat}
                </span>
              ))}
            </div>
            <h1 className="article-hero-title">{post.title}</h1>
            {post.excerpt && <p className="article-hero-subheading">{post.excerpt}</p>}
          </div>

          <ul className="article-meta">
            <li className="article-meta-item">
              <span className="article-meta-icon" aria-hidden="true">
                <Layers className="h-5 w-5" />
              </span>
              <div className="article-meta-content">
                <span className="article-meta-label">分类</span>
                <span className="article-meta-value">
                  {displayCategories.length > 0 ? displayCategories.join(" · ") : "未分类"}
                </span>
              </div>
            </li>
            <li className="article-meta-item">
              <span className="article-meta-icon" aria-hidden="true">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div className="article-meta-content">
                <span className="article-meta-label">发布日期</span>
                <span className="article-meta-value">
                  <time dateTime={isoDate}>{post.lastEdited}</time>
                </span>
              </div>
            </li>
            <li className="article-meta-item">
              <span className="article-meta-icon" aria-hidden="true">
                <Clock3 className="h-5 w-5" />
              </span>
              <div className="article-meta-content">
                <span className="article-meta-label">阅读时间</span>
                <span className="article-meta-value">{post.readingTime}</span>
              </div>
            </li>
            <li className="article-meta-item">
              <span className="article-meta-icon" aria-hidden="true">
                <UserRound className="h-5 w-5" />
              </span>
              <div className="article-meta-content">
                <span className="article-meta-label">作者</span>
                <span className="article-meta-value">{post.author}</span>
              </div>
            </li>
            <li className="article-meta-item">
              <span className="article-meta-icon" aria-hidden="true">
                <Share2 className="h-5 w-5" />
              </span>
              <div className="article-meta-content">
                <span className="article-meta-label">分享</span>
                <span className="article-meta-value">
                  <ArticleShareButton />
                </span>
              </div>
            </li>
          </ul>
        </header>

        <div className="article-layout">
          <ArticleToc headings={headings} />

          <div className="article-content">
            <figure className="article-cover">
              <img
                src={coverSrc}
                alt={post.title}
                width={1200}
                height={675}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </figure>

            <article className="reading-article">
              <BlogClient content={content} />
            </article>

            <div className="article-footer">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span key={tag} className="reading-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/blog"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                返回文章列表 →
              </Link>
            </div>
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <section className="reading-related">
            <div className="reading-section-head">
              <div>
                <p className="reading-section-label">Keep reading</p>
                <h2 className="reading-section-title">更多文章</h2>
              </div>
              <Link
                href="/blog"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                查看全部 →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedPosts.map((item, idx) => (
                <ResourceCard key={item.slug} post={item} accentIndex={idx} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
