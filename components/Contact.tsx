"use client";
import { useLang } from "@/lib/lang-context";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const links = [
    { label: "Email", value: c.email, href: `mailto:${c.email}` },
    { label: "Phone", value: c.phone, href: `tel:${c.phone.replace(/-/g, "")}` },
    { label: "GitHub", value: "github.com/Hasanboy1295", href: c.github },
    { label: "LinkedIn", value: "Khasanboy Abdujabborov", href: c.linkedin },
    { label: "Website", value: "devicehub.uz", href: `https://${c.website.replace(/^https?:\/\//, "")}` },
  ];
  return (
    <section id="contact" className="relative py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
          <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
          06 — {t.labels.contact}
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {c.title}
        </h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-mist">{c.sub}</p>

        <a
          href={`mailto:${c.email}`}
          className="gold-ring mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-accent2 via-accent to-goldSoft px-8 py-3.5 text-sm font-semibold text-ink shadow-glow transition-transform hover:scale-105"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          {c.email}
        </a>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="card gold-ring group flex items-center gap-4 p-5 transition-colors hover:border-accent/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 text-accent2 ring-1 ring-accent/20">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-mist">{l.label}</div>
                <div className="text-sm font-semibold text-white group-hover:text-accent2">{l.value}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}