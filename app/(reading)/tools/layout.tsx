import type { Metadata } from "next";
import { ToolsPwaRegister } from "@/components/tools/ToolsPwaRegister";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  manifest: "/tools/manifest.json",
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <ToolsPwaRegister />
      {children}
      <Toaster />
    </div>
  );
}
