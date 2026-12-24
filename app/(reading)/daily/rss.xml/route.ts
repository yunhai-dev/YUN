import { getAllDigests } from "@/lib/blog-posts";
import { renderPostFeed } from "@/lib/post-feed";
import { siteName } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return renderPostFeed({
    posts: getAllDigests(),
    articleBase: "/daily",
    feedPath: "/daily/rss.xml",
    homePath: "/daily",
    title: `科技早报 | ${siteName}`,
    description: "科技早报，汇总人工智能、开发者工具与科技行业动态。",
  });
}
