# shisha-hachi-renewal

シーシャ屋 はっち（https://shisha-hachi.jp/ ）のリニューアル用サイトです。HTML・CSS・JavaScriptだけで動き、ビルドは不要です。

このブランチ（`feature/luxury-design`）は、臙脂・真鍮・明朝の縦書きでまとめた高級感のある案です。
黄色い看板を使った案は `feature/renewal-design` にあります。

## 見る

`index.html` をブラウザで開きます（写真と書体の表示にネット接続が必要です）。

## 構成

| ファイル | 内容 |
|---|---|
| `index.html` | トップ |
| `about.html` | 店主と会社 |
| `price.html` | 料金 |
| `shops.html` | 3店舗の詳細 |
| `css/style.css` | 全ページ共通の見た目。色と書体は先頭の `:root` |
| `js/hours.js` | トップに出す「営業中」の判定 |
| `tools/fetch-images.sh` | 写真を `images/` に取り込む |

## 営業時間を変えるとき

`js/hours.js` の `SHOPS` と、`index.html`・`shops.html` の本文を両方直します。
臨時休業と年末年始の休みは、営業中の判定に入っていません。

## 公開前にやること

1. `bash tools/fetch-images.sh` で写真を取り込む（それまでは現サイトの写真を直接参照しています）
2. 各HTMLの `<meta name="robots" content="noindex">` を消す
3. ブログは現サイトのWordPressへリンクしている。WordPressを残すか移すかを決める
4. 旧URL（`/about/`、`/船橋店/` など）から新ページへの転送を設定する
5. 店舗に、料金・営業時間・文章の確認をもらう

パスワードや顧客情報はこのリポジトリに置かないでください。
