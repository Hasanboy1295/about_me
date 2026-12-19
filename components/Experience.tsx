"use client";
import { useLang } from "@/lib/lang-context";
import Reveal from "./Reveal";

export default function Experience() {
  const { t } = useLang();
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-64 w-80 rounded-full bg-accent/6 blur-[75px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-goldLabel">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
            04 — {t.labels.experience}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t.exp.title}
          </h2>
        </Reveal>
        <div className="relative mt-10 space-y-6 sm:pl-8">
          <div className="pointer-events-none absolute left-[3px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-accent/40 via-accent/15 to-transparent sm:block" />
          {t.exp.items.map((e, idx) => (
            <Reveal key={e.company} delay={idx * 100}>
              <div className="relative">
                <span className="absolute -left-8 top-7 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-br from-accent2 to-goldSoft shadow-glow ring-4 ring-canvas sm:block" />
                <div className="card gold-ring p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-fg">{e.role}</h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-goldText">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {e.url ? (
                          <a href={e.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                            {e.company}
                          </a>
                        ) : (
                          e.company
                        )}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {e.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-accent2 to-goldSoft px-3 py-1 text-xs font-semibold text-onGold">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-onGold" />
                          {t.exp.current}
                        </span>
                      )}
                      <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs text-goldText">
                        {e.period}
                      </span>
                    </div>
                  </div>
                  {e.summary && <p className="mt-4 text-sm leading-relaxed text-mist">{e.summary}</p>}
                  <ul className="mt-5 space-y-2.5">
                    {e.points.map((p, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed text-mist">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-accent2 to-goldSoft" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.stack.map((s) => (
                      <span key={s} className="rounded-full border border-accent/15 bg-ink/60 px-2.5 py-1 text-xs text-mist">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="card gold-ring mt-6 flex items-start gap-4 p-6 sm:ml-8 sm:p-8">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent2 to-goldSoft text-onGold">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a6 6 0 100-12 6 6 0 000 12zm-3.5-1.2L7 21l5-3 5 3-1.5-7.2" />
              </svg>
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">{t.exp.achievement.title}</h3>
              <p className="text-xs text-goldText">{t.exp.achievement.date}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{t.exp.achievement.desc}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}