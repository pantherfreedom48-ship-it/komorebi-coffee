"use client";

import { motion } from "framer-motion";

const MAP_EMBED =
  "https://www.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%8D%83%E4%BB%A3%E7%94%B0%E5%8C%BA&output=embed";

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
            <div className="overflow-hidden rounded-xl border border-text-sub/10 bg-card-bg p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
              <h3 className="text-sm font-semibold text-accent-green">
                営業時間
              </h3>
              <table className="mt-4 w-full text-sm">
                <tbody className="divide-y divide-text-sub/10">
                  <tr>
                    <th className="py-2 text-left font-normal text-text-sub">
                      平日
                    </th>
                    <td className="py-2 text-right text-text-main">
                      10:00 – 20:00
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2 text-left font-normal text-text-sub">
                      土日祝
                    </th>
                    <td className="py-2 text-right text-text-main">
                      9:00 – 19:00
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2 text-left font-normal text-text-sub">
                      定休日
                    </th>
                    <td className="py-2 text-right font-medium text-text-main">
                      毎週水曜日
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-green">住所</h3>
              <p className="mt-2 leading-relaxed text-text-main">
                〒100-0000 東京都〇〇区△△1-2-3 〇〇ビル1F（デモ用）
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-green">
                お電話
              </h3>
              <p className="mt-2 text-text-main">03-XXX-XXXX</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-green">
                最寄駅・道順（想定）
              </h3>
              <p className="mt-2 leading-relaxed text-text-sub">
                〇〇駅から徒歩5分。〇〇通り沿いを△△方面に進むと、右手にございます。
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-text-sub/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
            <div className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <iframe
                title="店舗周辺の地図（Googleマップ・埋め込み）"
                src={MAP_EMBED}
                className="h-full min-h-[280px] w-full border-0 lg:min-h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="border-t border-text-sub/10 bg-card-bg px-4 py-3 text-xs text-text-sub">
              ※地図は「東京都〇〇区」周辺を表示する埋め込みです（デモ用）。
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
