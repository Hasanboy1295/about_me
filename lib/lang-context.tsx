"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { ReactNode } from "react";
import type { Content, Lang } from "@/lib/content-types";
import { en } from "@/lib/content/en";
import { uz } from "@/lib/content/uz";
import { ru } from "@/lib/content/ru";
import { ko } from "@/lib/content/ko";

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Content;
}

const LangContext = createContext<LangContextValue | undefined>(undefined);

const ALL: Lang[] = ["en", "uz", "ru", "ko"];

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = window.localStorage.getItem("lang") as Lang | null;
      if (stored && ALL.includes(stored)) setLangState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("lang", l);
    } catch {}
  }, []);

  const t = lang === "uz" ? uz : lang === "ru" ? ru : lang === "ko" ? ko : en;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
