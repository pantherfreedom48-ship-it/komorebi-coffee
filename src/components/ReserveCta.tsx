"use client";

import { motion } from "framer-motion";
import { RESERVE_URL } from "@/lib/constants";

export function ReserveCta() {
  return (
    <motion.section
      aria-labelledby="reserve-cta-heading"
      className="bg-accent-green px-5 py-16 text-center md:px-8"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="reserve-cta-heading"
          className="font-[family-name:var(--font-serif)] text-[2rem] font-medium leading-snug text-white"
        >
          ご来店をお待ちしています
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/95">
          オンラインでかんたんにご予約いただけます
        </p>
        <a
          href={RESERVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-[9999px] bg-white px-12 py-3.5 text-[1.1rem] font-bold text-accent-green shadow-md transition-colors duration-300 ease-in-out hover:bg-background"
        >
          今すぐ予約する
        </a>
      </div>
    </motion.section>
  );
}
