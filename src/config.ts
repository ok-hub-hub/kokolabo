export const SITE = {
  name: "ココラボ",
  title: "ココラボ — 美容全般 UGC プラットフォーム",
  description:
    "化粧品・スキンケア・サロン・美容医療を、自費購入の実体験ベースで投稿・共有する口コミコミュニティ。広告表示・利益相反開示を徹底。",
  url: "https://kokolabo.jp",
  domain: "kokolabo.jp",
  siteCode: "kokolabo",
  author: "AI Maker Lab",
  ownerName: "岡田 廉士",
  email: "contact@kokolabo.jp",
  launchedYear: 2026,
} as const;

export const NAV = [
  { label: "トップ", href: "/" },
  { label: "新着口コミ", href: "/reviews/" },
  { label: "カテゴリ", href: "/categories/" },
  { label: "ガイド", href: "/guides/" },
  { label: "投稿する", href: "/submit/" },
] as const;
