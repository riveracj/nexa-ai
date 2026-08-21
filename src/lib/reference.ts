"use client";

import { useSyncExternalStore } from "react";

const KEY = "nexa-reference";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

export function setReference(value: string) {
  try {
    if (value) sessionStorage.setItem(KEY, value);
    else sessionStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((notify) => notify());
}

export function useReference(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
