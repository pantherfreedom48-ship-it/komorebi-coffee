import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

const ogImage =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=630&fit=crop";

export const metadata: Metadata = {
  title: "KOMOREBI COFFEE | 木漏れ日の中で過ごすカフェ",
  description:
    "〇〇エリアの自家焙煎カフェ（デモ）。こだわりのコーヒーと手作りスイーツ。",
  openGraph: {
    title: "KOMOREBI COFFEE | 木漏れ日の中で過ごすカフェ",
    description:
      "〇〇エリアの自家焙煎カフェ（デモ）。こだわりのコーヒーと手作りスイーツ。",
    locale: "ja_JP",
    type: "website",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "KOMOREBI COFFEE" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOMOREBI COFFEE | 木漏れ日の中で過ごすカフェ",
    description:
      "〇〇エリアの自家焙煎カフェ（デモ）。こだわりのコーヒーと手作りスイーツ。",
    images: [ogImage],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F0EB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${cormorant.variable} ${notoSansJp.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
