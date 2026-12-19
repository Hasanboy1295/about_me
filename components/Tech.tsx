"use client";
import { useLang } from "@/lib/lang-context";
import { en } from "@/lib/content/en";
import Reveal from "./Reveal";

const GROUP_ICONS: Record<string, string> = {
  "Programming Languages": "M8 9l-4 3 4 3m8-6l4 3-4 3M13 5l-2 14",
  Frontend: "M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm0 3h18M7 6.5h.01",
  "Backend & API": "M4 7h16M4 12h10M4 17h16M18 10l2 2-2 2",
  Databases:
    "M4 7c0 1.657 3.582 3 8 3s8-1.343 8-3-3.582-3-8-3-8 1.343-8 3zm0 0v10c0 1.657 3.582 3 8 3s8-1.343 8-3V7m-16 5c0 1.657 3.582 3 8 3s8-1.343 8-3",
  "AI Engineering":
    "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M14.25 3.104v5.714c0 .597.237 1.169.659 1.591L19 14.5M5 14.5h14l1.4 4.2a1 1 0 01-.95 1.3H4.55a1 1 0 01-.95-1.3L5 14.5z",
  "DevOps & Cloud":
    "M3 15a4 4 0 004 4h10a4 4 0 001-7.874 5.5 5.5 0 00-10.665-1.925A4.5 4.5 0 003 15z",
  "Search & Data": "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
  "Mobile Development": "M12 18h.01M7 4h10a1 1 0 011 1v14a1 1 0 01-1 1H7a1 1 0 01-1-1V5a1 1 0 011-1z",
  "Authentication & Security":
    "M9 12.75L11.25 15 15 9.75M21 12c0 4.556-3.04 8.25-9 9.75-5.96-1.5-9-5.194-9-9.75V5.25a.75.75 0 01.634-.741A58.942 58.942 0 0112 2.94a58.94 58.94 0 018.366 1.57.75.75 0 01.634.74V12z",
  "Tools & Engineering":
    "M14.25 9.75L16.5 7.5m0 0l2.25-2.25M16.5 7.5l2.25 2.25M16.5 7.5L14.25 5.25M9 15l-4.5 4.5a1.5 1.5 0 01-2.121-2.121L7 12.75m2 2.25l5.25-5.25M9 15l1.5 1.5",
};
const DEFAULT_ICON = "M13 10V3L4 14h7v7l9-11h-7z";

export default function Tech() {
  const { t } = useLang();
  return (
    <section id="tech" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute left-0 top-1/3 h-64 w-72 -translate-y-1/2 rounded-full bg-accent/8 blur-[75px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-goldLabel">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
            02 — {t.labels.skills}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t.tech.title}
          </h2>
          <p className="mt-4 max-w-2xl text-mist">{t.tech.subtitle}</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.tech.groups.map((g, i) => (
            <Reveal key={g.name} delay={(i % 6) * 70}>
              <div className="card gold-ring flex h-full flex-col p-6 transition-colors hover:border-accent/30">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-3 font-display text-base font-semibold">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent2 to-goldSoft text-onGold shadow-sm">
                      <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={GROUP_ICONS[en.tech.groups[i]?.name] ?? DEFAULT_ICON} />
                      </svg>
                    </span>
                    {g.name}
                  </h3>
                  <span className="rounded-full border border-accent/20 px-2 py-0.5 text-[11px] font-medium text-goldLabel">
                    {g.items.length}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-accent/20 bg-ink/60 px-3 py-1.5 text-sm text-mist transition-colors hover:border-accent hover:text-goldText"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}