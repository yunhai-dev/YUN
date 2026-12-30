"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "folia-style-tuning-v1";
const EMPTY_OVERRIDES: Record<string, unknown> = Object.freeze({});

type OverrideMap = Record<string, Record<string, unknown>>;

let loaded = false;
let overrides: OverrideMap = {};
let snapshots = new Map<string, Record<string, unknown>>();
const listeners = new Set<() => void>();

const persist = () => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    // Storage may be unavailable; the in-memory values still apply.
  }
};

const ensureLoaded = () => {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return;
    for (const [modeId, values] of Object.entries(parsed)) {
      if (!values || typeof values !== "object") continue;
      const copy = { ...(values as Record<string, unknown>) };
      overrides[modeId] = copy;
      snapshots.set(modeId, { ...copy });
    }
  } catch {
    overrides = {};
    snapshots = new Map();
  }
};

const emit = () => {
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  ensureLoaded();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getStyleTuningOverrides = (modeId: string): Record<string, unknown> => {
  ensureLoaded();
  return snapshots.get(modeId) ?? EMPTY_OVERRIDES;
};

export const useStyleTuningOverrides = (modeId: string): Record<string, unknown> =>
  useSyncExternalStore(
    subscribe,
    () => getStyleTuningOverrides(modeId),
    () => EMPTY_OVERRIDES,
  );

export const setStyleTuning = (modeId: string, patch: Record<string, unknown>) => {
  ensureLoaded();
  const next = { ...overrides[modeId], ...patch };
  overrides = { ...overrides, [modeId]: next };
  snapshots.set(modeId, { ...next });
  persist();
  emit();
};

export const resetStyleTuning = (modeId: string) => {
  ensureLoaded();
  const next = { ...overrides };
  delete next[modeId];
  overrides = next;
  snapshots.delete(modeId);
  persist();
  emit();
};
