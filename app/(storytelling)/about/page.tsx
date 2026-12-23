import type { Metadata } from "next";
import { AboutPage } from "@/components/noomo/about/AboutPage";
import { avatarImage, siteName } from "@/lib/site";

const title = "关于我 - 全栈开发者 YunHai";
const description = "认识 YunHai（云云亦海）：一名专注于全栈工程与 AI 应用的独立开发者。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/about",
    siteName,
    locale: "zh_CN",
    images: [avatarImage],
  },
  twitter: { card: "summary", title, description, images: [avatarImage] },
};

export default function AboutRoute() {
  return <AboutPage />;
}
