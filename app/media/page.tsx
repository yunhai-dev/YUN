import type { Metadata } from "next";
import { getAllMediaItems } from "@/data/media";
import { baseUrl, siteName } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { MediaLibrary } from "./MediaLibrary";

const title = `音乐收藏 | ${siteName}`;
const description = `在${siteName}音乐收藏中探索原创歌曲、音乐作品与歌词可视化体验。`;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/media",
  openGraphTitle: title,
  twitterTitle: title,
});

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
      <JsonLd id="media-collection-schema" data={structuredData} />
      <main className="min-h-screen bg-[#070707]">
        <MediaLibrary items={musicItems} />
      </main>
    </>
  );
};

export default MediaPage;
