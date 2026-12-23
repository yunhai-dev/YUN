import { storageHost } from "@/lib/site";

export const STORAGE_HOST = storageHost;

export function getMediaUrl(filename: string): string {
  return `${STORAGE_HOST}/${encodeURIComponent(filename)}`;
}
