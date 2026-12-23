import type { Metadata } from "next";
import { getLocalToolMetadata } from "@/lib/tool-metadata";

export const metadata: Metadata = getLocalToolMetadata("expense-tracker");

export default function ExpenseTrackerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
