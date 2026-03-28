"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { RESERVE_URL } from "@/lib/constants";

const navItems = [
  { id: "concept", label: "Concept" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "access", label: "Access" },
  { id: "contact", label: "Contact" },
] as const;

const reserveBtnClass =
  "rounded-[9999px] bg-[#C67C5B] px-6 py-2 text-sm font-bold text-white transition-colors duration-300 ease-in-out hover:bg-[#B56A4A]";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const headerOffset = 100;
      const y = window.scrollY + headerOffset;
      let current = "";
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (y >= top && y < bottom) {
          current = id;
          break;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[rgba(245,240,235,0.95)] shadow-sm backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-[family-name:var(--font-serif)] text-xl font-semibold tracking-wide text-accent-green md:text-2xl"
        >
          KOMOREBI COFFEE
        </button>

        <div className="hidden min-w-0 items-center gap-6 lg:gap-8 md:flex">
          <nav
            className="flex min-w-0 flex-wrap items-center justify-end gap-x-5 gap-y-2 lg:gap-x-8"
            aria-label="メイン"
          >
            {navItems.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className={`relative shrink-0 text-sm font-medium tracking-wide text-text-main transition-colors hover:text-accent-green ${
                  activeId === id ? "text-accent-green" : ""
                }`}
              >
                {label}
                {activeId === id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-accent-terra" />
                )}
              </button>
            ))}
          </nav>
          <a
            href={RESERVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`shrink-0 whitespace-nowrap ${reserveBtnClass}`}
          >
            今すぐ予約
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={RESERVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`shrink-0 whitespace-nowrap px-4 py-2 text-xs font-bold ${reserveBtnClass}`}
          >
            今すぐ予約
          </a>
          <button
            type="button"
            className="shrink-0 rounded-full p-2 text-accent-green"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "メニューを閉じる" : "メニューを開く"}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-text-sub/10 bg-[rgba(245,240,235,0.98)] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="モバイル">
            {navItems.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className={`rounded-xl py-2 text-left text-base font-medium ${
                  activeId === id ? "text-accent-terra" : "text-text-main"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
