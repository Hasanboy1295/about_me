"use client";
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
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-6xl px-6 py-4">
        <div className="glass gold-ring flex items-center justify-between rounded-full px-5 py-3">
          <a href="#top" className="font-display text-lg font-bold tracking-tight text-white">
            KA<span className="gradient-text">.</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {t.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-mist transition-colors hover:text-accent2"
              >
                {n.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-full bg-ink/80 p-1 ring-1 ring-accent/15">
            {LANG_OPTIONS.map((o) => (
              <button
                key={o.code}
                onClick={() => setLang(o.code)}
                title={o.full}
                className={`rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  lang === o.code
                    ? "bg-gradient-to-br from-accent2 to-goldSoft text-ink"
                    : "text-mist hover:text-accent2"
                }`}
              >
                {o.short}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}