export interface DocItem {
  title: string;
  slug: string;
  items?: DocItem[];
  mtimeMs: number;
}
