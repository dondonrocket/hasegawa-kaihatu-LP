# Handoff: 長谷川開発 コーポレートLP

## Overview
中小企業の経営者に向けた、長谷川開発（Hasegawa Dev）のランディングページ。事業は **HP制作** と **アプリ開発**（＋DX伴走支援）。コアメッセージは「**DXで、企業と人に笑顔と驚きを。**」。ファーストビューだけで技術力が伝わる、遠近感・立体感のあるアーティスティックな1ページ構成。

1ページ構成（アンカーで縦スクロール）:
1. ヘッダー（固定ナビ）
2. ヒーロー（重層する3Dレイヤー＋ミニLCPプレビュー）
3. 理念メッセージ
4. サービス紹介（3カード）
5. お問い合わせフォーム
6. フッター

## About the Design Files
このバンドル内の `Hasegawa LP.dc.html` は **HTMLで作成したデザイン参照（プロトタイプ）** です。見た目と挙動の意図を示すものであり、そのまま本番コードにコピーするものではありません。タスクは、**このデザインを対象コードベースの既存環境（React / Vue / Next.js など）で、その規約・ライブラリを使って再現する**ことです。環境がまだ無い場合は、このプロジェクトに最適なフレームワーク（推奨: Next.js + React）を選定して実装してください。

なお元ファイルは独自の「Design Component（.dc.html）」形式で書かれています。テンプレート＝マークアップ、`class Component extends DCLogic` ＝ロジック（フォーム状態管理）です。ランタイム依存（support.js等）は移植不要 — マークアップとロジックの意図だけを読み取ってください。

## Fidelity
**High-fidelity (hifi)**。最終的な配色・タイポグラフィ・余白・インタラクションが確定しています。UIはピクセル単位で忠実に再現してください（ただしスタイリングは対象コードベースのライブラリ/パターンで実装可）。

## Design Tokens

### Colors
| 用途 | Hex |
|---|---|
| ベース背景（白） | `#ffffff` |
| テキスト（濃） | `#16292b` |
| テキスト（本文・グレー） | `#4a5b5b` / `#48595a` / `#5a6b6b` |
| 黄緑（プライマリ・明） | `#9bd647` |
| 黄緑（プライマリ・濃） | `#7cb518` |
| 黄緑（テキスト用濃） | `#5f8a12` |
| 水色（明） | `#6fcfeb` |
| 水色（濃） | `#38a6c4` |
| 水色（テキスト用濃） | `#2b86a0` |
| ボーダー（淡） | `#e6efec` / `#eef3f2` / `#e4ece9` |
| フッター背景（濃） | `#16292b` |
| フッターテキスト | `#c9d6d4` / `#9db0ad` |
| エラー文字 / 必須マーク | `#c0392b` |
| エラー背景 | `#fdeceb`（border `#f5c6c2`） |
| 入力欄背景 | `#fbfdfc` |

グラデーション多用:
- 黄緑ボタン: `linear-gradient(135deg,#7cb518,#9bd647)`
- 水色: `linear-gradient(135deg,#38a6c4,#6fcfeb)`
- ヒーロー背景: `radial-gradient(120% 120% at 78% 18%, #f3fbf6 0%, #ffffff 42%, #f4fafc 100%)`
- サービス背景: `linear-gradient(180deg,#f6fbf9,#eff8fb)`

### Typography
Google Fonts:
- **Shippori Mincho B1**（見出し・ロゴ・ブランド名。weight 500–800）— 明朝で上品・知的な主役書体
- **Noto Serif JP**（本文の明朝。weight 400–700）
- **Zen Kaku Gothic New**（UI・ナビ・ボタン・フォームのサンセリフ。400/500/700）
- **Cormorant Garamond**（英字の飾りラベル・数字。italic多用。装飾用途のみ）

