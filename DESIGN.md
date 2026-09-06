---
version: alpha
name: Neruba — Game Folio
description: A Japanese game creator's collection, with a quiet green margin and image-led project notes.
colors:
  primary: "#303b2d"
  secondary: "#62675a"
  accent: "#a34328"
  green: "#e4edc8"
  paper: "#fffef8"
  yellow: "#fff2bc"
  blue: "#e1f0f3"
typography:
  headline:
    fontFamily: Yu Mincho
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: Yu Gothic
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.95
  label:
    fontFamily: Yu Gothic
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.8
rounded:
  none: 0px
spacing:
  small: 12px
  medium: 24px
  gutter: 28px
  margin: 46px
  section: 72px
components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
  margin:
    backgroundColor: "{colors.green}"
    textColor: "{colors.primary}"
  caption:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.secondary}"
  link-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.accent}"
  project-in-progress:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.primary}"
  contact:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.primary}"
---

## Overview

ねるばのゲーム作品集。採用担当者とゲームプログラマーが作品から実装内容へたどれることを重視する。左の署名・目次と右の作品ページという非対称な構成。代表作品自体がファーストビューの主役になる。

参考仕様: https://github.com/google-labs-code/design.md （READMEおよびdocs/spec.mdを確認）。仕様に合わせ、数値だけでなく、その値をどこに使うかを記述する。

参考サイトをブラウザで比較した結果:
- https://doisena.jp/ : 作家名の存在感、作品そのものを大きく置く構成、細い罫線と余白の使い方を参考にした。イラストや文言は流用していない。
- https://www.danielmaccormick.com/ : ゲームごとの説明と自分の担当を近くに置く情報構造を参考にした。
- https://johnlundstrom.com/ : 作品別詳細への導線を参考にした。大きな自己紹介ヒーローと多数の技術タグは今回採用しない。

## Colors

淡い黄緑は作品集の外側、生成りは読む面。淡い黄色は制作中の続編、水色は連絡先。赤茶は署名の記号・代表作品ラベル・フォーカスに限定。本文は濃いオリーブで、淡色の文字は使わない。ユーザーのキャラクターヘッダーの色相を起点にしている。

## Typography

作品名と大見出しは明朝体。名前と本文・ナビゲーションはゴシック体。日本語本文16px、通常の操作ラベル14px以上。12pxは補助情報に限定する。宣伝的な抽象コピーは置かない。

## Layout

広いPCでは左190pxの目次と右の作品集。カラム間80px、外側56px、作品面には追加の枠や内側余白を設けない。1200px以下では目次を上部へ移し、作品に横幅を渡す。代表画像は最大880px。画像と説明の間は38px、作品一覧は横44px・縦60pxの間隔。760px以下は左右20pxの一重の余白と1列の作品一覧。詳細ページは画像、制作情報、担当・工夫・コード、追加画面の順。DOMと見た目の順序を揃える。

## Elevation & Depth

影を使用しない。余白・罫線・紙面の色で階層を示す。ゲーム画面に装飾的な重ね合わせをしない。画像右下の制作ノートリンクのみ機能として重ねる。

## Shapes

直角を基本とし、カプセル型のタグ・丸い番号・大きな角丸パネルを使わない。作品画像は原寸の縦横比に合わせ、切り抜いて内容を失わない。

## Components

メニューは罫線で区切った文字リンク。作品サムネイルと見出しは詳細へ移動する。画像リンクには短く一意なアクセシブル名を付ける。制作情報は定義リスト。技術解説は課題・工夫・結果の順で表示する。未提供の技術解説・GitHubは準備中のまま保持する。

## Do's and Don'ts

- 作品名とゲーム画面を自己紹介より強く見せる。
- 技術力を数値や架空の実績で装飾しない。
- 自動スクロール・自動再生・フェードイン待ちを加えない。
- ページ内移動、目次、戻る操作をキーボードでも使えるようにする。
- 人数・期間・担当はデータから読み、レイアウトに埋め込まない。
- noindexと本人限定公開を保持する。
