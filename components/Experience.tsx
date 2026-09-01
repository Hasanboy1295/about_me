"use client";
import { useLang } from "@/lib/lang-context";

export default function Experience() {
  const { t } = useLang();
  return (
    <section id="experience" className="relative py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-64 w-80 rounded-full bg-accent/6 blur-[110px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
          <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
          03 — {t.labels.experience}
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {t.exp.title}
        </h2>
        <div className="mt-10 space-y-6">
          {t.exp.items.map((e, idx) => (
            <div key={e.company} className="card gold-ring p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{e.role}</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-accent2">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {e.company}
                  </p>
                </div>
                <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs text-accent2">
                  {e.period}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {e.points.map((p, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-mist">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-accent2 to-goldSoft" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}