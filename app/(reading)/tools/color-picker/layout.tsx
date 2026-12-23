import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("color-picker");

export default function ColorPickerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
