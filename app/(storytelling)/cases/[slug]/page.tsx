import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { baseUrl, siteName } from "@/lib/site";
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
  const url = `${baseUrl}/cases/${slug}`;

  return {
    title: `${title} 项目案例`,
    description,
    keywords: data.hero.tags.map((tag) => tag.replace(/<[^>]*>/g, "").trim()),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${title} 项目案例 | ${siteName}`,
      description,
      url,
      siteName,
      locale: "zh_CN",
      images: [{ url: data.image, alt: `${title} 项目` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [data.image] },
  };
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <NoomoCaseView data={data} />
    </>
  );
}
