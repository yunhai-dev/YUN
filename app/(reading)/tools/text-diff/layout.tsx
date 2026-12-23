import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("text-diff");

export default function TextDiffLayout({ children }: { children: React.ReactNode }) {
  return children;
}
