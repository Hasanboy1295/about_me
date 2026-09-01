"use client";
import { useLang } from "@/lib/lang-context";

export default function Tech() {
  const { t } = useLang();
  return (
    <section id="tech" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          02 — {t.labels.skills}
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {t.tech.title}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {t.tech.groups.map((g) => (
            <div key={g.name} className="card p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {g.name}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-mist/20 bg-ink/40 px-3 py-1.5 text-sm text-mist transition-colors hover:border-accent hover:text-accent2"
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
