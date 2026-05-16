# ココラボ（kokolabo）

美容全般 UGC プラットフォーム。化粧品・スキンケア・サロン・美容医療を、実体験ベースの口コミ・体験談で記録・共有する投稿型コミュニティ。

- **ドメイン**：[kokolabo.jp](https://kokolabo.jp)（2026-05-16 取得、有効期限 2027-05-31）
- **主軸ターゲット**：30 代女性、自費購入で美容に本気投資する層
- **サブターゲット**：メンズ美容初心者、医療美容入門層
- **運営**：AI Maker Lab（個人運営、ok-hub-hub）

## プロジェクトステータス

**Phase 1（基盤構築、2026-05-16〜）**：雛形構築・法務ページ整備・カテゴリ構造定義の段階。

詳細企画は AI 会社内部の以下ドキュメントを参照：
- `02_部門アウトプット/P-027_美容全般UGC_企画書v1.md` — 戦略・市場・収益モデル・Phase 1〜5
- `02_部門アウトプット/P-027_P-028_UGC共通基盤_設計案_Codex_v1.md` — Astro + Supabase の技術設計（Codex 一次案）

兄弟プロジェクト：[careerlounge](https://github.com/ok-hub-hub/careerlounge)（P-028、転職市場全般 UGC プラットフォーム）。UGC 投稿フォーム・モデレーション基盤を共通化する設計。

## 技術スタック（予定）

- **フレームワーク**：Astro v5 + TypeScript
- **スタイル**：Tailwind CSS
- **ホスティング**：Cloudflare Pages
- **DB / 認証**：Supabase（v1 以降）
- **画像**：Cloudflare Images（v2 以降）
- **CMS / 記事**：Astro Content Collections + Markdown（編集記事）、Supabase（UGC）

## 法令対応の前提

- **薬機法**：化粧品・サロン・美容医療の表現規制。投稿前モデレーション必須。NG ワードリスト管理。
- **ステマ規制**（2023-10 施行）：すべての投稿に `disclosure_type`（自費購入 / 提供 / PR / アフィリエイト関係）を必須表示。
- **YMYL**（美容医療領域）：E-E-A-T 強化、医師監修導入（将来）、運営者情報の充実。

詳細は ARCHITECTURE.md と上記企画書を参照。

## License

未定（Phase 1 後半で決定）。
