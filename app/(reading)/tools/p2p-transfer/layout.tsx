import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("p2p-transfer");

export default function P2pTransferLayout({ children }: { children: React.ReactNode }) {
  return children;
}
