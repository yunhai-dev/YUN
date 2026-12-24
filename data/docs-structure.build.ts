import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { DocItem } from "@/types/docs";

const files: Record<string, { source: string; mtimeMs: number }> = {};
const docsDirectory = path.join(process.cwd(), "content/docs");

function findDocNavigation(directory = docsDirectory): DocItem[] {
  const docsTree: DocItem[] = [];
  fs.readdirSync(directory, { withFileTypes: true }).forEach((entry) => {
    const fullPath = path.join(directory, entry.name);
    const linkedStats = entry.isSymbolicLink() ? fs.statSync(fullPath) : undefined;
    if (entry.isDirectory() || linkedStats?.isDirectory()) {
      docsTree.push({
        title: entry.name,
        slug: entry.name,
        items: findDocNavigation(fullPath),
        mtimeMs: 0,
      });
      return;
    }
    if (!entry.name.endsWith(".md")) return;
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const stats = linkedStats ?? fs.statSync(fullPath);
    const { data } = matter(fileContents);
    const slug = path
      .relative(docsDirectory, fullPath)
      .replace(/\.md$/, "")
      .replace(/\\/g, "/")
      .replace(/\//g, "-yun-");
    files[slug] = { source: fileContents, mtimeMs: stats.mtimeMs };
    docsTree.push({
      slug,
      title: data.title || slug,
      mtimeMs: stats.mtimeMs,
    });
  });
  return docsTree.sort((a, b) => b.mtimeMs - a.mtimeMs);
}

function collectLeafSlugs(items: DocItem[], result: string[] = []): string[] {
  for (const item of items) {
    if (item.items && item.items.length > 0) {
      collectLeafSlugs(item.items, result);
    } else {
      result.push(item.slug);
    }
  }
  return result;
}

export const docsNavigation = findDocNavigation();
export const docsSlugs = collectLeafSlugs(docsNavigation);
export const docFiles = files;
