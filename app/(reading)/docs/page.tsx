import { permanentRedirect } from "next/navigation";
import { docsSlugs } from "@/data/docs-structure";

export default function DocsPage() {
  permanentRedirect(`/docs/${docsSlugs[0] ?? "article"}`);
}
