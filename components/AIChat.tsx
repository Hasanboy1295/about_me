"use client";
import { useState, useRef, useEffect } from "react";
import { useLang } from "@/lib/lang-context";
import Reveal from "./Reveal";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export default function AIChat() {
  const { t } = useLang();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text?: string) => {
    const q = (text ?? input).trim();
    if (!q || loading) return;
    const history: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(history);
    setInput("");
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setMessages([...history, { role: "assistant", content: data.reply }]);
    } catch (e: any) {
      setError(e?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="chat" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-96 -translate-x-1/2 rounded-full bg-accent/8 blur-[75px]" />
      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-goldLabel">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
            06 — {t.labels.ai}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t.chat.title}
          </h2>
        </Reveal>

        <div className="card gold-ring mt-8 flex h-[440px] flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.length === 0 && (
              <div className="text-sm text-mist">{t.chat.intro}</div>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${
                    m.role === "user"
                      ? "bg-gradient-to-br from-accent2 to-goldSoft text-onGold font-medium"
                      : "bg-ink/60 text-mist ring-1 ring-accent/10"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-ink/60 px-4 py-3 text-sm text-mist ring-1 ring-accent/10">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2 px-5 pb-3">
              {t.chat.suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-accent/20 px-3 py-1.5 text-xs text-mist transition-colors hover:border-accent hover:text-goldText"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-accent/10 p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chat.placeholder}
                className="flex-1 rounded-full border border-accent/20 bg-ink/60 px-4 py-2.5 text-sm text-fg outline-none placeholder:text-mist/60 focus:border-accent"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-full bg-gradient-to-br from-accent2 to-goldSoft px-5 py-2.5 text-sm font-semibold text-onGold shadow-glow transition-opacity disabled:opacity-40"
              >
                {t.chat.send}
              </button>
            </form>
            {error && <p className="mt-2 px-2 text-xs text-red-400">{error}</p>}
            <p className="mt-2 px-2 text-[11px] text-mist/60">{t.chat.hint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}