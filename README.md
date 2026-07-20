# 長谷川開発 コーポレートLP

長谷川開発（Hasegawa Dev）のランディングページ。Next.js（App Router）+ React + TypeScript で実装。

デザインは `design_handoff_hasegawa_lp/` のHTMLプロトタイプ（`Hasegawa LP.dc.html` / `README.md`）を仕様として再現しています。

## Getting Started

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いて確認してください。

## Structure

- `src/app` — App Router のエントリーポイント（`layout.tsx` でフォント読み込み、`page.tsx` でセクションを組み立て）
- `src/components` — セクションごとのコンポーネント（Header / Hero / Philosophy / Services / Contact / Footer）と、各コンポーネント専用の CSS Modules

## Notes

- お問い合わせフォームはフロントエンドのバリデーション・送信完了表示のみを実装しています。実際の送信先（メール送信APIやフォームバックエンド）は未接続です。本番運用時は `hasegawakaihatu@gmail.com` 宛の送信処理を接続してください。
- ヒーローの3Dプレビューはモバイル幅（900px以下）で非表示にし、テキストとCTAを主役にしています。

## Build

```bash
npm run build
npm start
```
