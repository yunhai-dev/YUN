"use client";

import { useSyncExternalStore } from "react";
import type { ModSettingField, ModSettingValue } from "./types";

const STORAGE_KEY = "folia-mod-settings-v1";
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

export const getModSettingOverrides = (modeId: string): Record<string, unknown> => {
  ensureLoaded();
  return snapshots.get(modeId) ?? EMPTY_OVERRIDES;
};

export const useModSettingOverrides = (modeId: string): Record<string, unknown> =>
  useSyncExternalStore(
    subscribe,
    () => getModSettingOverrides(modeId),
    () => EMPTY_OVERRIDES,
  );

export const setModSetting = (modeId: string, key: string, value: ModSettingValue) => {
  ensureLoaded();
  const next = { ...overrides[modeId], [key]: value };
  overrides = { ...overrides, [modeId]: next };
  snapshots.set(modeId, { ...next });
  persist();
  emit();
};

export const resetModSettings = (modeId: string) => {
  ensureLoaded();
  const next = { ...overrides };
  delete next[modeId];
  overrides = next;
  snapshots.delete(modeId);
  persist();
  emit();
};

const clampNumber = (value: number, field: ModSettingField) => {
  let next = value;
  if (typeof field.min === "number") next = Math.max(field.min, next);
  if (typeof field.max === "number") next = Math.min(field.max, next);
  return next;
};

const coerceValue = (field: ModSettingField, value: unknown): ModSettingValue => {
  if (field.type === "number") {
    return typeof value === "number" && Number.isFinite(value)
      ? clampNumber(value, field)
      : field.defaultValue;
  }
  if (field.type === "boolean") {
    return typeof value === "boolean" ? value : field.defaultValue;
  }
  if (field.type === "select") {
    return typeof value === "string" && field.options?.some((option) => option.value === value)
      ? value
      : field.defaultValue;
  }
  if (field.type === "color") {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)
      ? value.toLowerCase()
      : field.defaultValue;
  }
  return typeof value === "string" ? value : field.defaultValue;
};

export const resolveModSettingValues = (
  fields: readonly ModSettingField[],
  currentOverrides: Readonly<Record<string, unknown>>,
): Record<string, ModSettingValue> => {
  const values: Record<string, ModSettingValue> = {};
  for (const field of fields) {
    const hasOverride = Object.prototype.hasOwnProperty.call(currentOverrides, field.key);
    values[field.key] = hasOverride
      ? coerceValue(field, currentOverrides[field.key])
      : field.defaultValue;
  }
  return values;
};

const DEFAULT_VALUE_TYPES = new Set(["number", "text", "boolean", "select", "color"]);

const labelText = (label: unknown, fallback: string): string => {
  if (typeof label === "string" && label.trim()) return label.trim();
  if (label && typeof label === "object") {
    const record = label as Record<string, unknown>;
    const preferred =
      record["zh-CN"] ??
      record.en ??
      Object.values(record).find((value) => typeof value === "string");
    if (typeof preferred === "string" && preferred.trim()) return preferred.trim();
  }
  return fallback;
};

/** Normalizes a raw mod settings schema (e.g. a settings section) into the local field shape. */
export const normalizeSettingFields = (raw: unknown): ModSettingField[] => {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const fields: ModSettingField[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const source = item as Record<string, unknown>;
    if (
      typeof source.key !== "string" ||
      !DEFAULT_VALUE_TYPES.has(String(source.type)) ||
      seen.has(source.key)
    )
      continue;
    seen.add(source.key);
    const type = source.type as ModSettingField["type"];
    const field: ModSettingField = {
      key: source.key,
      type,
      label: labelText(source.label, source.key),
      defaultValue: "",
    };
    if (source.description) field.description = labelText(source.description, "");
    if (source.group) field.group = labelText(source.group, "");
    if (typeof source.placeholder === "string") field.placeholder = source.placeholder;
    if (type === "select") {
      const options = (Array.isArray(source.options) ? source.options : [])
        .filter(
          (option) =>
            option &&
            typeof option === "object" &&
            typeof (option as { value?: unknown }).value === "string",
        )
        .map((option) => {
          const value = (option as { value: string }).value;
          return { value, label: labelText((option as { label?: unknown }).label, value) };
        });
      if (options.length === 0) continue;
      field.options = options;
      field.defaultValue = options.some((option) => option.value === source.defaultValue)
        ? String(source.defaultValue)
        : options[0].value;
    } else if (type === "number") {
      if (typeof source.min === "number" && Number.isFinite(source.min)) field.min = source.min;
      if (typeof source.max === "number" && Number.isFinite(source.max)) field.max = source.max;
      if (typeof source.step === "number" && Number.isFinite(source.step)) field.step = source.step;
      field.defaultValue =
        typeof source.defaultValue === "number" && Number.isFinite(source.defaultValue)
          ? source.defaultValue
          : (field.min ?? 0);
    } else if (type === "boolean") {
      field.defaultValue = source.defaultValue === true;
    } else if (type === "color") {
      field.defaultValue =
        typeof source.defaultValue === "string" && /^#[0-9a-f]{6}$/i.test(source.defaultValue)
          ? source.defaultValue.toLowerCase()
          : "#ffffff";
    } else {
      field.defaultValue = typeof source.defaultValue === "string" ? source.defaultValue : "";
    }
    fields.push(field);
  }
  return fields;
};
