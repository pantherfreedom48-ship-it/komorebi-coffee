/** APIキー未設定時・エラー時の簡易応答（設計書の店舗情報に基づく） */
export function getFallbackReply(userText: string): string {
  const t = userText.toLowerCase();

  if (
    /営業|何時|開店|閉店|時間/.test(userText) ||
    /hours|open/.test(t)
  ) {
    return "平日は10:00〜20:00、土日祝は9:00〜19:00です。水曜日が定休日ですので、お出かけの際はご確認ください。";
  }
  if (/定休|休み|水曜/.test(userText) || /closed|holiday/.test(t)) {
    return "定休日は毎週水曜日です。その他は営業しています。";
  }
  if (
    /人気|おすすめ|メニュー|何が/.test(userText) ||
    /popular|recommend/.test(t)
  ) {
    return "人気は「KOMOREBI ブレンド」「バスクチーズケーキ」「自家製キッシュプレート」です。メニューセクションもご覧ください。";
  }
  if (/予約/.test(userText) || /reservation|book/.test(t)) {
    return "申し訳ございません、現在ご予約は承っておりません。全席フリーでご来店順にご案内しています。平日の午前は比較的空いていることが多いです。";
  }
  if (/アクセス|場所|どこ|行き方|道|住所/.test(userText) || /access|where|location/.test(t)) {
    return "東京都〇〇区△△1-2-3 〇〇ビル1F（デモ用）です。〇〇駅から徒歩5分。〇〇通り沿い、△△の隣にございます。駐車場はありませんが近隣にコインパーキングがあります。";
  }
  if (/テイクアウト|持ち帰り|持ち帰|テイク/.test(userText) || /takeout|to go/.test(t)) {
    return "はい。全ドリンクと一部フードがテイクアウト可能です。カウンターでお申し付けください。";
  }
  if (/wifi|wi-fi|電源|席|駐車|ペット|喫煙|クレジット|カード/.test(t)) {
    return "その件は店内状況により異なる場合があります。お手数ですが、お電話（03-XXX-XXXX）でお問い合わせください。";
  }

  return "ご質問ありがとうございます。営業時間・定休日・人気メニュー・アクセス・予約・テイクアウトなど、キーワードで聞いていただけるとスムーズです。詳細はお電話（03-XXX-XXXX）でも承ります。";
}
