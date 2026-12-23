import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("lrc-edit");

export default function LrcEditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
