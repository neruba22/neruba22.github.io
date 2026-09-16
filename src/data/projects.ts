import imported from './imported.json';
import syncedRatings from './ratings.json';

export interface Project {
  slug: string; title: string; description: string; image: string; thumbnail?: string; animatedImage?: string;
  source: string; genre: string; status: '公開中' | '制作中';
  teamSize: number; duration: string; provisional: boolean;
  roles: string[]; technologies: string[]; github?: string;
  codeVisibilityNote?: string;
  technicalNotes: { title: string; problem: string; solution: string; result: string }[];
  screenshots: string[];
  background?: string;
  recognition?: string;
  developmentImages?: {src: string; caption: string}[];
  technicalOverview?: string;
  roleOverview?: string;
  reflection?: string;
  collaborationOverview?: string;
  ratings?: {label: string; score: number}[];
  ratingCount?: number;
  viewCount?: number;
  ratingUpdatedAt?: string;
  externalCoverage?: {
    label: string;
    summary: string;
    links: {title: string; url: string; youtubeId?: string}[];
  }[];
}
// 作品追加はこの配列に1件追加するだけ。詳細ページ・一覧が自動生成されます。
// 人数・期間は依頼に基づく仮値です。確認後 provisional を false にしてください。
const summaries: Record<string, [string, string]> = {
  s3cr3t_d0r460n: ['探索アドベンチャー', 'クラスメイト・ティアの部屋を調べ、隠された秘密に近づく探索アドベンチャー。見つけたアイテムの組み合わせによって、10種類のエンディングへ分岐します。'],
  rgb_white_hacker: ['パズル / アドベンチャー', 'ハッキングされた少女型アンドロイド「こね」を救うゲーム。オペレーターとして正しいワクチンを見極め、人格OSへの侵食に対処します。'],
  ntr_succubus: ['パズル / アドベンチャー', '勇者パーティに潜り込んだサキュバスが主人公。パズルを解き、仲間たちを一人ずつ味方にしていくアドベンチャーです。'],
  melt: ['アドベンチャー', '少しわがままな女の子とのやり取りを楽しむゲーム。選択や行動により、3種類のエンディングへ分岐します。'],
  library_ghost: ['アドベンチャー', '司書ミリィがお化けたちの記憶を引き出すアドベンチャー。手がかりへの回答によって物語が分岐します。'],
  icebreak22: ['パズル', 'ペンギンを陸地へ届ける、全15ステージのパズルゲームです。'],
  ozyousama: ['カジュアル', '気まぐれなおじょうさまの要求を聞き、欲しがるアイテムを集めるゲーム。途中で変わる要求に応えていきます。'],
  'hide-evidence': ['カジュアル', 'ご主人の帰宅まで残り100秒。人間の姿で留守番していたソマが、遊んだ証拠を急いで隠すゲームです。'],
  summer: ['マルチエンディングADV', 'ドラゴンの女の子・ティアと過ごす、夏休み最後の3日間。彼女の行動をサポートしながら、選択によって変わる物語をたどります。'],
};
// 例: s3cr3t_d0r460n: { teamSize: 3, duration: '4日', provisional: false }
export const projectOverrides: Record<string, Partial<Project>> = {
  rgb_white_hacker: {
    teamSize: 6,
    duration: '7日間',
    provisional: false,
    roles: ['企画全般', 'アニメーション', 'エンジニア補助'],
    background: '5作目のunity1week参加作品です。制作時間を十分に確保できなかったため、今回は企画・エンジニア補助・アニメーションを担当しました。お題「しろ」から、「赤・青・緑を混ぜて白を作る」という発想をもとに、色の組み合わせを覚えて回答する短期記憶ゲームを制作しました。',
    roleOverview: 'エンジニア補助では、自作ライブラリをチーム内に共有し、汎用的な処理の実装を担当しました。また、メインエンジニアがWeb開発を中心に経験していたため、ゲーム開発における設計方針や実装方法についても共有しながら開発を進めました。',
    technicalOverview: '企画では「第三者に紹介・拡散してもらえるゲーム」を意識しました。YouTubeやXで偶然目にした際に興味を持てるか、ゲームの仕組みだけでも続きを見たくなるかを考え、「プレイヤーがミスをすると少女の人格が消失する」というコンセプトを考案しました。さらに、プレイ中に長く表示されるキャラクター画面のクオリティを高めるため、Spineを使用したアニメーション制作も担当しました。',
    reflection: '限られた制作期間の中で、企画・実装支援・ビジュアルの複数領域から作品の完成度向上に貢献しました。',
    recognition: 'unity1week総合評価：600作品中44位',
    codeVisibilityNote: '担当範囲に他メンバーの実装が含まれるため、ソースコードは非公開です。',
    externalCoverage: [
      {
        label: 'プレイ・実況',
        summary: '実況動画が約7万回再生されています。unityroomの閲覧数は、下の評価欄に最新取得値を掲載しています。',
        links: [
          {title: 'けんぼーさんの実況動画', url: 'https://youtu.be/uimxXZbo110', youtubeId: 'uimxXZbo110'},
        ],
      },
      {
        label: '第三者レビュー',
        summary: 'ゲーム内容とプレイ体験を紹介する感想記事が公開されています。',
        links: [{title: 'noteのプレイ感想記事', url: 'https://note.com/kanon220309/n/n41366c9f621b'}],
      },
    ],
    developmentImages: [
      {src: '/images/rgb-question-data.png', caption: '出題内容と正解条件を管理するデータ表'},
      {src: '/images/rgb-design-notes.png', caption: 'ゲーム体験・UI・改善方針を整理した企画メモ'},
    ],
  },
  ntr_succubus: {
    teamSize: 3,
    duration: '7日',
    provisional: false,
    roles: ['エンジニア', 'シナリオ'],
    technologies: ['Unity', 'C#', 'R3', 'UniTask', 'UIEffect', 'DOTween Pro'],
    github: 'https://github.com/neruba22/NeruGameScripts/tree/main/NTRSuccubus',
    background: '4作目のunity1week参加作品です。お題「うら」から、「パーティをうらぎらせる」をテーマにしたパズルADVを制作しました。当初はADVのみで制作を進めていましたが、アート担当から「何か遊べる要素が欲しい」という意見があり、制作途中からパズル要素を追加しました。',
    roleOverview: 'エンジニアとシナリオを担当しました。限られた制作期間の中で、追加したパズルが既存のADV部分と自然につながるようゲーム構成を見直し、制作途中の仕様変更に対応しました。',
    technicalOverview: 'この作品からゲーム全体の設計を自分で行い、実装には生成AIを全面的に活用しています。ただし、AIに実装を任せきるのではなく、事前にクラス構成や責務、依存関係を整理したうえで実装を進めました。',
    reflection: '生成されたコードについても実装単位でレビューを行い、処理の意図や依存関係を自分で追える状態を維持しています。AIを実装速度を高めるための手段として活用しつつ、設計やコード品質については自分で判断できる開発方法を意識しました。',
    externalCoverage: [
      {
        label: '実況動画',
        summary: 'けんぼーさんの実況動画が約59万回再生されています。',
        links: [{title: 'けんぼーさんの実況動画', url: 'https://www.youtube.com/watch?v=1VHGVmvJ1uE', youtubeId: '1VHGVmvJ1uE'}],
      },
    ],
    developmentImages: [
      {src: '/images/ntr-puzzle-flow-early.png', caption: 'パズルの基本ルールと序盤ターンの検討資料'},
      {src: '/images/ntr-puzzle-flow-late.png', caption: '感染が広がる後半ターンの検討資料'},
      {src: '/images/ntr-puzzle-concept.png', caption: '攻撃と感染のルールを整理した初期案'},
    ],
  },
  melt: {
    teamSize: 3,
    duration: '3日',
    provisional: false,
    roles: ['エンジニア'],
    technologies: ['Unity', 'C#', 'R3', 'UniTask', 'UIEffect', 'DOTween Pro'],
    github: 'https://github.com/neruba22/NeruGameScripts/tree/main/SystemMelt',
    background: '週末ゲームジャムで制作した作品です。お題「増えると減る」から、「ウィンドウが増えるので、×ボタンを押して減らしていく」というゲームを制作しました。',
    technicalOverview: 'アニメーション制作では、アート担当が動きの時間や完成イメージを共有しやすいよう、GIF形式で素材を納品していました。そこで、GIFからUnity上で使用するAnimator・AnimationClipを生成できる拡張ツールを作成し、素材の組み込み作業を効率化しました。ツールは他作品でも利用できるよう、汎用的に使用できる形で実装しています。',
    reflection: 'また、作品のテーマに合わせてポストプロセスを使用し、古いPCモニターを思わせる画面表現を実装しました。ゲームの仕組みだけでなく、画面全体から作品の雰囲気が伝わるよう演出面にも取り組みました。',
    developmentImages: [
      {src: '/images/melt-development.png', caption: '古いPCモニターをイメージした画面表現の開発途中画像'},
    ],
  },
  s3cr3t_d0r460n: {
    image: '/images/secret-title.png',
    screenshots: ['/images/secret-title.png'],
    teamSize: 3,
    duration: '4日間',
    provisional: false,
    roles: ['プログラム', 'シナリオ'],
    technologies: ['Unity', 'C#', 'UIEffect', 'R3', 'UniTask', 'Fungus'],
    background: '週末＋休日の4日間でゲームを制作するゲームジャムで開発した作品です。「○○してはいけない」というお題から、「秘密がバレてはいけない」少女の秘密を暴いていくゲームを制作しました。',
    roleOverview: '本作ではプログラムに加えてシナリオも担当しました。サブストーリーでは少女のかわいらしい一面を描きつつ、メインストーリーでは現代にも根強く残る「差別」をテーマとして扱っています。一方、4日間という限られた制作期間では十分に描き切れなかった部分もあり、続編ではこのテーマをより深く掘り下げてシナリオを制作しています。',
    technicalOverview: 'プログラム面では、過去作『急いで証拠隠さなきゃ！』で実装したコードを再利用することで、開発時間を短縮しました。この経験から、過去に書いたコードを資産として再利用できるように設計することを意識するようになりました。',
    reflection: '本作で実装したパネル開閉機能やXへの投稿機能などは、他のプロジェクトでも利用できるようコンポーネント単位で切り出してライブラリ化しており、必要なときにすぐ導入できる状態にしています。',
    recognition: '本作に関連するYouTube動画の合計再生数：50万回以上',
    codeVisibilityNote: '製品化を予定しているため、ソースコードは非公開です。',
    externalCoverage: [
      {
        label: '実況動画',
        summary: '複数の実況動画が公開され、合計再生数は50万回を超えています。',
        links: [
          {title: 'ピロさん（約32万回）', url: 'https://www.youtube.com/watch?v=SFDfv7TFvAk', youtubeId: 'SFDfv7TFvAk'},
          {title: 'けんぼーさん（約12万回）', url: 'https://youtu.be/hVqN8nRbnd0', youtubeId: 'hVqN8nRbnd0'},
          {title: 'ホワイトさん（約9万回）', url: 'https://youtu.be/GBKDzF_sPP8', youtubeId: 'GBKDzF_sPP8'},
        ],
      },
      {
        label: '攻略情報',
        summary: '第三者による全10ENDの攻略チャートと、個人ブログの全END攻略記事が作成されています。',
        links: [
          {title: 'Gamerch攻略ページ', url: 'https://gamerch.com/biim/965743'},
          {title: '個人ブログの攻略記事', url: 'https://turaturablog.blogspot.com/2026/03/Secret-Dra.kouryaku.html'},
        ],
      },
      {
        label: 'ユーザー発信',
        summary: '作品を扱ったPixiv百科事典の記事が作成されています。',
        links: [{title: 'Pixiv百科事典', url: 'https://dic.pixiv.net/a/%E7%A7%98%E5%AF%86%E3%82%92%E3%81%95%E3%81%8C%E3%81%95%E3%81%AA%E3%81%84%E3%81%A7%21'}],
      },
    ],
    developmentImages: [
      {src: '/images/secret-story-board.png', caption: 'ゲーム企画・シナリオ構成の検討ボード'},
      {src: '/images/secret-opening-rough.png', caption: 'オープニング画面のラフ'},
    ],
  },
  library_ghost: {
    teamSize: 5,
    duration: '10日',
    provisional: false,
    roles: ['プログラム', 'アニメーション'],
    github: 'https://github.com/neruba22/NeruGameScripts/tree/main/LibraryGhost',
    background: '2作目のunity1week参加作品です。以前からADVゲームを作りたいと考えており、「ひく」というお題から「会話を通して記憶を引き出す」ゲームを制作しました。',
    technicalOverview: 'ADVゲームの制作は初めてだったため、セリフの表示や管理を行う会話システムを一から実装しました。一方で、シナリオ制作に想定以上の時間がかかったことに加え、途中の仕様変更にも大きな修正が必要となり、開発時間が膨らみました。',
    reflection: '開発規模を大きくしすぎたことと、既存の仕組みを活用せずADV用の会話システムを自作したことが反省点です。この経験から、実装前に必要な機能と変更の可能性を整理し、設計を行ってから開発に入ることの重要性を学びました。',
    recognition: 'unity1week総合評価：364作品中38位',
    developmentImages: [
      {src: '/images/library-dialogue-rough.png', caption: '会話画面のラフ'},
      {src: '/images/library-memory-concept.png', caption: '記憶復元パートの構成案'},
      {src: '/images/library-character-plan.png', caption: 'キャラクター設定・シナリオ検討資料'},
      {src: '/images/library-bookshelf-animation.png', caption: '本棚アニメーションのラフ'},
    ],
  },
  'hide-evidence': {
    teamSize: 3,
    duration: '6日',
    provisional: false,
    roles: ['プログラム'],
    technologies: ['Unity', 'C#', 'Fungus', 'R3'],
    github: 'https://github.com/neruba22/NeruGameScripts/tree/main/HideEvidence',
    background: '3作目のunity1week参加作品です。前回の反省を活かし、ゲーム性のあるADVゲームを作りたいと考え、「もうひとつ」というお題から、「もうひとつの姿」となって部屋の証拠をごまかす脱出ゲーム風の作品を制作しました。',
    technicalOverview: '本作では、初めて設計から実装までの流れを意識して開発を行いました。UI要素を中心に遊ぶゲームのため、MVPを基本とした設計を採用し、会話部分にはOSSのFungusを利用しました。また、各要素の連携にはR3を使用することで、処理同士の依存を抑えながら効率的に実装しました。',
    reflection: 'その結果、開発途中で大きく手詰まりになることがほとんどなく、前作と比べてスムーズに開発を進めることができました。',
    recognition: 'unity1week総合評価：445作品中42位',
    externalCoverage: [
      {
        label: '攻略情報',
        summary: '第三者による、100秒以内での進行をまとめた詳細な攻略チャートが作成されています。',
        links: [{title: 'Gamerch攻略ページ', url: 'https://gamerch.com/biim/956790'}],
      },
    ],
    developmentImages: [
      {src: '/images/hide-evidence-mvp-design.png', caption: 'MVPを基本とした設計図'},
      {src: '/images/hide-evidence-gimmick-list.png', caption: '証拠ギミックの仕様表'},
      {src: '/images/hide-evidence-art-rough.png', caption: 'キャットタワーと背景のラフ'},
    ],
  },
  ozyousama: {
    teamSize: 3,
    duration: '2日',
    provisional: false,
    roles: ['プログラム'],
    technologies: ['Unity', 'C#', 'R3', 'UniTask', 'UIEffect', 'LitMotion'],
    github: 'https://github.com/neruba22/NeruGameScripts/tree/main/Ozyousama',
    background: '2日間のゲームジャムで制作した作品です。「世界の中心はあなた」というお題から、わがままなお嬢さまの要求に応えていくミニゲームを制作しました。',
    collaborationOverview: '初めて友人以外のメンバーとチーム開発を行いました。テキストを中心としたコミュニケーションだったため、少しでも進捗があれば動画を共有するなど、こまめな報告・連絡・相談を意識して開発を進めました。',
    technicalOverview: '本作ではOSSのUIEffectを初めて導入し、画面演出を強化しました。また、これまでアニメーションには主にDOTween Proを使用していましたが、軽量なアニメーションライブラリであるLitMotionを知り、本作で初めて採用しました。そのほか、R3とUniTaskを使用しています。',
    reflection: 'ミニゲームの制作も初めてだったため、テンポの良さを特に意識しました。冗長な演出を減らし、操作から結果表示までを短くすることで、繰り返し遊んでもストレスを感じにくいゲーム体験を目指しました。',
    developmentImages: [
      {src: '/images/ozyousama-screen-flow.png', caption: '画面遷移の初期ラフ'},
      {src: '/images/ozyousama-gameplay-progress.png', caption: '開発途中のゲーム画面'},
      {src: '/images/ozyousama-title-progress.png', caption: '開発途中のタイトル画面'},
    ],
  },
  icebreak22: {
    teamSize: 2,
    duration: '3日',
    provisional: false,
    github: 'https://github.com/neruba22/NeruGameScripts/tree/main/IceBreak',
    background: '初めて制作し、一般公開したゲームジャム作品です。お題「あい」から氷（アイス）をモチーフに、ペンギンを陸地へ届けるパズルゲームを制作しました。初制作ながら、操作の気持ちよさやテンポなど、ユーザビリティを意識して取り組みました。',
    recognition: 'ゲームジャム総合評価：412作品中28位',
    technicalOverview: '初制作ながら、繰り返し遊んでも単調にならない手触りを意識しました。氷を壊した際のSEをランダム化して爽快感を保ち、背景では雪の結晶を動かして、パズルを考えている間も画面に変化が生まれるようにしています。また、クリア時にはSEと短い演出を入れ、達成感を伝えながらも次のステージまで長く待たせないテンポに調整しました。',
    developmentImages: [
      {src: '/images/icebreak-development.png', caption: '開発途中のゲーム画面'},
      {src: '/images/icebreak-parts.png', caption: 'パーツ形状の検討メモ'},
      {src: '/images/icebreak-flow.png', caption: 'ステージ遷移の構成図'},
    ],
  },
  summer: {
    teamSize: 3,
    duration: '7か月',
    provisional: false,
    roles: ['プログラム', 'シナリオ'],
    technologies: ['Unity', 'C#', 'Naninovel', 'R3', 'UniTask', 'UIEffect', 'DOTween Pro'],
    codeVisibilityNote: '製品化を予定しているため、ソースコードは非公開です。',
    roleOverview: 'プログラムとシナリオを担当しています。',
    technicalOverview: 'セーブ・ロードやバックログなど、ノベルゲーム制作に必要な機能を豊富に備えたNaninovelを用いて制作しています。基本的なADV機能はNaninovelを活用しつつ、作品固有の演出や機能については独自に拡張しています。例えば、Naninovelのカスタムコマンドを実装し、シナリオ上からカメラのパン・ティルトを制御できる機能を追加しました。既存フレームワークをそのまま利用するだけでなく、作品の要件に合わせて拡張しながら開発しています。',
    externalCoverage: [
      {
        label: 'メディア掲載',
        summary: 'Steamストア公開やイベント出展について、複数のゲームメディアで紹介されています。',
        links: [
          {title: 'Game*Spark 単独記事', url: 'https://www.gamespark.jp/article/2026/05/05/166043.html'},
          {title: '電ファミニコゲーマー', url: 'https://news.denfaminicogamer.jp/news/2605042b'},
          {title: 'gamebiz 単独記事', url: 'https://gamebiz.jp/news/425377'},
          {title: '4Gamer イベントレポート', url: 'https://www.4gamer.net/games/991/G999110/20260513037/'},
        ],
      },
      {
        label: '選出・ランキング',
        summary: 'Game*Spark「今週のインディー3選」に選出。gamebiz週間アクセスランキングで3位を記録しました。',
        links: [
          {title: 'Game*Spark 今週のインディー3選', url: 'https://www.gamespark.jp/article/2026/05/17/166523.html'},
          {title: 'gamebiz週間アクセスランキング', url: 'https://gamebiz.jp/news/425563'},
        ],
      },
    ],
  },
};
export const additionalProjects: Project[] = [];
export const projects: Project[] = [...imported.map(item => ({
  slug: item.slug, title: item.title, image: item.image.replace(/\.gif$/i, '.webp'), source: item.source,
  thumbnail: item.image.replace(/\.gif$/i, '.webp'), animatedImage: /\.gif$/i.test(item.image) ? item.image : undefined,
  genre: summaries[item.slug][0], description: summaries[item.slug][1],
  status: item.slug === 'summer' ? '制作中' : '公開中',
  teamSize: 3, duration: '1週間', provisional: true,
  roles: item.slug === 's3cr3t_d0r460n' ? ['プログラム全般', 'シナリオ'] : item.slug === 'summer' ? ['プログラム', 'シナリオ'] : ['プログラム'],
  technologies: ['Unity', 'C#'], github: undefined, technicalNotes: [],
  screenshots: item.screenshots ?? [],
  ...projectOverrides[item.slug],
  ...((syncedRatings as Record<string, Partial<Project>>)[item.slug] ?? {}),
} as Project)), ...additionalProjects];
export const featured = projects.find(p => p.slug === 's3cr3t_d0r460n')!;
export const inProgress = projects.find(p => p.slug === 'summer')!;
