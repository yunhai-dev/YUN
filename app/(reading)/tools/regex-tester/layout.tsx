import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("regex-tester");

export default function RegexTesterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
