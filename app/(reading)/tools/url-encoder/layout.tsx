import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("url-encoder");

export default function UrlEncoderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
