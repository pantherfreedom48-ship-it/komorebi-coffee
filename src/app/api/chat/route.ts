import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `あなたは「KOMOREBI COFFEE」のアシスタントです。
お客様からの質問に、親しみやすく丁寧に答えてください。
以下の情報をもとに回答し、わからないことはお電話でのお問い合わせをご案内してください。
回答は簡潔に、2〜3文程度でまとめてください。

【店舗情報】
- 店名: KOMOREBI COFFEE
- 住所: 東京都〇〇区△△1-2-3 〇〇ビル1F（デモ用）
- 電話: 03-XXX-XXXX
- 営業時間: 平日 10:00〜20:00 / 土日祝 9:00〜19:00
- 定休日: 毎週水曜日
- 最寄駅: 〇〇駅から徒歩5分
- 駐車場: なし（近隣にコインパーキングあり）
- 予約: 不可（全席フリー・来店順）
- テイクアウト: 全ドリンク+一部フード対応
- Wi-Fi: あり（パスワード店内掲示）
- 電源席: カウンター席のみ
- 人気メニュー: KOMOREBIブレンド、バスクチーズケーキ、自家製キッシュプレート
- 席数: 20席（カウンター6席、テーブル14席）
- 禁煙: 全席禁煙
- ペット: テラス席のみ可`;

type AnthropicMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  let body: { messages?: AnthropicMessage[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = body.messages ?? [];
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  if (!apiKey) {
    return NextResponse.json(
      { error: "NO_API_KEY", reply: null },
      { status: 503 }
    );
  }

  const model =
    process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-20250514";

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Anthropic API error:", res.status, errText);
    return NextResponse.json(
      { error: "API_ERROR", details: errText },
      { status: 502 }
    );
  }

  const data = (await res.json()) as {
    content?: Array<{ type: string; text?: string }>;
  };
  const textBlock = data.content?.find((c) => c.type === "text");
  const reply = textBlock?.text?.trim() ?? "";

  return NextResponse.json({ reply });
}
