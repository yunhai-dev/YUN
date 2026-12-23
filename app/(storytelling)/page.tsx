import { NoomoHomePage } from "@/components/noomo/home/NoomoHomePage";
import type { Metadata } from "next";
import { avatarImage, baseUrl, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "云云亦海 - 全栈开发者与 AI 应用开发",
  description: "YunHai 的个人网站，分享全栈开发、AI 应用、开源项目与技术实践。",
  alternates: { canonical: baseUrl },
  openGraph: {
    type: "website",
    title: "云云亦海 - 全栈开发者与 AI 应用开发",
    description: "分享全栈开发、AI 应用、开源项目与技术实践。",
    url: baseUrl,
    siteName,
    locale: "zh_CN",
    images: [avatarImage],
  },
  twitter: {
    card: "summary",
    title: "云云亦海 - 全栈开发者与 AI 应用开发",
    description: "分享全栈开发、AI 应用、开源项目与技术实践。",
    images: [avatarImage],
  },
};

export default function Home() {
  return <NoomoHomePage />;
}
