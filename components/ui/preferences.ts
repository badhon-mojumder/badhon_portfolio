"use client";

import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
  window.addEventListener("preferences", update);
  return () => window.removeEventListener("preferences", update);
}

const initial = () => false;
export const useBangla = () => useSyncExternalStore(subscribe, () => document.documentElement.lang === "bn", initial);
export const useDark = () => useSyncExternalStore(subscribe, () => document.documentElement.classList.contains("dark"), initial);

export function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Storage may be blocked. */ }
  window.dispatchEvent(new Event("preferences"));
}
