"use client";

import { useSyncExternalStore } from "react";
import type { ModManifest, ModManifestEntry } from "./types";
import type { VisualizerMode } from "../../visualizers/types";

const MANIFEST_URL = "/folia-mods/manifest.json";

export interface ModCatalogState {
  status: "idle" | "loading" | "ready" | "error";
  entries: ModManifestEntry[];
}

const IDLE_STATE: ModCatalogState = { status: "idle", entries: [] };
let state: ModCatalogState = IDLE_STATE;
let loadPromise: Promise<void> | null = null;
const listeners = new Set<() => void>();

const setState = (next: ModCatalogState) => {
  state = next;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Loads the generated mod catalog once; failures leave built-in modes untouched. */
export const loadModCatalog = (): Promise<void> => {
  if (state.status === "ready") return Promise.resolve();
  if (loadPromise) return loadPromise;
  setState({ status: "loading", entries: [] });
  loadPromise = fetch(MANIFEST_URL)
    .then((response) => {
      if (!response.ok) throw new Error(`mod catalog ${response.status}`);
      return response.json() as Promise<ModManifest>;
    })
    .then((manifest) => {
      const entries = Array.isArray(manifest.mods) ? manifest.mods : [];
      setState({ status: "ready", entries });
    })
    .catch((error) => {
      console.warn("[FoliaMod] catalog failed to load", error);
      setState({ status: "error", entries: [] });
      loadPromise = null;
    });
  return loadPromise;
};

export const getModCatalogSnapshot = (): ModCatalogState => state;
export const getServerModCatalogSnapshot = (): ModCatalogState => IDLE_STATE;

export const useModCatalog = (): ModCatalogState =>
  useSyncExternalStore(subscribe, getModCatalogSnapshot, getServerModCatalogSnapshot);

export const getModEntry = (
  entries: readonly ModManifestEntry[],
  mode: VisualizerMode | string,
): ModManifestEntry | null => entries.find((entry) => entry.modeId === mode) ?? null;

export const getModClientUrl = (entry: ModManifestEntry): string =>
  `/folia-mods/${encodeURIComponent(entry.modId)}/${entry.client
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")}`;
