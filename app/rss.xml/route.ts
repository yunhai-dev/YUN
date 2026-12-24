import { getAllBlogPosts } from "@/lib/blog-posts";
import { renderPostFeed } from "@/lib/post-feed";
import { siteName } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  return renderPostFeed({
    posts: await getAllBlogPosts(),
    articleBase: "/blog",
    feedPath: "/rss.xml",
    title: siteName,
    description: `${siteName} - 技术博客、开发笔记与项目分享`,
  });
}
