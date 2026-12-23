import type { ReactNode } from "react";
import { NoomoExperienceShell } from "@/components/noomo/NoomoExperienceShell";

export default function StorytellingLayout({ children }: { children: ReactNode }) {
  return <NoomoExperienceShell>{children}</NoomoExperienceShell>;
}
