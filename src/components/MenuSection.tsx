"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  categoryLabels,
  menuByCategory,
  type MenuCategory,
} from "@/lib/menuData";

const tabs: MenuCategory[] = ["drink", "food", "sweet"];

export function MenuSection() {
  const [cat, setCat] = useState<MenuCategory>("drink");
  const items = menuByCategory[cat];

  return (
    <motion.section
      id="menu"
      className="scroll-mt-24 bg-card-bg/50 px-5 py-24 md:px-8"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-[family-name:var(--font-serif)] text-3xl text-accent-green md:text-4xl">
          Menu
        </p>
        <h2 className="mt-2 text-lg font-semibold text-text-main md:text-xl">
          おすすめメニュー
        </h2>

        <div
          className="mt-10 flex flex-wrap gap-2 border-b border-text-sub/15 pb-4"
          role="tablist"
          aria-label="メニューカテゴリ"
        >
          {tabs.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={cat === key}
              onClick={() => setCat(key)}
              className={`relative rounded-full px-5 py-2 text-sm font-medium transition ${
                cat === key
                  ? "text-accent-terra"
                  : "text-text-sub hover:text-text-main"
              }`}
            >
              {categoryLabels[key]}
              {cat === key && (
                <span className="absolute -bottom-4 left-2 right-2 h-0.5 rounded-full bg-accent-terra md:left-4 md:right-4" />
              )}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="overflow-hidden rounded-xl bg-card-bg shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-300 ease-out hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-text-main">{item.name}</h3>
                  <span className="shrink-0 font-medium text-accent-terra">
                    ¥{item.price.toLocaleString("ja-JP")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-sub">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
