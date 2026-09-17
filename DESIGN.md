---
version: alpha
name: Neruba — Game Collection
description: An open game gallery in white and brown, led by original animated game thumbnails.
colors:
  primary: "#503b30"
  secondary: "#76675e"
  white: "#ffffff"
  paper: "#ffffff"
  green: "#e9f2d5"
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
  ongoing:
    backgroundColor: "{colors.green}"
    textColor: "{colors.primary}"
  contact:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
---

## Overview

ねるばのゲーム制作ポートフォリオ。2026年9月のスクラップ＆ビルドで旧サイドバー・紙面枠・明朝見出しを廃止。白と茶色の開けたギャラリーとして、ゲーム会社の採用担当者が作品から制作内容へ進める構成にする。

仕様の参考: https://github.com/google-labs-code/design.md 。以前比較した https://doisena.jp/ の作品優先の姿勢と https://www.danielmaccormick.com/ の担当説明への近さを維持し、レイアウト自体は新規設計する。外部の文章や作品画像は流用しない。

## Colors

背景は白、文字は茶色。淡い黄緑はプロフィールの薄い背景・ページ上端・見出し左の細い線・制作中や評価の表示に使用。黄色・水色の装飾帯は廃止。影やグラデーションを使わず、作品自体の色を主役にする。

## Typography

見出し・本文とも日本語ゴシック。本文16px、操作14px、補助情報12px。大きな自己紹介コピーより作品名を優先する。名前のロゴは文字のみ。

## Layout

添付されたTeamUp・unityroomのプロフィール画面をレイアウトの参考にする。第三者サイトのロゴ・操作・細部は複製しない。上部に簡潔なプロフィール、直下に同サイズの全9作品。最大1100pxの本文に6列、サムネイル約170px。1050px以下5列、850px以下4列、650px以下3列、480px以下2列。モバイル左右20px。作品間は横12〜16px・縦24〜28px。大きな代表作品枠は廃止。作品名と担当だけを一覧に置き、概要・制作情報・技術は詳細ページへ。

## Components

元のunityroomサムネイルをローカルに取得し、GIFを保持。ON/OFF操作は置かない。OSの動きを減らす設定にはpicture要素の静止画像で対応。JavaScriptを必要としない。画像を切り抜かず、等比で表示する。

全作品の詳細ページで見出しと並び順を統一する。未確定の「準備中」表示は残さず、掲載しない情報は明確な理由を示す。作品別のunityroom評価はunityroom作品だけに表示し、数値と短い横棒を持つコンパクトな表で見せる。技術的な工夫や振り返りは別項目へ分割せず、採用担当者が判断と学びの流れを一度に読める文章を優先する。担当表記は「プログラム」に統一する。

## Do's and Don'ts

- 作品情報と表示を分離する。
- 技術解説・GitHub未提供部分に「準備中」は使わず、掲載しない理由を明記する。
- GIF以外の装飾アニメーション、ホバー移動、自動スクロールは使わない。
- noindexと閲覧範囲を維持する。
- 旧CSSを継ぎ足さず、単一の新しいレイアウト規則で管理する。
