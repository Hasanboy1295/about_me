"use client";
import { useLang } from "@/lib/lang-context";
import Image from "next/image";

const HAS_PHOTO = true;

const QUICK_SKILLS = ["TypeScript", "React", "Next.js", "Node.js", "Python", "AWS"];

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  return (
    <section id="top" className="grid-bg relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent2/20 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-goldSoft/15 blur-[90px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[80px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-goldText shadow-glow">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gradient-to-br from-accent2 to-goldSoft" />
            {h.badge}
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            {h.name}
          </h1>

          <p className="mt-4 font-display text-xl font-medium gradient-text sm:text-2xl">
            {h.role}
          </p>

          <p className="mt-5 max-w-xl leading-relaxed text-mist">{h.sub}</p>

          <p className="mt-4 flex items-center gap-2 text-sm text-mist">
            <svg className="h-4 w-4 text-goldLabel" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {h.location}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {QUICK_SKILLS.map((s) => (
              <span
                key={s}
                className="rounded-full bg-gradient-to-br from-accent2 to-goldSoft px-3.5 py-1.5 text-xs font-semibold text-onGold shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="gold-ring rounded-full bg-gradient-to-br from-accent2 via-accent to-goldSoft px-7 py-3 text-sm font-semibold text-onGold shadow-glow transition-transform hover:scale-105">
              {h.cta1}
            </a>
            <a href="#contact" className="rounded-full border border-accent/30 px-7 py-3 text-sm font-semibold text-goldText transition-colors hover:border-accent hover:bg-accent/10">
              {h.cta2}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            {h.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-mist">{s.label}</div>
              </div>
            ))}
          </div>

          <a
            href="#chat"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-goldText transition-colors hover:text-goldLabel"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {h.chatTag}
          </a>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="gold-ring animate-float relative mx-auto flex h-72 w-72 items-center justify-center overflow-hidden rounded-full border border-accent/25 bg-surface p-1.5 sm:h-80 sm:w-80">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                {HAS_PHOTO ? (
                  <Image
                    src="/photo.png"
                    alt="Khasanboy Albert"
                    fill
                    priority
                    sizes="(max-width: 640px) 288px, 320px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface to-ink p-8 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-accent/15 font-display text-3xl font-bold text-goldText">
                      KA
                    </div>
                    <p className="text-sm text-mist">Rasm tez orada qo'shiladi</p>
                  </div>
                )}
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-accent/20" />
            </div>
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-accent/15 blur-3xl" />

            <div className="card gold-ring absolute -left-8 bottom-16 hidden rounded-2xl px-5 py-3.5 text-center shadow-glow sm:block">
              <div className="font-display text-2xl font-bold gradient-text">{h.stats[1]?.value}</div>
              <div className="text-[11px] text-mist">{h.stats[1]?.label}</div>
            </div>
            <div className="card gold-ring absolute -right-6 top-1/2 hidden -translate-y-1/2 rounded-xl px-3.5 py-2.5 text-center shadow-glow sm:block">
              <div className="font-display text-lg font-bold gradient-text">{h.stats[0]?.value}</div>
              <div className="text-[10px] text-mist">{h.stats[0]?.label}</div>
            </div>

            <div className="card absolute -top-24 right-0 hidden w-52 rounded-xl p-3.5 text-left font-mono text-[11px] leading-relaxed shadow-glow lg:block">
              <div className="mb-2 flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <div className="text-goldLabel">const engineer = {"{"}</div>
              <div className="pl-3 text-mist">
                name: <span className="text-goldText">"Khasanboy"</span>,
              </div>
              <div className="pl-3 text-mist">
                stack: <span className="text-goldText">["AI", "Full-Stack"]</span>,
              </div>
              <div className="pl-3 text-mist">
                passion: <span className="text-goldText">∞</span>
              </div>
              <div className="text-goldLabel">{"}"}</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {h.langs.map((l) => (
              <div key={l.code} className="card gold-ring rounded-2xl px-4 py-2 text-center">
                <div className="text-sm font-bold text-goldText">{l.code}</div>
                <div className="text-[11px] text-mist">{l.level}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
