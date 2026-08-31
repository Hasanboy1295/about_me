"use client";
import { useState, useRef, useEffect } from "react";
import { useLang } from "@/lib/lang-context";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS_EN = [
  "What technologies do you work with?",
  "What projects have you built?",
  "How much experience do you have?",
];

export default function AIChat() {
  const { t, lang } = useLang();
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
    <section id="chat" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          05 — AI
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {t.chat.title}
        </h2>

        <div className="card mt-8 flex h-[440px] flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.length === 0 && (
              <div className="text-sm text-mist">
                {lang === "en"
                  ? "Ask me anything about Khasanboy — his skills, experience, or projects. I'll answer using his profile."
                  : t.chat.hint}
              </div>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${
                    m.role === "user"
                      ? "bg-accent text-ink"
                      : "bg-ink/50 text-mist"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-ink/50 px-4 py-3 text-sm text-mist">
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
              {SUGGESTIONS_EN.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-mist/20 px-3 py-1.5 text-xs text-mist transition-colors hover:border-accent hover:text-accent2"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-mist/10 p-3">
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
                className="flex-1 rounded-full border border-mist/20 bg-ink/40 px-4 py-2.5 text-sm text-white outline-none placeholder:text-mist/60 focus:border-accent"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity disabled:opacity-40"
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
