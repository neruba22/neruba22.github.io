import imported from './imported.json';
import syncedRatings from './ratings.json';

export interface Project {
  slug: string; title: string; description: string; image: string; thumbnail?: string; animatedImage?: string;
  source: string; genre: string; status: '公開中' | '制作中';
  teamSize: number; duration: string; provisional: boolean;
  roles: string[]; technologies: string[]; github?: string;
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
  ratingUpdatedAt?: string;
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
    background: '3作目のunity1week参加作品です。前回の反省を活かし、ゲーム性のあるADVゲームを作りたいと考え、「もうひとつ」というお題から、「もうひとつの姿」となって部屋の証拠をごまかす脱出ゲーム風の作品を制作しました。',
    technicalOverview: '本作では、初めて設計から実装までの流れを意識して開発を行いました。UI要素を中心に遊ぶゲームのため、MVPを基本とした設計を採用し、会話部分にはOSSのFungusを利用しました。また、各要素の連携にはR3を使用することで、処理同士の依存を抑えながら効率的に実装しました。',
    reflection: 'その結果、開発途中で大きく手詰まりになることがほとんどなく、前作と比べてスムーズに開発を進めることができました。',
    recognition: 'unity1week総合評価：445作品中42位',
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
    background: '初めて制作し、一般公開したゲームジャム作品です。お題「あい」から氷（アイス）をモチーフに、ペンギンを陸地へ届けるパズルゲームを制作しました。初制作ながら、操作の気持ちよさやテンポなど、ユーザビリティを意識して取り組みました。',
    recognition: 'ゲームジャム総合評価：412作品中28位',
    technicalOverview: '初制作ながら、繰り返し遊んでも単調にならない手触りを意識しました。氷を壊した際のSEをランダム化して爽快感を保ち、背景では雪の結晶を動かして、パズルを考えている間も画面に変化が生まれるようにしています。また、クリア時にはSEと短い演出を入れ、達成感を伝えながらも次のステージまで長く待たせないテンポに調整しました。',
    developmentImages: [
      {src: '/images/icebreak-development.png', caption: '開発途中のゲーム画面'},
      {src: '/images/icebreak-parts.png', caption: 'パーツ形状の検討メモ'},
      {src: '/images/icebreak-flow.png', caption: 'ステージ遷移の構成図'},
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