スケール（clampでレスポンシブ）:
- H1（ヒーロー）: `clamp(38px,4.6vw,58px)` / weight 800 / line-height 1.34 / Shippori Mincho B1 / `text-shadow:0 2px 18px #ffffffcc`
- 理念メッセージ: `clamp(24px,3.4vw,40px)` / weight 600 / line-height 1.9
- セクション見出し H2: `clamp(28px,3.6vw,42px)` / weight 800 / letter-spacing .04em
- カード見出し H3: 24px / weight 700
- 本文: 15–16px / line-height 1.9–2 / Noto Serif JP
- 英字ラベル: Cormorant Garamond italic、letter-spacing .04–.14em

### Spacing / Radius / Shadow
- セクション縦パディング: `clamp(70px,9vw,110px)`（ヒーロー下・理念は最大120px）
- 横パディング: `clamp(24px,5vw,64px)`
- コンテンツ最大幅: サービス1180px / フォーム720px / 理念900px
- カード角丸: 14px、ボタン: 3–4px、入力欄: 4px、チップ: 20px
- カード影: `0 30px 60px -46px rgba(30,80,80,.5)`
- ボタン影: `0 16px 28px -14px #7cb518aa`（黄緑）/ `#38a6c4aa`（水色）
- ヘッダー: 高さ78px、`position:sticky; top:0`、`background:#ffffffde; backdrop-filter:blur(10px)`、下ボーダー `#eef3f2`

### Animations（keyframes）
- `floatY`: translateY 0 → -14px → 0（8s ease-in-out infinite）
- `floatY2`: translateY 0 → +10px → 0（7s）
- `drift`: translate 0 → (-10px,-8px) → 0（6s）
- `html { scroll-behavior: smooth; }`（アンカー移動）

## Screens / Views（単一ページ）

