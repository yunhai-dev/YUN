import { redirect } from "next/navigation";
import { docsSlugs } from "@/data/docs-structure";

export default function DocsPage() {
  redirect(`/docs/${docsSlugs[0] ?? "article"}`);
}
