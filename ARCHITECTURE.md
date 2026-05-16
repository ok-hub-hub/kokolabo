# Architecture — ココラボ（kokolabo）

本ドキュメントは AI 会社内部の Codex 設計案（`02_部門アウトプット/P-027_P-028_UGC共通基盤_設計案_Codex_v1.md`）の要約です。詳細・差分は同設計案を一次ソースとしてください。

## 1. 採用構成

- **フロント**：Astro v5（`output: "server"` + `@astrojs/cloudflare`）
- **データ**：Supabase（PostgreSQL + RLS + Auth + Edge Functions）
- **公開**：Cloudflare Pages（Pages Functions 利用）
- **画像（v2 以降）**：Cloudflare Images
- **再デプロイ**：承認時に Cloudflare Pages Deploy Hook を叩く

## 2. データモデル要旨

兄弟プロジェクト（careerlounge）と共通の Supabase スキーマを利用し、`site_code` で識別。

- `reviews`：口コミ本体（`site_code`、`target_entity_id`、`disclosure_type`、`status: pending|approved|rejected|archived`、`moderation_flags`、`attributes` JSONB）
- `target_entities`：レビュー対象（化粧品・サロン・美容医療施設、`entity_type` で区別）
- `users`：投稿者（Supabase Auth 連動）
- `moderation_logs`：審査ログ

サイト別の差分（投稿項目、属性）は `attributes` JSONB＋サイト別フォーム設定で吸収。

## 3. 投稿フロー

1. ユーザーが Astro の SubmitForm に入力
2. Astro API Route / Pages Functions が POST を受ける（バリデーション・スパム判定・禁止語チェック）
3. Supabase に `status = pending` で挿入
4. モデレーターが審査（薬機法・ステマ・誹謗中傷チェック）
5. 承認時に `status = approved` 更新＋ `moderation_logs` 記録
6. Cloudflare Pages Deploy Hook を叩いて再ビルド → 静的ページに反映

詳細・フェーズ別計画（v0 Google Form → v1 Supabase → v2 写真投稿 → v3 コメント/通報）は設計案を参照。

## 4. ディレクトリ構造（予定）

```
src/
  pages/
    index.astro                 # トップ：新着UGC、カテゴリ別、ピックアップ
    reviews/[id].astro          # 個別口コミページ
    reviews/submit.astro        # 投稿フォーム
    products/[id].astro         # 製品個別ページ
    products/categories/        # スキンケア / メイク / ヘアケア / etc
    clinics/[id].astro          # サロン・クリニック個別
    clinics/categories/         # 脱毛 / 美容医療 / ネイル / etc
    guides/                     # 編集記事（ピラー記事）
    by-budget/                  # 予算別
    by-concern/                 # 悩み別
    admin/moderation.astro      # 管理画面（後期）
    about.astro
    privacy.astro
    disclaimer.astro
    moderation-policy.astro
  components/
    ReviewCard.astro
    SubmitForm.astro
    TargetEntityPicker.astro
    RatingInput.astro
    DisclosureBadge.astro
    ModerationStatusBadge.astro
    ModerationQueue.astro
  layouts/
  lib/supabase.ts
  data/
```

## 5. 環境変数（実装時に設定）

```
PUBLIC_SITE_CODE=kokolabo
PUBLIC_SUPABASE_URL=
PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
MODERATION_WEBHOOK_SECRET=
CLOUDFLARE_DEPLOY_HOOK_URL=
```

## 6. 次の実装ステップ

- [ ] `npm create astro@latest .` で Astro v5 + TypeScript + Tailwind 雛形を生成
- [ ] AI Maker Lab（[github.com/ok-hub-hub/ai-maker-lab](https://github.com/ok-hub-hub/ai-maker-lab)）から共通設定（astro.config、tailwind、layouts）を流用
- [ ] Cloudflare Pages プロジェクト作成、`PUBLIC_SITE_CODE=kokolabo` を設定
- [ ] Supabase プロジェクト作成、上記スキーマ適用
- [ ] 法務 6 ページの雛形作成
- [ ] トップページ・カテゴリ構造の static ページ実装
- [ ] SubmitForm（v0: Google Form 経由 → v1: Supabase 直挿入）

兄弟プロジェクト [careerlounge](https://github.com/ok-hub-hub/careerlounge) と共通コンポーネントを切り出すタイミングは Phase 1 後半。
