"use client";
import { useLang } from "@/lib/lang-context";

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="relative py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-accent/8 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
          <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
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