---
version: alpha
name: Neruba — Game Collection
description: An open game gallery in white and brown, led by original animated game thumbnails.
colors:
  primary: "#503b30"
  secondary: "#76675e"
  white: "#ffffff"
  paper: "#fcfbf8"
  green: "#e9f2d5"
  yellow: "#fff4ce"
  blue: "#e4f2f8"
typography:
  headline:
    fontFamily: Yu Gothic
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: Yu Gothic
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.9
rounded:
  small: 5px
  panel: 8px
spacing:
  small: 16px
  medium: 32px
  gutter: 40px
  section: 96px
components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
  featured:
    backgroundColor: "{colors.green}"
    textColor: "{colors.primary}"
  ongoing:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.primary}"
  contact:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.primary}"
---

## Overview

ねるばのゲーム制作ポートフォリオ。2026年9月のスクラップ＆ビルドで旧サイドバー・紙面枠・明朝見出しを廃止。白と茶色の開けたギャラリーとして、ゲーム会社の採用担当者が作品から制作内容へ進める構成にする。

仕様の参考: https://github.com/google-labs-code/design.md 。以前比較した https://doisena.jp/ の作品優先の姿勢と https://www.danielmaccormick.com/ の担当説明への近さを維持し、レイアウト自体は新規設計する。外部の文章や作品画像は流用しない。

## Colors

白は画像面、ほぼ白の背景は余白。文字・ボタンは濃い茶色。淡い黄緑は代表作品、黄色は制作中、水色は連絡先。影やグラデーションを使わず、作品自体の色を主役にする。

## Typography

見出し・本文とも日本語ゴシック。本文16px、操作14px、補助情報12px。大きな自己紹介コピーより作品名を優先する。名前のロゴは文字のみ。

## Layout

上部に水平ナビゲーション。最大1280pxの本文。代表作品は説明と正方形GIFを横並びにし、その他の作品は3列のギャラリー。1000px以下で2列、640px以下で1列。モバイルは左右22px、代表作品は画像を先に表示する。作品間の縦余白は42〜64px、セクション間56〜96px。制作中作品と連絡先は横長の淡色帯。詳細ページは制作情報を先にまとめ、担当・技術・コードを順に読む。

## Components

元のunityroomサムネイルをローカルに取得し、GIFを保持。全GIFを停止・再生できるボタンを提供。動きを減らす設定では初期状態で静止。JavaScriptなしでも静止画と全リンクを使える。画像を切り抜かず、等比で表示する。

## Do's and Don'ts

- 作品情報と表示を分離する。
- 技術解説・GitHub未提供部分は準備中を保持する。
- GIF以外の装飾アニメーション、ホバー移動、自動スクロールは使わない。
- noindexと閲覧範囲を維持する。
- 旧CSSを継ぎ足さず、単一の新しいレイアウト規則で管理する。
