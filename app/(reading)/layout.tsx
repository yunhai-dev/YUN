import type { ReactNode } from "react";
import { ReadingHeader } from "@/components/blog/ReadingHeader";
import { ReadingFooter } from "@/components/blog/ReadingFooter";
import "@/app/reading.css";

export default function ReadingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="reading-shell">
      <ReadingHeader />
      <div className="reading-main">{children}</div>
      <ReadingFooter />
    </div>
  );
}
