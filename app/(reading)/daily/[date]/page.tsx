import { notFound } from "next/navigation";
import { BlogArticle, getArticleMetadata } from "@/components/blog/BlogArticle";
import { getAllDigests, getDigestByDate } from "@/lib/blog-posts";

type DailyPageProps = { params: Promise<{ date: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDigests().map(({ slug }) => ({ date: slug }));
}

export async function generateMetadata({ params }: DailyPageProps) {
  const { date } = await params;
  return getArticleMetadata(getDigestByDate(date), "/daily");
}

export default async function DailyIssuePage({ params }: DailyPageProps) {
  const { date } = await params;
  const post = getDigestByDate(date);
  if (!post) notFound();

  return (
    <BlogArticle
      post={post}
      allPosts={getAllDigests()}
      archivePath="/daily"
      archiveLabel="科技早报"
    />
  );
}
