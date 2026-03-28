"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Contact() {
  const [toast, setToast] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setToast(true);
    window.setTimeout(() => setToast(false), 4000);
  };

  return (
    <motion.section
      id="contact"
      className="scroll-mt-24 px-5 py-24 md:px-8"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
    >
      <div className="mx-auto max-w-xl">
        <p className="font-[family-name:var(--font-serif)] text-3xl text-accent-green md:text-4xl">
          Contact
        </p>
        <h2 className="mt-2 text-lg font-semibold text-text-main md:text-xl">
          お気軽にお問い合わせください
        </h2>

        <form
          onSubmit={onSubmit}
          className="mt-12 space-y-6 rounded-xl border border-text-sub/10 bg-card-bg p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-8"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-text-main"
            >
              お名前
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              className="mt-2 w-full rounded-[10px] border border-text-sub/20 bg-white px-4 py-3 text-text-main outline-none transition focus:border-accent-green focus:ring-2 focus:ring-accent-green/20"
              placeholder="〇〇 △△"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-text-main"
            >
              メールアドレス
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className="mt-2 w-full rounded-[10px] border border-text-sub/20 bg-white px-4 py-3 text-text-main outline-none transition focus:border-accent-green focus:ring-2 focus:ring-accent-green/20"
              placeholder="hello@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-text-main"
            >
              お問い合わせ内容
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              className="mt-2 w-full resize-y rounded-[10px] border border-text-sub/20 bg-white px-4 py-3 text-text-main outline-none transition focus:border-accent-green focus:ring-2 focus:ring-accent-green/20"
              placeholder="ご質問やご予約のご相談など（デモのため送信されません）"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-[10px] bg-accent-terra py-3.5 text-sm font-medium text-white shadow-md transition hover:brightness-105"
          >
            送信する
          </button>
        </form>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-24 left-1/2 z-[90] w-[min(90vw,420px)] -translate-x-1/2 rounded-xl bg-text-main px-5 py-4 text-center text-sm text-white shadow-lg"
            role="status"
          >
            送信しました（デモ用のため実際には送信されません）
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
