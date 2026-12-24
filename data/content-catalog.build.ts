import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { docFiles, docsNavigation, docsSlugs } from "./docs-structure.build";

export function writeContentCatalog() {
  const root = process.cwd();
  const directory = join(root, "content/blogs");
  const blogFiles = Object.fromEntries(
    readdirSync(directory)
      .filter((name) => name.endsWith(".md"))
      .map((name) => {
        const file = join(directory, name);
        return [
          name.slice(0, -3),
          { source: readFileSync(file, "utf8"), mtimeMs: statSync(file).mtimeMs },
        ];
      }),
  );

  const output = join(root, "data/content-catalog.json");
  const catalog = JSON.stringify({ blogFiles, docFiles, docsNavigation, docsSlugs });
  if (readFileIfPresent(output) !== catalog) writeFileSync(output, catalog);
}

function readFileIfPresent(file: string) {
  if (!statSync(file, { throwIfNoEntry: false })) return undefined;
  return readFileSync(file, "utf8");
}
