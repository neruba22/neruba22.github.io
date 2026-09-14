# ねるばのゲーム制作ポートフォリオ

Astro + TypeScript の静的サイト。トップと9作品の詳細を生成します。

## 開発

Node.js 22.19以降を推奨します。

```sh
npm install
npm run dev
npm run build
```

## 作品情報の編集

`src/data/projects.ts` に表示用の作品情報を分離しています。

- `teamSize` / `duration`：人数・期間。現在は依頼に基づく3人・1週間の仮値。
- `provisional`：人数・期間の確認が済んだら `false` に変更。
- `roles`：自分の担当。チーム全体の成果と区別してください。
- `technologies`：その作品で使用した技術。
- `github`：公開リポジトリのHTTPS URL。未設定時は公開準備中と表示。
- `technicalNotes`：`title`, `problem`, `solution`, `result` を持つ配列。「課題・実装・結果」として表示。
- `screenshots`：`public` を起点とする画像パスの配列。
- `background` / `recognition`：制作背景・作品評価。アイスブレイクと司書ミリィの内容は本人提供。
- `technicalOverview`：箇条書きにせず掲載する技術説明の本文。
- `reflection`：制作上の反省と、次の開発に活かす学びをまとめた本文。
- `ratings` / `ratingCount` / `ratingUpdatedAt`：unityroom公開ページから取得した6項目評価・評価件数・取得日。`src/data/ratings.json` に自動生成します。
- `developmentImages`：`src`・`caption`を持つ開発資料。小さな一覧から原寸画像を開けます。

既存作品は `projectOverrides` にslugごとの上書きを追加できます。新作は `additionalProjects` に1件追加すれば一覧・詳細ページが自動生成されます。画像は `public/images/` に保存してください。

`src/data/imported.json` は公開ページの元情報・画像出典の記録です。元ページの文章には更新履歴やネタバレがあるため、本文には要約を使用しています。

### unityroomのサムネイル更新

`npm run sync:unityroom` で登録済みunityroom作品の公開サムネイルと6項目評価を再取得します。ビルド時にも自動実行されます。自分で書いた説明・担当・技術解説は上書きしません。常時API連携ではなく、更新・公開時点の値を保存する方式です。新しいunityroom作品は `imported.json` に出典とslug、`projects.ts` に概要を追加するか、従来どおり `additionalProjects` に追加してください。

GIFは元の動きを保持します。`animatedImage` がGIF、`thumbnail` が静止代替画像、`image` がその他のメイン画像です。ON/OFFボタンはありません。OSの「動きを減らす」設定ではHTMLのpicture要素で静止WebPを表示します。JavaScriptは不要です。

## 内容の確認事項

- すべてチーム制作。代表作品はプログラム全般・シナリオ、Steam作品はプログラム・シナリオ（本人申告）。
- 他作品のプログラム担当はTeamUpの掲載情報および本人のUnity/C#制作活動をもとに初期設定。詳細な担当範囲は応募前に確認してください。
- 技術的な工夫とGitHub URLは未提供なので、内容を作らず準備中にしています。
- TeamUpは作品ごとに制作日数が異なります。指定どおり仮値を優先しています。
- 添付キャラクターヘッダーは配色の参考として使用。画像自体やキャラクター名はサイトに掲載していません。

## 検索避け・公開

全ページの `noindex, nofollow` と `_headers` の `X-Robots-Tag` を設定済み。`robots.txt` はnoindexを検索エンジンが読めるようクロールを許可します。noindexは閲覧制限ではありません。

初回はSitesの所有者限定公開です。応募先へ共有する際はサイトの閲覧範囲を設定してください。全員に公開した場合はURLを知る人が閲覧できます。

## デザイン方針

`DESIGN.md` に配色・文字・余白・部品を記録しています。白と茶色を基調とし、黄色・水色の帯は廃止。簡潔なプロフィールの下に、代表作品も含めた全作品を同サイズで並べます。PC最大6列、中間幅は5〜3列、スマートフォンは2列。概要や技術説明は詳細ページにまとめ、一覧は作品名・担当・制作中表示に絞っています。
