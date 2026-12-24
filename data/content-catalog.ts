import catalog from "./content-catalog.json";

type MarkdownFile = { source: string; mtimeMs: number };

export const blogFiles: Record<string, MarkdownFile> = catalog.blogFiles;
export const docFiles: Record<string, MarkdownFile> = catalog.docFiles;
