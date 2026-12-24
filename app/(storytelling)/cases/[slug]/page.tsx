import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { baseUrl, siteName } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { NOOMO_CASES, NOOMO_CASE_SLUGS } from "@/components/noomo/cases/cases-data";
import { NoomoCaseView } from "@/components/noomo/cases/NoomoCaseView";

export function generateStaticParams() {
  return NOOMO_CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = NOOMO_CASES[slug];
  if (!data) return { title: "项目未找到", robots: { index: false, follow: false } };

  const title = data.hero.title
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const description = `${data.body.title} ${data.body.texts}`
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
  return createPageMetadata({
    title: `${title} 项目案例`,
    description,
    path: `/cases/${slug}`,
    keywords: data.hero.tags.map((tag) => tag.replace(/<[^>]*>/g, "").trim()),
    openGraphTitle: `${title} 项目案例 | ${siteName}`,
    openGraphType: "article",
    images: [{ url: data.image, alt: `${title} 项目` }],
    twitterTitle: title,
    twitterImages: [data.image],
  });
}

export default function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <CaseContent params={params} />
    </Suspense>
  );
}

async function CaseContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = NOOMO_CASES[slug];
  if (!data) notFound();

  const title = data.hero.title
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const description = `${data.body.title} ${data.body.texts}`
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    image: data.image,
    url: `${baseUrl}/cases/${slug}`,
    author: { "@type": "Person", name: "YunHai", url: `${baseUrl}/about` },
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <NoomoCaseView data={data} />
    </>
  );
}
