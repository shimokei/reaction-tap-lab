# 反応速度＆10秒連打テスト

あそびば（集客コンテンツ生成プラットフォーム）のプロダクト。
サクッと測れる2つのスコアアタック：

- ⚡ **反応速度テスト**：赤い画面が緑に変わったらタップ。反応タイム（ms）を計測し、スコア帯ごとに称号が付きます（フライング判定あり）。
- 👆 **10秒連打テスト**：10秒間に何回タップできるかを計測。回数帯ごとに称号が付きます。

結果は称号付きの結果カードで表示され、コピーしてSNSにシェアできます。
ベスト記録はブラウザの localStorage に保存され、前回ベストとの比較が出ます。
静的HTMLのみで、外部API呼び出しはありません。

- 公開URL: https://shimokei.github.io/reaction-tap-lab/
- ハブ（リンク集）: https://shimokei.github.io/content-platform/

## 構造

```
├── index.html                  # ゲーム本体（トップページ1枚構成）
├── assets/
│   ├── common.css              # あそびば共通スタイル
│   ├── analytics.js            # アクセス計測の差し込み口（現状プレースホルダ・外部送信なし）
│   ├── img/                    # ドット絵スプライト（hero-pixel.png=ヒーローシーン、astro-pixel.png=結果用、rocket-sheet.png=炎3フレーム、star-sheet.png=星4フレーム、ogp.jpg=OGP）
│   └── sounds/                 # 生成音源（crackle1-4.mp3=パリパリ音、fanfare.mp3=達成ファンファーレ）
└── .github/workflows/pages.yml # push → チェック → GitHub Pages 自動デプロイ
```

## 更新手順

1. `index.html` を編集する。
2. ローカルで表示確認する: `python3 -m http.server 8000`
3. コミットして `main` へ push する → GitHub Actions が自動でチェック＆Pagesへ公開する。

## アクセス計測について

- `assets/analytics.js` が差し込み口。計測IDを設定するまでは **何も送信しない**。
- イベントを送りたいときは `window.cpTrack("event_name", {...})` を使う。
