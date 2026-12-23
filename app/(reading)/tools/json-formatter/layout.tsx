import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("json-formatter");

export default function JsonFormatterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
