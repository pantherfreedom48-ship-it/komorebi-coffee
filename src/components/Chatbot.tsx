"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, X, Loader2 } from "lucide-react";
import { getFallbackReply } from "@/lib/chatFallback";

type Role = "user" | "assistant";

type ChatMessage = {
  role: Role;
  content: string;
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [greeted, setGreeted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && !greeted) {
      setMessages([
        {
          role: "assistant",
          content:
            "こんにちは！KOMOREBI COFFEEへようこそ。何でもお気軽にお聞きください。",
        },
      ]);
      setGreeted(true);
    }
  }, [open, greeted]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: ChatMessage = { role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);

    const historyForApi: { role: Role; content: string }[] = [];
    for (const msg of [...messages, userMsg]) {
      historyForApi.push({ role: msg.role, content: msg.content });
    }
    while (historyForApi.length > 0 && historyForApi[0].role === "assistant") {
      historyForApi.shift();
    }

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historyForApi }),
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
      };

      if (res.ok && data.reply) {
        setMessages((m) => [...m, { role: "assistant", content: data.reply! }]);
      } else {
        const fallback = getFallbackReply(text);
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content:
              data.error === "NO_API_KEY"
                ? `${fallback}\n\n（デモ用のキーワード応答です。Claude を使う場合は .env.local に ANTHROPIC_API_KEY を設定してください。）`
                : fallback,
          },
        ]);
      }
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: getFallbackReply(text) },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-white shadow-lg transition hover:brightness-110"
        aria-label={
          open ? "チャットを閉じる" : "チャットを開く"
        }
      >
        {open ? <X size={24} /> : <MessageCircle size={26} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-[80] flex w-[min(100vw-2rem,350px)] flex-col overflow-hidden rounded-2xl bg-card-bg shadow-[0_8px_40px_rgba(0,0,0,0.15)]"
            style={{ height: 500 }}
            role="dialog"
            aria-label="チャットウィンドウ"
          >
            <div className="flex items-center justify-between bg-accent-green px-4 py-3 text-white">
              <p className="text-sm font-semibold">
                KOMOREBI COFFEE アシスタント
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 hover:bg-white/15"
                aria-label="閉じる"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
              {messages.map((msg, i) => (
                <div
                  key={`${i}-${msg.content.slice(0, 12)}`}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-accent-terra text-white"
                        : "rounded-bl-sm bg-background text-text-main ring-1 ring-text-sub/10"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-background px-3 py-2 text-text-sub ring-1 ring-text-sub/10">
                    <Loader2 className="animate-spin" size={18} />
                    <span className="text-sm">考え中…</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-text-sub/10 bg-card-bg p-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send();
                    }
                  }}
                  placeholder="メッセージを入力…"
                  className="min-w-0 flex-1 rounded-full border border-text-sub/20 bg-white px-4 py-2.5 text-sm text-text-main outline-none focus:border-accent-green"
                  aria-label="チャット入力"
                />
                <button
                  type="button"
                  onClick={() => void send()}
                  disabled={loading || !input.trim()}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-green text-white transition enabled:hover:brightness-110 disabled:opacity-40"
                  aria-label="送信"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
