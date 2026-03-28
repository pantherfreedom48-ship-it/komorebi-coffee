"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { GOOGLE_MAPS_SEARCH_URL } from "@/lib/constants";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "福岡県福岡市中央区天神1-2-3"
)}&output=embed`;

const hoursRows: { day: string; time: string; closed?: boolean }[] = [
  { day: "月", time: "10:00 - 20:00" },
  { day: "火", time: "10:00 - 20:00" },
  { day: "水", time: "定休日", closed: true },
  { day: "木", time: "10:00 - 20:00" },
  { day: "金", time: "10:00 - 20:00" },
  { day: "土", time: "9:00 - 19:00" },
  { day: "日・祝", time: "9:00 - 19:00" },
];

export function Access() {
  return (
    <motion.section
      id="access"
      className="scroll-mt-24 bg-card-bg/50 px-5 py-24 md:px-8"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-[family-name:var(--font-serif)] text-3xl text-accent-green md:text-4xl">
          Access
        </p>
        <h2 className="mt-2 text-lg font-semibold text-text-main md:text-xl">
          営業時間・アクセス
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <div
              className="rounded-xl bg-card-bg p-8 shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
              style={{ padding: 32 }}
            >
              <h3 className="mb-4 text-[1.2rem] font-bold text-text-main">
                営業時間
              </h3>
              <div className="overflow-hidden rounded-lg">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-text-sub">
                      <th className="pb-3 pr-4 font-medium">曜日</th>
                      <th className="pb-3 font-medium">時間</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hoursRows.map((row, i) => (
                      <tr
                        key={row.day}
                        className={
                          i % 2 === 1 ? "bg-[rgba(107,123,58,0.06)]" : ""
                        }
                      >
                        <td className="py-3 pr-4 text-text-main">{row.day}</td>
                        <td
                          className={`py-3 ${
                            row.closed
                              ? "font-bold text-accent-terra"
                              : "text-text-main"
                          }`}
                        >
                          {row.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[0.85rem] text-text-sub">
                ※ 祝日は日曜日の営業時間に準じます
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-green">住所</h3>
              <p className="mt-2 leading-relaxed">
                <a
                  href={GOOGLE_MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-dashed border-text-sub text-text-main transition-colors hover:border-accent-green hover:text-accent-green"
                >
                  〒810-0001 福岡県福岡市中央区天神1-2-3 天神ビル1F
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-green">
                お電話
              </h3>
              <p className="mt-2 text-text-main">092-XXX-XXXX</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-green">
                最寄駅・道順（想定）
              </h3>
              <p className="mt-2 leading-relaxed text-text-sub">
                天神駅から徒歩5分。〇〇通り沿いを△△方面に進むと、右手にございます。
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-xl shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
              <div className="h-[300px] overflow-hidden md:h-[400px]">
                <iframe
                  title="店舗周辺の地図（Googleマップ・埋め込み）"
                  src={MAP_EMBED}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <a
              href={GOOGLE_MAPS_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-accent-green bg-transparent px-6 py-2.5 text-accent-green transition-colors duration-300 ease-in-out hover:bg-[rgba(107,123,58,0.08)]"
            >
              <MapPin size={16} aria-hidden />
              <span>Google マップで開く</span>
            </a>
            <p className="text-xs text-text-sub">
              ※地図は「福岡県福岡市中央区天神」周辺を表示する埋め込みです（デモ用）。
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
