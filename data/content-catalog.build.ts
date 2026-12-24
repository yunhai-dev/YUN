import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { docFiles, docsNavigation, docsSlugs } from "./docs-structure.build";

function readMarkdownDirectory(directory: string, suffix = ".md") {
  return Object.fromEntries(
    readdirSync(directory)
      .filter((name) => name.endsWith(suffix))
      .map((name) => {
        const file = join(directory, name);
        return [
          name.slice(0, -suffix.length),
          { source: readFileSync(file, "utf8"), mtimeMs: statSync(file).mtimeMs },
        ];
      }),
  );
}

export function writeContentCatalog() {
  const root = process.cwd();
  const blogFiles = readMarkdownDirectory(join(root, "content/blogs"));
  const digestFiles = readMarkdownDirectory(join(root, "content/digests"), "-tech-digest.md");

  const output = join(root, "data/content-catalog.json");
  const catalog = JSON.stringify({ blogFiles, digestFiles, docFiles, docsNavigation, docsSlugs });
  if (readFileIfPresent(output) !== catalog) writeFileSync(output, catalog);
}

function readFileIfPresent(file: string) {
  if (!statSync(file, { throwIfNoEntry: false })) return undefined;
  return readFileSync(file, "utf8");
}
