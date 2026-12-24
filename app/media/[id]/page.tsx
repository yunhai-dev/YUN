import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllMediaItems, getMediaItemById } from "@/data/media";
import type { MediaItem } from "@/types/media";
import { siteName, baseUrl } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import MusicDetail from "./MusicDetail";

export async function generateStaticParams() {
  return getAllMediaItems().map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const musicItem = getMediaItemById(id);
  if (!musicItem) {
    return { title: "音乐未找到", robots: { index: false, follow: false } };
  }

  const description = `在${siteName}欣赏 ${musicItem.title} 的音乐作品与介绍`;
  return createPageMetadata({
    title: `${musicItem.title} - ${musicItem.author}`,
    description,
    path: `/media/${musicItem.id}`,
    robots: { index: true, follow: true },
    openGraphTitle: `${musicItem.title} | ${siteName}音乐`,
    openGraphType: "music.song",
    images: musicItem.imageUrl ? [musicItem.imageUrl] : [],
    twitterTitle: `${musicItem.title} | ${siteName}音乐`,
  });
}

export default function MediaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070707]" />}>
      <MediaDetailContent params={params} />
    </Suspense>
  );
}

async function MediaDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const musicItem: MediaItem | undefined = getMediaItemById(id);
  if (!musicItem) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: musicItem.title,
    description: `欣赏${musicItem.title}的音乐作品`,
    image: musicItem.imageUrl ? [musicItem.imageUrl] : undefined,
    url: `${baseUrl}/media/${musicItem.id}`,
    byArtist: {
      "@type": "MusicGroup",
      name: musicItem.author,
    },
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <MusicDetail musicItem={musicItem} />
    </>
  );
}
