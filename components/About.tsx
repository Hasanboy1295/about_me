"use client";
import { useLang } from "@/lib/lang-context";

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          01 — {t.labels.about}
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {t.about.title}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {t.about.body.map((p, i) => (
            <p key={i} className="leading-relaxed text-mist">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
