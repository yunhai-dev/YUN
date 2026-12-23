import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("markdown-editor");

export default function MarkdownEditorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
