"use client";
import { useLang } from "@/lib/lang-context";
import type { ServiceIcon } from "@/lib/content-types";
import Reveal from "./Reveal";

const ICONS: Record<ServiceIcon, { path: string }> = {
  code: { path: "M8 9l-4 3 4 3m8-6l4 3-4 3M13 5l-2 14" },
  api: { path: "M4 7h16M4 12h10M4 17h16M18 10l2 2-2 2" },
  ai: { path: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M14.25 3.104v5.714c0 .597.237 1.169.659 1.591L19 14.5M5 14.5h14l1.4 4.2a1 1 0 01-.95 1.3H4.55a1 1 0 01-.95-1.3L5 14.5z" },
  cloud: { path: "M3 15a4 4 0 004 4h10a4 4 0 001-7.874 5.5 5.5 0 00-10.665-1.925A4.5 4.5 0 003 15z" },
  database: { path: "M4 7c0 1.657 3.582 3 8 3s8-1.343 8-3-3.582-3-8-3-8 1.343-8 3zm0 0v10c0 1.657 3.582 3 8 3s8-1.343 8-3V7m-16 5c0 1.657 3.582 3 8 3s8-1.343 8-3" },
  mobile: { path: "M12 18h.01M7 4h10a1 1 0 011 1v14a1 1 0 01-1 1H7a1 1 0 01-1-1V5a1 1 0 011-1z" },
};

export default function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute right-0 top-10 h-64 w-72 rounded-full bg-accent2/10 blur-[75px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-goldLabel">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
            03 — {t.labels.services}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t.services.title}
          </h2>
          <p className="mt-4 max-w-2xl text-mist">{t.services.subtitle}</p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((s, i) => {
            const icon = ICONS[s.icon];
            return (
              <Reveal key={s.name} delay={(i % 3) * 90}>
                <div className="card gold-ring h-full p-6 transition-colors hover:border-accent/30">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent2 to-goldSoft text-onGold shadow-sm">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={icon.path} />
                    </svg>
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-fg">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{s.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-mist">
                        <svg className="h-4 w-4 shrink-0 text-goldLabel" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
