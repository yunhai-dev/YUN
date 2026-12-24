import type { Metadata } from "next";
import { avatarImage, baseUrl } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AboutPage } from "@/components/noomo/about/AboutPage";

const title = "关于我 - 全栈开发者 YunHai";
const description = "认识 YunHai（云云亦海），一名专注于全栈工程与 AI 应用的独立开发者。";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/about",
  openGraphTitle: title,
  openGraphType: "profile",
  twitterCard: "summary",
  twitterTitle: title,
});

export default function AboutRoute() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title,
    description,
    url: `${baseUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: "YunHai",
      alternateName: "云云亦海",
      url: `${baseUrl}/about`,
      image: avatarImage,
      sameAs: ["https://github.com/yunhai-dev", "https://gitee.com/yun2hai"],
    },
  };

  return (
    <>
      <JsonLd id="about-profile-schema" data={structuredData} />
      <AboutPage />
    </>
  );
}
