"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { galleryImages } from "@/lib/galleryImages";

const cellClass = (index: number) => {
  const base =
    "group relative overflow-hidden rounded-xl bg-text-sub/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]";
  if (index === 0) {
    return `${base} col-span-2 aspect-[16/10] md:col-span-2 md:row-span-2 md:min-h-[320px] md:aspect-auto`;
  }
  return `${base} aspect-square`;
};

const mdPlacement = (index: number) => {
  if (index === 0) return "";
  const map: Record<number, string> = {
    1: "md:col-start-3 md:row-start-1",
    2: "md:col-start-3 md:row-start-2",
    3: "md:col-start-1 md:row-start-3",
    4: "md:col-start-2 md:row-start-3",
    5: "md:col-start-3 md:row-start-3",
  };
  return map[index] ?? "";
};

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);
  const active = galleryImages.find((g) => g.id === open);

  return (
    <>
      <motion.section
        id="gallery"
        className="scroll-mt-24 px-5 py-24 md:px-8"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65 }}
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-[family-name:var(--font-serif)] text-3xl text-accent-green md:text-4xl">
            Gallery
          </p>
          <h2 className="mt-2 text-lg font-semibold text-text-main md:text-xl">
            店内の雰囲気
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-3 md:gap-4">
            {galleryImages.map((img, index) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setOpen(img.id)}
                className={`${cellClass(index)} ${mdPlacement(index)}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes={
                    index === 0
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 50vw, 25vw"
                  }
                />
                <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
                <span className="sr-only">拡大して見る</span>
              </button>
            ))}
          </div>
        </div>
      </motion.section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="ギャラリー拡大表示"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative max-h-[90vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="absolute -right-2 -top-12 rounded-full bg-white/90 p-2 text-text-main shadow md:-right-12"
                onClick={() => setOpen(null)}
                aria-label="閉じる"
              >
                <X size={22} />
              </button>
              <div className="relative aspect-square w-full max-w-[min(90vw,720px)] overflow-hidden rounded-xl bg-black/20">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>
              <p className="mt-3 text-center text-sm text-white">{active.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
