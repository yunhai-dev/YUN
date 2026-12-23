import { Suspense } from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { getAllMediaItems, getMediaItemById } from "@/data/media";
import type { MediaItem } from "@/types/media";
import { siteName, baseUrl } from "@/lib/site";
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

  return {
    title: `${musicItem.title} - ${musicItem.author}`,
    description: `在${siteName}欣赏 ${musicItem.title} 的音乐作品与介绍`,
    openGraph: {
      title: `${musicItem.title} | ${siteName}音乐`,
      description: `在${siteName}欣赏 ${musicItem.title} 的音乐作品与介绍`,
      type: "music.song",
      images: musicItem.imageUrl
        ? [
            {
              url: musicItem.imageUrl,
              width: 1200,
              height: 630,
              alt: musicItem.title,
            },
          ]
        : undefined,
      siteName,
    },
    twitter: {
      card: "summary_large_image",
      title: `${musicItem.title} | ${siteName}音乐`,
      description: `在${siteName}欣赏 ${musicItem.title} 的音乐作品与介绍`,
      images: musicItem.imageUrl ? [musicItem.imageUrl] : undefined,
    },
    alternates: {
      canonical: `${baseUrl}/media/${musicItem.id}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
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
      name: siteName,
    },
  };

  return (
    <>
      <Script
        id="music-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <MusicDetail musicItem={musicItem} />
    </>
  );
}
