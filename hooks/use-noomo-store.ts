"use client";

import { useSyncExternalStore } from "react";
import { noomoStore, type NoomoState } from "@/lib/noomo/store";

export function useNoomoStore(): NoomoState {
  return useSyncExternalStore(noomoStore.subscribe, noomoStore.getSnapshot, noomoStore.getSnapshot);
}
