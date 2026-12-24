import { cache, Suspense } from "react";
import type { Metadata } from "next";
import { docFiles } from "@/data/content-catalog";
import { notFound } from "next/navigation";
import matter from "gray-matter";
import { markdownToHtml } from "@/lib/markdown";
import { avatarImage, baseUrl, siteName } from "@/lib/site";
import { buildBreadcrumbList, createPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { docsNavigation, docsSlugs } from "@/data/docs-structure";
import { DocsClient } from "@/components/docs/DocsClient";
import { ReadingProgress } from "@/components/blog/ReadingProgress";

const getDocBySlug = cache(async (slug: string) => {
  const file = Object.hasOwn(docFiles, slug) ? docFiles[slug] : undefined;
  if (!file) return null;
  const { data, content } = matter(file.source);
  const modifiedAt = new Date(file.mtimeMs).toISOString();
  const parsedDate = data.date ? new Date(data.date) : null;
  return {
    slug,
    title: data.title || "无标题",
    description: data.description || "",
    keywords: data.keywords || [],
    date: parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : modifiedAt,
    content,
  };
});

export async function generateStaticParams() {
  return docsSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);
  if (!doc) {
    return {
      title: "文档未找到",
      description: "未找到相关文档内容。",
      robots: { index: false, follow: false },
    };
  }

  const description = doc.description || `${doc.title} 的详细文档、教程与使用说明。`;

  return createPageMetadata({
    title: doc.title,
    description,
    path: `/docs/${slug}`,
    keywords: doc.keywords?.length ? doc.keywords : [doc.title, "YunHai", "文档", "教程"],
    robots: { index: true, follow: true },
    openGraphTitle: `${doc.title} | ${siteName}`,
    openGraphType: "article",
    images: [{ url: avatarImage, width: 1200, height: 630, alt: doc.title }],
    twitterTitle: `${doc.title} | ${siteName}`,
    twitterImages: [avatarImage],
  });
}

function DocsFallback() {
  return (
    <div className="page-container">
      <div className="article-skeleton" aria-hidden="true" />
    </div>
  );
}

export default function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<DocsFallback />}>
      <DocContent params={params} />
    </Suspense>
  );
}

async function DocContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);
  if (!doc) notFound();

  const { content: contentHtml, headings } = await markdownToHtml(doc.content || "", {
    headingOffset: 1,
  });
  const description = doc.description || `${doc.title} 的详细文档、教程与使用说明。`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: doc.title,
    description,
    image: [avatarImage],
    datePublished: doc.date,
    dateModified: doc.date,
    author: { "@type": "Person", name: "YunHai", url: `${baseUrl}/about` },
    publisher: {
      "@type": "Organization",
      name: siteName,
      logo: { "@type": "ImageObject", url: avatarImage },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${baseUrl}/docs/${slug}` },
  };

  const breadcrumbItems = [
    { name: "首页", url: "/" },
    { name: "文档", url: "/docs" },
    { name: doc.title, url: `/docs/${slug}` },
  ];

  return (
    <>
      <ReadingProgress />
      <JsonLd data={structuredData} />
      <JsonLd data={buildBreadcrumbList(breadcrumbItems)} />
      <DocsClient
        allDocs={docsNavigation}
        title={doc.title}
        currentSlug={slug}
        contentHtml={contentHtml}
        headings={headings}
      />
    </>
  );
}
