import type { Metadata } from "next";
import { getAllTools } from "@/data/tools";
import { baseUrl, siteName } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import ToolsBrowser from "./ToolsBrowser";

const pageUrl = `${baseUrl}/tools`;
const title = `在线工具箱 - 开发者实用工具 | ${siteName}`;
const description =
  "精选开发者在线工具，包含 JSON 格式化、Markdown 编辑、文本对比、URL 编码、P2P 传输等功能。";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/tools",
  keywords: ["在线工具", "JSON 格式化", "Markdown 编辑器", "文本对比", "开发工具"],
  openGraphTitle: title,
  twitterTitle: title,
});

export default function ToolsPage() {
  const tools = getAllTools();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: pageUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        url: tool.href.startsWith("/") ? `${baseUrl}${tool.href}` : tool.href,
      })),
    },
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <ToolsBrowser />
    </>
  );
}
