#!/usr/bin/env bash
# 現サイトの写真を images/ に保存し、HTMLの参照先を書き換える。公開前に1回実行する。
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p images
base='https://i0.wp.com/shisha-hachi.jp/wp-content/uploads/2026/02/'
urls=$(grep -ohE "${base}[^\"]+" ./*.html | sed 's/?w=.*//' | sort -u) || { echo "書き換える画像はありません"; exit 0; }
for u in $urls; do
  echo "保存: ${u##*/}"
  curl -fsSL "$u?w=1400" -o "images/${u##*/}"
done
# 全部保存できたあとで書き換える
for f in ./*.html; do
  sed -E "s#${base}([^\"?]+)\?w=[0-9]+#images/\1#g" "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done
echo "完了"
