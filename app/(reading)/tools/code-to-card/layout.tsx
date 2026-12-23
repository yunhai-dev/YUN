import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("code-to-card");

export default function CodeToCardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
