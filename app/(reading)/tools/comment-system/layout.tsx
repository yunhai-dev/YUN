import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("comment-system");

export default function CommentSystemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
