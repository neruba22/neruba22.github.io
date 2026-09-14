import imported from './imported.json';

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
  ratings?: {label: string; score: number}[];
  ratingCount?: number;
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
  s3cr3t_d0r460n: { image: '/images/secret-title.png', screenshots: ['/images/secret-title.png'] },
  icebreak22: {
    teamSize: 2,
    duration: '3日',
    provisional: false,
    background: '初めて制作し、一般公開したゲームジャム作品です。お題「あい」から氷（アイス）をモチーフに、ペンギンを陸地へ届けるパズルゲームを制作しました。初制作ながら、操作の気持ちよさやテンポなど、ユーザビリティを意識して取り組みました。',
    recognition: 'ゲームジャム総合評価：412作品中28位',
    technicalOverview: '初制作ながら、繰り返し遊んでも単調にならない手触りを意識しました。氷を壊した際のSEをランダム化して爽快感を保ち、背景では雪の結晶を動かして、パズルを考えている間も画面に変化が生まれるようにしています。また、クリア時にはSEと短い演出を入れ、達成感を伝えながらも次のステージまで長く待たせないテンポに調整しました。',
    ratings: [
      {label: '楽しさ', score: 4.189},
      {label: '絵作り', score: 4.456},
      {label: 'サウンド', score: 4.133},
      {label: '操作性', score: 3.989},
      {label: '雰囲気', score: 4.378},
      {label: '斬新さ', score: 3.844},
    ],
    ratingCount: 90,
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
} as Project)), ...additionalProjects];
export const featured = projects.find(p => p.slug === 's3cr3t_d0r460n')!;
export const inProgress = projects.find(p => p.slug === 'summer')!;
