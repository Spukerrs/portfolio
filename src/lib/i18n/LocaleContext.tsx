"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

export type Locale = "es" | "en" | "pt";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
}

const STORAGE_KEY = "portfolio_locale";
const LOCALE_EVENT = "portfolio:locale-change";
const VALID_LOCALES: Locale[] = ["es", "en", "pt"];

const LocaleContext = createContext<LocaleContextValue>({
  locale: "es",
  setLocale: () => {},
});

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getSnapshot(): Locale | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    return saved && VALID_LOCALES.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function getServerSnapshot(): Locale | null {
  return null;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio") ?? false;
  const savedLocale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const locale: Locale = savedLocale ?? (isStudio ? "en" : "es");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
