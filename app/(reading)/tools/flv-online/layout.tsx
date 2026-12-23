import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("flv-online");

export default function FlvOnlineLayout({ children }: { children: React.ReactNode }) {
  return children;
}
