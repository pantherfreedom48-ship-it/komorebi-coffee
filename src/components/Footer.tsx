"use client";

import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-text-main px-5 py-16 text-white md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div>
          <p className="font-[family-name:var(--font-serif)] text-2xl tracking-wide">
            KOMOREBI COFFEE
          </p>
          <p className="mt-3 text-sm text-white/70">
            © 2026 KOMOREBI COFFEE. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 md:items-end">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white/10"
            >
              <Instagram size={18} aria-hidden />
              Instagram
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white/10"
            >
              X
            </a>
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white/10"
            >
              LINE
            </a>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-white/55">
            このサイトはポートフォリオ用のデモサイトです。店舗・メニュー・連絡先は架空の設定を含みます。
          </p>
        </div>
      </div>
    </footer>
  );
}
