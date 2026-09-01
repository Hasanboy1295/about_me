"use client";
import { useLang } from "@/lib/lang-context";

export default function Tech() {
  const { t } = useLang();
  return (
    <section id="tech" className="relative py-24">
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
          <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
          02 — {t.labels.skills}
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {t.tech.title}
        </h2>
        <p className="mt-4 max-w-2xl text-mist">{t.tech.subtitle}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {t.tech.groups.map((g) => (
            <div key={g.name} className="card gold-ring p-6 transition-colors hover:border-accent/30">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-accent2 to-goldSoft" />
                {g.name}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-accent/20 bg-ink/60 px-3 py-1.5 text-sm text-mist transition-colors hover:border-accent hover:text-accent2"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}