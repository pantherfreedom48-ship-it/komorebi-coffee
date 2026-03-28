export type MenuCategory = "drink" | "food" | "sweet";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
};

export const menuByCategory: Record<MenuCategory, MenuItem[]> = {
  drink: [
    {
      id: "d1",
      name: "KOMOREBI ブレンド",
      price: 480,
      description: "当店オリジナル。ナッツのような甘い香りとすっきりとした後味",
      image:
        "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=600&fit=crop",
    },
    {
      id: "d2",
      name: "カフェラテ",
      price: 520,
      description: "自家焙煎エスプレッソにスチームミルクを合わせた定番の一杯",
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop",
    },
    {
      id: "d3",
      name: "季節のフルーツソーダ",
      price: 580,
      description: "旬の果物を使った炭酸ドリンク。見た目もかわいい",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=600&fit=crop",
    },
    {
      id: "d4",
      name: "抹茶ラテ",
      price: 550,
      description: "京都の茶園から届く抹茶を使用",
      image:
        "https://images.unsplash.com/photo-1515825838458-f2a94b20105a?w=600&h=600&fit=crop",
    },
  ],
  food: [
    {
      id: "f1",
      name: "自家製キッシュプレート",
      price: 980,
      description: "日替わりキッシュにサラダとパンが付いたランチセット",
      image:
        "https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&h=600&fit=crop",
    },
    {
      id: "f2",
      name: "アボカドトースト",
      price: 780,
      description: "サワードウブレッドにアボカドとポーチドエッグ",
      image:
        "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600&h=600&fit=crop",
    },
    {
      id: "f3",
      name: "季節の野菜カレー",
      price: 1080,
      description: "スパイスから手作りした優しい味わいのカレー",
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=600&fit=crop",
    },
  ],
  sweet: [
    {
      id: "s1",
      name: "バスクチーズケーキ",
      price: 580,
      description: "濃厚でとろける食感。コーヒーとの相性抜群",
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=600&fit=crop",
    },
    {
      id: "s2",
      name: "自家製スコーン",
      price: 380,
      description: "クロテッドクリームとジャム付き",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop",
    },
    {
      id: "s3",
      name: "季節のパフェ",
      price: 880,
      description: "月替わりの限定パフェ",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=600&fit=crop",
    },
  ],
};

export const categoryLabels: Record<MenuCategory, string> = {
  drink: "ドリンク",
  food: "フード",
  sweet: "スイーツ",
};
