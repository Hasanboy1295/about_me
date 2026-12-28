"use client";
import Image from "next/image";
import { useLang } from "@/lib/lang-context";
import Reveal from "./Reveal";

export default function Projects() {
  const { t } = useLang();
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-goldLabel">
                <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
                05 — {t.labels.work}
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                {t.projects.title}
              </h2>
              <p className="mt-3 text-mist">{t.projects.feat}</p>
            </div>
            <a
              href="https://github.com/Hasanboy1295"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-accent/30 px-5 py-2.5 text-sm font-semibold text-goldText transition-colors hover:border-accent hover:bg-accent/10"
            >
              {t.projects.view} →
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-6">
          {t.projects.items.map((p, i) => {
            const count = p.images?.length ?? 0;
            const Card = p.url ? "a" : "div";
            const link = p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {};
            return (
            <Reveal key={p.name} delay={(i % 3) * 90} className={count > 1 ? "md:col-span-6" : count ? "md:col-span-3" : "md:col-span-2"}>
              <Card
                {...link}
                className="group card gold-ring relative flex h-full flex-col overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-2xl transition-opacity opacity-60 group-hover:opacity-100" />
                {p.images && (
                  <div className={`relative mb-5 grid gap-4 ${count > 1 ? "sm:grid-cols-2" : ""}`}>
                    {p.images.map((src, n) => (
                      <Image
                        key={src}
                        src={src}
                        alt={count > 1 ? `${p.name} ${n + 1}` : p.name}
                        width={1600}
                        height={count > 1 ? 908 : 840}
                        sizes="(min-width: 768px) 540px, 100vw"
                        className={`w-full rounded-xl border border-accent/15 object-cover object-top ${count > 1 ? "aspect-[16/9]" : "aspect-[1200/630]"}`}
                      />
                    ))}
                  </div>
                )}
                <span className="inline-flex w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-goldText">
                  {p.category}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-fg group-hover:text-goldText">
                  {p.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
                  {p.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-accent/15 bg-ink/60 px-2.5 py-1 text-xs text-mist"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {p.url && (
                <span className="mt-5 flex items-center gap-1 text-sm font-semibold text-goldLabel">
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <span className="opacity-0 transition-opacity group-hover:opacity-100">↗</span>
                </span>
                )}
              </Card>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}