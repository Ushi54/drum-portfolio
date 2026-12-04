export type App = {
  title: string;
  description: string;
  url: string | null; // null は準備中
  thumbnail: string | null;
};

export const apps: App[] = [
  {
    title: 'ボカロイマ',
    description: 'いまの気分と時代を選ぶと、まだ知らないボカロ曲を1曲紹介します。歌っているボーカロイドの色で、画面が光ります。',
    url: 'https://vocaloima.vercel.app',
    thumbnail: '/projects/vocaloima/og-image.png',
  },
  {
    title: 'たまゆら',
    description: 'いくつかの質問に答えると、いまの気分に合う、まだ知らない一曲を紹介します。ジャケットを押すと試聴できます。',
    url: 'https://tamayura-theta.vercel.app',
    thumbnail: '/projects/tamayura/og-image.png',
  },
  {
    title: 'Visual Pomodoro',
    description: '残り時間が目で見て分かる、集中のためのシンプルなタイマー。',
    url: 'https://pomodoro-timer-teal-one.vercel.app',
    thumbnail: '/projects/pomodoro/og-image.png',
  },
  {
    title: 'ACCEL',
    description: 'テンポが自動で上がっていく、ドラマーのためのメトロノーム。変拍子とポリリズムにも対応しています。',
    url: 'https://accel-tempo.vercel.app',
    thumbnail: '/projects/accel/og-image.png',
  },
];
