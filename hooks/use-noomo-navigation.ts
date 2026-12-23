"use client";

import { createContext, useContext } from "react";

export interface NoomoNavigationContextValue {
  navigateWithTransition: (targetPath: string) => void;
}

export const NoomoNavigationContext = createContext<NoomoNavigationContextValue>({
  navigateWithTransition: () => {},
});

export function useNoomoNavigation(): NoomoNavigationContextValue {
  return useContext(NoomoNavigationContext);
}
