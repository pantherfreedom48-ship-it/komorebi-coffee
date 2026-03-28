"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-5">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&h=1080&fit=crop"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40" aria-hidden />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center text-white">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-[family-name:var(--font-serif)] text-4xl font-medium leading-tight tracking-wide sm:text-5xl md:text-6xl"
        >
          ひとくちの、やすらぎ
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 text-sm leading-relaxed text-white/95 sm:text-base md:text-lg"
        >
          こだわりの一杯と、手作りスイーツ。
          <br className="hidden sm:block" />
          木漏れ日の中で過ごす特別な時間。
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => go("menu")}
            className="rounded-[10px] bg-accent-terra px-8 py-3.5 text-sm font-medium text-white shadow-lg transition hover:brightness-105"
          >
            メニューを見る
          </button>
          <button
            type="button"
            onClick={() => go("access")}
            className="rounded-[10px] border border-white/80 bg-white/10 px-8 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            アクセスを見る
          </button>
        </motion.div>
      </div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
        }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-white/90"
        onClick={() => go("concept")}
        aria-label="次のセクションへ"
      >
        <ChevronDown size={36} strokeWidth={1.5} />
      </motion.button>
    </section>
  );
}
