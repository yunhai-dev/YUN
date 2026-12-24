"use client";

import { useEffect } from "react";

export function ToolsPwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/tools" }).catch(() => {});
  }, []);

  return null;
}
