"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Concept() {
  return (
    <motion.section
      id="concept"
      className="scroll-mt-24 px-5 py-24 md:px-8"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-[family-name:var(--font-serif)] text-3xl text-accent-green md:text-4xl">
          Concept
        </p>
        <h2 className="mt-2 text-lg font-semibold text-text-main md:text-xl">
          私たちのこだわり
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          <div className="order-2 md:order-1">
            <p className="leading-loose text-text-main">
              KOMOREBI COFFEEは、2020年に小さな路地裏にオープンした自家焙煎カフェです。
              <br />
              毎朝届く新鮮な豆を一杯ずつ丁寧にドリップ。
              <br />
              店内は木と緑を基調にした空間で、読書やお仕事にもぴったりです。
              <br />
              どなたにも居心地の良い&quot;もうひとつのリビング&quot;を目指しています。
            </p>
          </div>
          <div className="order-1 overflow-hidden rounded-xl shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:order-2">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&h=750&fit=crop"
                alt="ドリップでコーヒーを淹れる様子"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
