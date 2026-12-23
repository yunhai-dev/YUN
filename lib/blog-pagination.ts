export const BLOG_ARCHIVE_PAGE_SIZE = 9;
export const BLOG_FEATURED_POST_COUNT = 5;

export function getBlogArchivePageCount(postCount: number): number {
  const archivePostCount = Math.max(0, postCount - BLOG_FEATURED_POST_COUNT);
  return Math.max(1, Math.ceil(archivePostCount / BLOG_ARCHIVE_PAGE_SIZE));
}

export function getBlogArchivePageHref(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}
