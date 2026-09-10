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

既存作品は `projectOverrides` にslugごとの上書きを追加できます。新作は `additionalProjects` に1件追加すれば一覧・詳細ページが自動生成されます。画像は `public/images/` に保存してください。

`src/data/imported.json` は公開ページの元情報・画像出典の記録です。元ページの文章には更新履歴やネタバレがあるため、本文には要約を使用しています。

### unityroomのサムネイル更新

`node scripts/sync-thumbnails.mjs` で登録済みunityroom作品の公開サムネイルを再取得します。自分で書いた説明・担当・技術解説は上書きしません。常時API連携ではなく、更新時に画像を取り込み直す方式です。新しいunityroom作品は `imported.json` に出典とslug、`projects.ts` に概要を追加するか、従来どおり `additionalProjects` に追加してください。

GIFは元の動きを保持し、停止用の静止WebPも生成します。`animatedImage` がGIF、`thumbnail` が停止中の画像、`image` がその他のメイン画像です。全GIFの停止・再生ボタンがあり、OSの「動きを減らす」設定では初期状態を静止画にします。JavaScript無効時も静止画で閲覧できます。再生はGIFの最初から再開します。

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

`DESIGN.md` に配色・文字・余白・部品を記録しています。白と茶色を基調に、淡い黄緑・黄色・水色を使用。旧レイアウトを廃止し、水平ナビゲーションと作品ギャラリーに再構築しました。PCは3列、中間幅は2列、スマートフォンは1列。作品GIF以外の装飾アニメーションや架空の実績は使用していません。
