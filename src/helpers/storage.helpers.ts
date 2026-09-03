"use client";

const memoryLocalStorage = new Map<string, string>();
const memorySessionStorage = new Map<string, string>();

function getBrowserStorage(type: "localStorage" | "sessionStorage"): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storage = window[type];
    const probeKey = "__storage_probe__";
    storage.setItem(probeKey, probeKey);
    storage.removeItem(probeKey);
    return storage;
  } catch {
    return null;
  }
}

function createSafeStorage(
  type: "localStorage" | "sessionStorage",
  fallback: Map<string, string>
): Storage {
  return {
    get length() {
      return getBrowserStorage(type)?.length ?? fallback.size;
    },
    clear() {
      const storage = getBrowserStorage(type);
      if (storage) {
        storage.clear();
        return;
      }

      fallback.clear();
    },
    getItem(key) {
      return getBrowserStorage(type)?.getItem(key) ?? fallback.get(key) ?? null;
    },
    key(index) {
      return getBrowserStorage(type)?.key(index) ?? Array.from(fallback.keys())[index] ?? null;
    },
    removeItem(key) {
      const storage = getBrowserStorage(type);
      if (storage) {
        storage.removeItem(key);
        return;
      }

      fallback.delete(key);
    },
    setItem(key, value) {
      const storage = getBrowserStorage(type);
      if (storage) {
        storage.setItem(key, value);
        return;
      }

      fallback.set(key, value);
    },
  };
}

export const safeLocalStorage = createSafeStorage("localStorage", memoryLocalStorage);
export const safeSessionStorage = createSafeStorage("sessionStorage", memorySessionStorage);

export function getLocalStorage(key: string): string | null {
  return safeLocalStorage.getItem(key);
}

export function setLocalStorage(key: string, value: string): boolean {
  safeLocalStorage.setItem(key, value);
  return true;
}

export function removeLocalStorage(key: string): boolean {
  safeLocalStorage.removeItem(key);
  return true;
}

export function getSessionStorage(key: string): string | null {
  return safeSessionStorage.getItem(key);
}

export function setSessionStorage(key: string, value: string): boolean {
  safeSessionStorage.setItem(key, value);
  return true;
}

export function removeSessionStorage(key: string): boolean {
  safeSessionStorage.removeItem(key);
  return true;
}
