"use client";
import { useLang } from "@/lib/lang-context";
import Reveal from "./Reveal";

const STAT_ICONS = [
  { path: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" },
  { path: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { path: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0-9.5A8.959 8.959 0 013 12c0-.778.099-1.533.284-2.253m0 9.5A17.925 17.925 0 0112 15.75c2.608 0 5.078.401 7.43 1.139" },
];

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-accent/8 blur-[70px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-goldLabel">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
            01 — {t.labels.about}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t.about.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-goldText">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {t.about.badge1}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-goldText">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                {t.about.badge2}
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {t.about.body.map((p, i) => (
                <Reveal key={i} delay={i * 90}>
                  <p className="leading-relaxed text-mist">{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {t.hero.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 100}>
                  <div className="card gold-ring flex flex-col items-center gap-2 p-5 text-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent2 to-goldSoft text-onGold shadow-sm">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={STAT_ICONS[i % STAT_ICONS.length].path} />
                      </svg>
                    </span>
                    <div className="font-display text-2xl font-bold gradient-text">{s.value}</div>
                    <div className="text-xs text-mist">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="lg:col-span-2" delay={120}>
            <div className="card gold-ring h-full p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-fg">{t.about.skillsTitle}</h3>
              <div className="mt-6 space-y-5">
                {t.about.skills.map((s) => (
                  <div key={s.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium text-fg">{s.name}</span>
                      <span className="text-goldText">{s.percent}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-ink/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent2 via-accent to-goldSoft"
                        style={{ width: `${s.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