### 1. ヘッダー（固定ナビ）
- 左: ロゴマーク（黄緑 `#9bd647` と水色 `#6fcfeb` の角丸四角19px×2枚を斜めに重ね、水色側 `mix-blend-mode:multiply`）＋「長谷川開発」(Shippori Mincho B1 18px 700) ＋ 下に「Hasegawa Dev」(Cormorant Garamond 9.5px, letter-spacing .34em, uppercase, 色 #8aa)
- 右ナビ: 「サービス」`#service` / 「お問い合わせ」`#contact`（お問い合わせのみボタン風: border `#7cb518`、文字 `#5f8a12`、padding 9px 20px）
- gap: `clamp(16px,2.4vw,34px)`

### 2. ヒーロー `#top`（高さ760px, overflow:hidden）
- 背景: 上記 radial-gradient ＋ 44px グリッド線オーバーレイ（`linear-gradient(#1b2a2c07 1px,transparent 1px)` を縦横）
- **左テキストブロック**（`position:absolute; left:clamp(24px,5vw,64px); top:190px; z-index:15; max-width:430px`）:
  - 英字ラベル「Digital Transformation」(Cormorant italic 20px, `#38a6c4`)
  - H1「DXで、企業と<br>人に**笑顔**と**驚き**を。」（笑顔=`#5f8a12`、驚き=`#2b86a0`、他は`#16292b`）
  - 本文（Noto Serif JP 16px, line-height 2, `#48595a`, max-width 430px）: 「HP制作とアプリ開発で、中小企業のデジタル化を一歩先へ。技術で、事業に確かな手応えを。」
  - CTA 2つ: 「無料で相談する」(→#contact, 黄緑グラデ塗り) / 「サービスを見る」(→#service, border `#cdd8d6` 白背景)
- **右3Dシーン**（`position:absolute; right:-90px; top:90px; width:620px; height:540px; perspective:1700px; z-index:5`）:
  - 内側ラッパー `transform-style:preserve-3d; transform:rotateY(-24deg) rotateX(9deg) rotate(-2deg)`
  - 奥から: 半透明パネル2枚（translateZ -120px / -40px、黄緑・水色グラデ、`floatY2`アニメ）
  - 最前面: **ミニLPプレビュー**（白カード470×330, translateZ 80px, `floatY`アニメ, 影 `0 60px 90px -40px rgba(40,80,90,.5)`）。中身は「実際の長谷川LPが映っている」体:
    - ブラウザバー（信号ドット3色＋アドレスバー「hasegawa.dev」）
    - ミニヘッダー（ロゴ＋ナビドット＋緑ボタン）
    - ミニヒーロー（右上に黄緑→水色グラデの角丸ブロック＋白カードを重ねた立体、「Digital Transformation」ラベル、明朝見出し「DXで、企業と人に笑顔と驚きを。」、ミニCTA 2つ）
    - サービスカード3枚（各ミニアイコン＝黄緑/水色/黄緑水色グラデ＋ダミーテキスト行）
  - 浮遊チップ2つ: 「HP制作」(translateZ 160px, border `#9bd647`) / 「アプリ開発」(translateZ 200px, border `#6fcfeb`, `drift`アニメ)
- **注意**: H1は右シーンと重ならないよう max-width 430px ＋ 改行位置調整済み。実装時もテキスト幅と3Dシーンの重なりに注意。

### 3. 理念メッセージ（中央寄せ, 白背景）
- 英字ラベル「Our Philosophy」(Cormorant italic 16px, `#38a6c4`, letter-spacing .14em)
- 大きな明朝コピー（Shippori Mincho B1, `clamp(24px,3.4vw,40px)`, line-height 1.9, max-width 900px, `text-wrap:balance`）:
  「技術は、誰かの毎日をやさしくするためにある。私たちは**DX**を通じて、企業とそこで働く人に、**笑顔**と**驚き**を届けます。」（DX/驚き=`#5f8a12`、笑顔=`#2b86a0`）

### 4. サービス紹介 `#service`（背景 `linear-gradient(180deg,#f6fbf9,#eff8fb)`）
- 見出しブロック: 「Service」ラベル ＋ H2「私たちにできること」＋ リード文「課題の整理から、設計・開発・運用まで。事業に寄り添って伴走します。」
- カードグリッド: `grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:28px`, 最大幅1180px
- 各カード: 白背景, border `#e6efec`, radius 14px, padding 40px 36px, 右上に淡いradialグロー円（`filter:blur(2px)`）, 2枚重ねの立体アイコン
  1. **HP制作**（WEBSITE, 黄緑系）: 「見て伝わり、成果につながるホームページを。…」／箇条書き: コーポレート/サービスサイト・レスポンシブ高速表示・更新しやすいCMS構築
  2. **アプリ開発**（APPLICATION, 水色系）: 「業務を変えるWeb・スマホアプリを。…」／業務システム・社内ツール・iOS/Androidアプリ・既存システム連携/自動化
  3. **DX伴走支援**（CONSULTING, 黄緑+水色）: 「『何から始めれば』に伴走します。…」／課題ヒアリング整理・ツール選定/導入支援・公開後の運用/改善サポート
- 箇条書きマーカー: 7px円（黄緑または水色）

### 5. お問い合わせフォーム `#contact`
- 背景: `radial-gradient(120% 120% at 82% 12%,#f3fbf6,#ffffff 45%,#eef8fb)` ＋ 左右に浮遊するぼかし円（黄緑/水色）
- 見出し: 「Contact」ラベル ＋ H2「お問い合わせ」＋ リード「ご相談は無料です。どんな小さなことでも、お気軽にどうぞ。<br>順次ご返信します（お返事に数日いただく場合があります）。」
  - ※ **返信時間・営業時間の記載は入れないこと**（クライアントの運用都合。「順次返信、数日かかる場合あり」の柔らかい表現で固定）
- フォームカード（白, border `#e6efec`, radius 14px, max-width 720px, フィールド gap 22px）:
  - お名前 `name`（必須, placeholder「山田 太郎」）＋ 会社名 `company`（任意, 「株式会社〇〇」）— 横並び（flex, min-width 220px で折返し）
  - メールアドレス `email`（必須, type=email, 「example@company.co.jp」）
  - ご相談の種類 `topic`（select: HP制作について / アプリ開発について / DX・業務効率化の相談 / その他）
  - お問い合わせ内容 `message`（必須, textarea rows5, resize:vertical）
  - 入力欄: border `#d6e0dd`, 背景 `#fbfdfc`, radius 4px, **focus時** border `#7cb518` 背景 `#fff`
  - 送信ボタン: 黄緑グラデ塗り, 全幅, 「この内容で送信する」
  - 注記: 「送信いただいた個人情報は、お問い合わせ対応の目的にのみ利用します。」

### 6. フッター（背景 `#16292b`）
- 左: ロゴ（マークの水色側は `mix-blend-mode:screen`）＋ブランド名＋説明文「DXで、企業と人に笑顔と驚きを。HP制作とアプリ開発で中小企業のデジタル化を支えます。」
- Menu: サービス / お問い合わせ
- Contact: `hasegawakaihatu@gmail.com`
- 最下部: 「© 2026 Hasegawa Dev. All rights reserved.」(Cormorant Garamond)

## Interactions & Behavior
- **ナビ/CTA**: すべてページ内アンカー（`#service` `#contact` `#top`）へ `scroll-behavior:smooth` でスクロール。`scrollIntoView` は使わない。
- **ホバー**: リンク `opacity:.82`、送信ボタン `filter:brightness(1.04)`、入力欄 focus で枠色が黄緑に。
- **3D/浮遊アニメ**: ヒーローのパネル・カード・チップが `floatY/floatY2/drift` で常時ゆっくり浮遊。`perspective` と `transform-style:preserve-3d` で奥行き表現。
- **フォーム送信フロー**:
  1. 必須3項目（name/email/message）が空 → エラー「お名前・メールアドレス・お問い合わせ内容は必須です。」
  2. email が `/^[^@\s]+@[^@\s]+\.[^@\s]+$/` に不一致 → 「メールアドレスの形式をご確認ください。」
  3. 通過 → 送信完了画面に切替（チェックマーク円＋「送信ありがとうございました」＋「続けて入力する」ボタンで戻れる）
  - ※ 現状は **送信先が未実装**（フロントのstate切替のみ）。本番では `hasegawakaihatu@gmail.com` 宛のメール送信 or フォームバックエンド（例: メール送信API / フォームサービス / サーバーレス関数）に接続が必要。

## State Management
- `sent`（boolean）: 送信完了フラグ。true でサンクス画面、false でフォーム表示。
- `error`（string）: バリデーションエラーメッセージ。空文字で非表示。
- 送信ハンドラ `submit(e)`: preventDefault → 値取得 → 検証 → `setState({error})` or `setState({sent:true})`。
- `reset()`: `{sent:false, error:""}` に戻す。
- データ配列（マークアップに直書きでも可）: サービス3カードの内容。

## Assets
- 画像アセットは**なし**。ロゴ・アイコン・ヒーローの3Dプレビューはすべて CSS（div＋グラデ＋transform）で描画。実装時もSVG/CSSで再現可（ロゴ＝黄緑+水色の重なり角丸2枚、blend mode 付き）。将来ロゴ画像を差し替える想定。
- フォント: 上記4つの Google Fonts。
- 絵文字: 送信完了のチェック `✓` のみ（アイコンライブラリのcheckに置換可）。

## Responsive behavior
- 主要な数値は `clamp()` で可変。カードは `auto-fit minmax` で段組が自動折返し。
- ヒーローの3Dシーンは絶対配置・固定px中心のため、**モバイル幅では要調整**（小画面ではシーンを縮小 or 非表示にしてテキスト＋CTAを主役にする方針を推奨）。現デザインはデスクトップ最適化。

## Files
- `Hasegawa LP.dc.html` — 完成版デザイン（このバンドルに同梱）。ヒーロー4案の検討版は元プロジェクトの `長谷川開発LP.dc.html` にあり（採用案は「1a 重層するレイヤー」）。
