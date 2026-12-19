"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang-context";
import type { Lang } from "@/lib/content-types";

const LANG_OPTIONS: { code: Lang; short: string; full: string }[] = [
  { code: "en", short: "EN", full: "English" },
  { code: "uz", short: "UZ", full: "O'zbek" },
  { code: "ru", short: "RU", full: "Русский" },
  { code: "ko", short: "KO", full: "한국어" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("theme");
    } catch {}
    const isLight = stored === "light" || (stored !== "dark" && document.documentElement.classList.contains("light"));
    document.documentElement.classList.toggle("light", isLight);
    setTheme(isLight ? "light" : "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    try {
      window.localStorage.setItem("theme", next);
    } catch {}
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = t.nav
      .map((n) => document.querySelector(n.href))
      .filter((el): el is Element => !!el);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [t.nav]);

  const ThemeIcon = () =>
    theme === "light" ? (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 1020.354 15.354z" />
      </svg>
    ) : (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    );

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div
          className={`glass gold-ring flex items-center justify-between rounded-full px-4 py-3 transition-shadow duration-300 sm:px-5 ${
            scrolled ? "shadow-glow" : ""
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent2 via-accent to-goldSoft font-display text-sm font-bold text-onGold shadow-glow">
              KA
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-sm font-bold text-fg">Khasanboy</span>
              <span className="block text-[11px] text-mist">{t.navRole}</span>
            </span>
          </a>
          <div className="hidden items-center gap-6 lg:flex">
            {t.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`relative text-sm transition-colors ${
                  active === n.href ? "text-goldText" : "text-mist hover:text-goldText"
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full bg-gradient-to-r from-accent2 to-goldSoft transition-opacity ${
                    active === n.href ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="flex h-9 w-9 items-center justify-center rounded-full text-goldLabel ring-1 ring-accent/20 transition-colors hover:bg-accent/10"
            >
              <ThemeIcon />
            </button>
            <div className="hidden items-center gap-1 rounded-full bg-ink/80 p-1 ring-1 ring-accent/15 sm:flex">
              {LANG_OPTIONS.map((o) => (
                <button
                  key={o.code}
                  onClick={() => setLang(o.code)}
                  title={o.full}
                  aria-label={`Switch language to ${o.full}`}
                  aria-pressed={lang === o.code}
                  className={`rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    lang === o.code
                      ? "bg-gradient-to-br from-accent2 to-goldSoft text-onGold"
                      : "text-mist hover:text-goldText"
                  }`}
                >
                  {o.short}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-br from-accent2 via-accent to-goldSoft px-4 py-2 text-sm font-semibold text-onGold shadow-glow transition-transform hover:scale-105 lg:flex"
            >
              {t.hire}
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center rounded-full text-goldLabel ring-1 ring-accent/20 transition-colors hover:bg-accent/10 lg:hidden"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          className={`glass gold-ring mt-3 overflow-hidden rounded-2xl transition-all duration-300 lg:hidden ${
            open ? "max-h-96 opacity-100" : "max-h-0 border-0 opacity-0"
          }`}
        >
          <div className="flex flex-col p-2">
            {t.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  active === n.href ? "bg-accent/10 text-goldText" : "text-mist hover:bg-accent/5 hover:text-goldText"
                }`}
              >
                {n.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-1 rounded-full bg-ink/80 p-1 ring-1 ring-accent/15 sm:hidden">
              {LANG_OPTIONS.map((o) => (
                <button
                  key={o.code}
                  onClick={() => setLang(o.code)}
                  title={o.full}
                  aria-label={`Switch language to ${o.full}`}
                  aria-pressed={lang === o.code}
                  className={`flex-1 rounded-full px-2.5 py-2 text-xs font-semibold transition-colors ${
                    lang === o.code
                      ? "bg-gradient-to-br from-accent2 to-goldSoft text-onGold"
                      : "text-mist hover:text-goldText"
                  }`}
                >
                  {o.short}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
