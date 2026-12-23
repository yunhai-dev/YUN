import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("jwt-decoder");

export default function JwtDecoderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
