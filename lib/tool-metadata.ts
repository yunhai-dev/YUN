import type { Metadata } from "next";
import { getAllTools } from "@/data/tools";
import { avatarImage, baseUrl, siteName } from "@/lib/site";

export const localToolSlugs = [
  "code-to-card",
  "color-picker",
  "comment-system",
  "expense-tracker",
  "flv-online",
  "json-formatter",
  "jwt-decoder",
  "lrc-edit",
  "markdown-editor",
  "mermaid",
  "p2p-transfer",
  "regex-tester",
  "text-diff",
  "tree-converter",
  "url-encoder",
] as const;

export type LocalToolSlug = (typeof localToolSlugs)[number];

type LocalToolCopy = {
  name: string;
  description: string;
  href: `/tools/${LocalToolSlug}`;
};

// The catalog's regex-tester entry links to regex101.com, while the local
// /tools/regex-tester page uses its own copy. Keep that single override here
// instead of matching the external catalog entry by id.
const localToolCopyOverrides: Partial<Record<LocalToolSlug, LocalToolCopy>> = {
  "regex-tester": {
    name: "正则表达式测试器",
    description: "实时测试正则表达式，高亮显示匹配结果。",
    href: "/tools/regex-tester",
  },
};

function getLocalToolCopy(slug: LocalToolSlug): LocalToolCopy | undefined {
  const href: LocalToolCopy["href"] = `/tools/${slug}`;
  const tool = getAllTools().find((item) => item.href === href);
  if (tool) {
    return { name: tool.name, description: tool.description, href };
  }
  return localToolCopyOverrides[slug];
}

export function getLocalToolMetadata(slug: LocalToolSlug): Metadata {
  const copy = getLocalToolCopy(slug);
  if (!copy) {
    throw new Error(`Missing local tool copy for ${slug}`);
  }

  const url = `${baseUrl}${copy.href}`;
  const socialTitle = `${copy.name} | ${siteName}`;

  return {
    title: copy.name,
    description: copy.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: socialTitle,
      description: copy.description,
      url,
      siteName,
      locale: "zh_CN",
      type: "website",
      images: [avatarImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: copy.description,
      images: [avatarImage],
    },
  };
}
