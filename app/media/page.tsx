import type { Metadata } from "next";
import Script from "next/script";
import { getAllMediaItems } from "@/data/media";
import { avatarImage, baseUrl, siteName } from "@/lib/site";
import { MediaLibrary } from "./MediaLibrary";

const title = `音乐收藏 | ${siteName}`;
const description = `在${siteName}音乐收藏中探索原创歌曲、音乐作品与歌词可视化体验。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/media` },
  openGraph: {
    type: "website",
    title,
    description,
    url: `${baseUrl}/media`,
    siteName,
    locale: "zh_CN",
    images: [avatarImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [avatarImage] },
};

const MediaPage = () => {
  const musicItems = getAllMediaItems();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${baseUrl}/media`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: musicItems.length,
      itemListElement: musicItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${item.title} - ${item.author}`,
        url: `${baseUrl}/media/${item.id}`,
      })),
    },
  };

  return (
    <>
      <Script
        id="media-collection-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main className="min-h-screen bg-[#070707]">
        <MediaLibrary items={musicItems} />
      </main>
    </>
  );
};

export default MediaPage;
