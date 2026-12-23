import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("tree-converter");

export default function TreeConverterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
