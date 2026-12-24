import type { Metadata } from "next";
import { avatarImage, baseUrl, siteName } from "@/lib/site";

export type MetadataImage = string | { url: string; width?: number; height?: number; alt?: string };

export type PageOpenGraphType = "website" | "article" | "profile" | "music.song";

export interface PageMetadataOptions {
  title: string;
  description: string;
  /** Canonical path starting with "/". */
  path: string;
  keywords?: string | string[];
  authors?: Metadata["authors"];
  robots?: Metadata["robots"];
  /** Defaults to `title`. */
  openGraphTitle?: string;
  openGraphType?: PageOpenGraphType;
  /** Shared by Open Graph and Twitter; defaults to the site avatar. Pass [] to omit. */
  images?: MetadataImage[];
  /** Defaults to `images`; use when Twitter needs a different image set. */
  twitterImages?: MetadataImage[];
  article?: {
    publishedTime?: string;
    authors?: string[];
  };
  /** Defaults to `openGraphTitle`; use when Twitter needs a different title. */
  twitterTitle?: string;
  twitterCard?: "summary" | "summary_large_image";
  twitterCreator?: string;
}

/**
 * Builds the standard site metadata block: canonical URL, zh-CN Open Graph tags with the site
 * name, and a Twitter card. Keeps every route's metadata consistent without repeating the same
 * boilerplate.
 */
export function createPageMetadata(options: PageMetadataOptions): Metadata {
  const {
    title,
    description,
    path,
    keywords,
    authors,
    robots,
    openGraphType = "website",
    openGraphTitle = title,
    twitterCard = "summary_large_image",
    twitterTitle = openGraphTitle,
    twitterCreator,
    article,
  } = options;
  const images = options.images ?? [avatarImage];
  const twitterImages = options.twitterImages ?? images;
  const url = `${baseUrl}${path}`;
  const openGraphBase = {
    title: openGraphTitle,
    description,
    siteName,
    locale: "zh_CN",
    url,
    ...(images.length > 0 ? { images } : {}),
  };
  const openGraph: Metadata["openGraph"] =
    openGraphType === "article"
      ? {
          ...openGraphBase,
          type: "article",
          ...(article?.publishedTime ? { publishedTime: article.publishedTime } : {}),
          ...(article?.authors ? { authors: article.authors } : {}),
        }
      : openGraphType === "profile"
        ? { ...openGraphBase, type: "profile" }
        : openGraphType === "music.song"
          ? { ...openGraphBase, type: "music.song" }
          : { ...openGraphBase, type: "website" };

  const metadata: Metadata = {
    title,
    description,
    openGraph,
    twitter: {
      card: twitterCard,
      title: twitterTitle,
      description,
      ...(twitterImages.length > 0 ? { images: twitterImages } : {}),
      ...(twitterCreator ? { creator: twitterCreator } : {}),
    },
    alternates: { canonical: url },
  };
  if (keywords !== undefined) metadata.keywords = keywords;
  if (authors !== undefined) metadata.authors = authors;
  if (robots !== undefined) metadata.robots = robots;
  return metadata;
}

/** Builds a `BreadcrumbList` JSON-LD payload from relative/absolute item URLs. */
export function buildBreadcrumbList(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}
