"use client";
import { useState } from "react";
import { useLang } from "@/lib/lang-context";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "sent" | "failed";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const f = c.form;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const links = [
    { label: "Email", value: c.email, href: `mailto:${c.email}` },
    { label: "Phone", value: c.phone, href: `tel:${c.phone.replace(/-/g, "")}` },
    { label: "GitHub", value: "github.com/Hasanboy1295", href: c.github },
    { label: "LinkedIn", value: "Khasanboy Abdujabborov", href: c.linkedin },
    { label: "Website", value: "devicehub.uz", href: `https://${c.website.replace(/^https?:\/\//, "")}` },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${c.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio: ${subject.trim() || "Project Inquiry"}`,
          _template: "table",
        }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== "true") throw new Error("send failed");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-[70px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-goldLabel">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
            07 — {t.labels.contact}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-mist">{c.sub}</p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2" delay={60}>
            <div className="flex h-full flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="card gold-ring group flex items-center gap-4 p-5 transition-colors hover:border-accent/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 text-goldText ring-1 ring-accent/20">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-mist">{l.label}</div>
                    <div className="text-sm font-semibold text-fg group-hover:text-goldText">{l.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={120}>
            <form onSubmit={handleSubmit} className="card gold-ring space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mist">{f.name}</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={f.namePlaceholder}
                    className="w-full rounded-xl border border-accent/20 bg-ink/60 px-4 py-2.5 text-sm text-fg outline-none placeholder:text-mist/60 focus:border-accent"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mist">{f.email}</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={f.emailPlaceholder}
                    className="w-full rounded-xl border border-accent/20 bg-ink/60 px-4 py-2.5 text-sm text-fg outline-none placeholder:text-mist/60 focus:border-accent"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mist">{f.subject}</label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={f.subjectPlaceholder}
                  className="w-full rounded-xl border border-accent/20 bg-ink/60 px-4 py-2.5 text-sm text-fg outline-none placeholder:text-mist/60 focus:border-accent"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mist">{f.message}</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={f.messagePlaceholder}
                  className="w-full resize-none rounded-xl border border-accent/20 bg-ink/60 px-4 py-2.5 text-sm text-fg outline-none placeholder:text-mist/60 focus:border-accent"
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="gold-ring flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-accent2 via-accent to-goldSoft px-7 py-3.5 text-sm font-semibold text-onGold shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {status === "sending" ? f.sending : f.send}
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <p role="status" className={`text-center text-sm ${status === "failed" ? "text-red-400" : "text-goldText"}`}>
                {status === "sent" && f.sent}
                {status === "failed" && `${f.failed} ${c.email}`}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
