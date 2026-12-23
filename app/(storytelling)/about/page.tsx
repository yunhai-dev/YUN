import type { Metadata } from "next";
import Script from "next/script";
import { AboutPage } from "@/components/noomo/about/AboutPage";
import { avatarImage, baseUrl, siteName } from "@/lib/site";

const title = "关于我 - 全栈开发者 YunHai";
const description = "认识 YunHai（云云亦海），一名专注于全栈工程与 AI 应用的独立开发者。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/about` },
  openGraph: {
    type: "profile",
    title,
    description,
    url: `${baseUrl}/about`,
    siteName,
    locale: "zh_CN",
    images: [avatarImage],
  },
  twitter: { card: "summary", title, description, images: [avatarImage] },
};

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
      <Script
        id="about-profile-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <AboutPage />
    </>
  );
}
