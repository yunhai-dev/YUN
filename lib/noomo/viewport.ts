export function getAppVhPx(): number {
  if (typeof window === "undefined") return 0;
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--app-vh").trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0
    ? parsed * 100
    : (window.visualViewport?.height ?? window.innerHeight);
}

export function vhToPx(vh: number): number {
  return getAppVhPx() * (vh / 100);
}

export function detectTouchOrTablet(): boolean {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  const maxTouchPoints = navigator.maxTouchPoints || 0;
  const isIpad = /iPad/.test(ua) || (platform === "MacIntel" && maxTouchPoints > 1);
  const isMobile =
    /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) ||
    window.innerWidth < 1024;
  return isMobile || isIpad;
}
