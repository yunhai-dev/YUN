import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("mermaid");

export default function MermaidLayout({ children }: { children: React.ReactNode }) {
  return children;
}
