import { cache, Suspense } from "react";
import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import matter from "gray-matter";
import { markdownToHtml } from "@/lib/markdown";
import { avatarImage, baseUrl, siteName } from "@/lib/site";
import { docsNavigation, docsSlugs } from "@/data/docs-structure";
import { DocsClient } from "@/components/docs-client";
import { ReadingProgress } from "@/components/blog/reading-progress";

const docsDirectory = path.join(process.cwd(), "content/docs");

const getDocBySlug = cache(async (slug: string) => {
  try {
    const relativePath = `${slug.replace(/-yun-/g, "/")}.md`;
    const fullPath = path.resolve(docsDirectory, relativePath);
    if (!fullPath.startsWith(`${docsDirectory}${path.sep}`)) return null;
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const modifiedAt = fs.statSync(fullPath).mtime.toISOString();
    const parsedDate = data.date ? new Date(data.date) : null;
    return {
      slug,
      title: data.title || "无标题",
      description: data.description || "",
      keywords: data.keywords || [],
      date:
        parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : modifiedAt,
      content,
    };
  } catch {
    return null;
  }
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

  const url = `${baseUrl}/docs/${slug}`;
  const description = doc.description || `${doc.title} 的详细文档、教程与使用说明。`;

  return {
    title: doc.title,
    description,
    keywords: doc.keywords?.length ? doc.keywords : [doc.title, "YunHai", "文档", "教程"],
    openGraph: {
      title: `${doc.title} | ${siteName}`,
      description,
      type: "article",
      url,
      images: [{ url: avatarImage, width: 1200, height: 630, alt: doc.title }],
      siteName,
    },
    twitter: {
      card: "summary_large_image",
      title: `${doc.title} | ${siteName}`,
      description,
      images: [avatarImage],
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
  };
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
