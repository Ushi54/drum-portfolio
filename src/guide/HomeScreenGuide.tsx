import { ArrowLeft, Ellipsis, House, Smartphone, SquarePlus, ToggleRight } from 'lucide-react';
import { apps } from '../data/apps';
import { UssyMark } from '../components/icons';

// 「うっしーのアプリを、iPhoneのアプリのように使う方法」のページ（/home-screen/）
// 2026-11-29 うっしーの依頼：Safariの「ホーム画面に追加」で、アドレスバーの出ない見た目で使えることを案内する

const steps = [
  {
    icon: Smartphone,
    title: 'Safariでアプリを開く',
    body: 'このページの下の「アプリを選ぶ」から、使いたいアプリを開きます。',
  },
  {
    icon: Ellipsis,
    title: '画面右下の「…」から「共有」を選ぶ',
    body: 'iOS 18以前のiPhoneでは、画面の下にある共有ボタン（四角から上向きの矢印が出たマーク）を押します。',
  },
  {
    icon: SquarePlus,
    title: '「ホーム画面に追加」を押す',
    body: '見つからない時は、メニューを上にスクロールしてください。',
  },
  {
    icon: ToggleRight,
    title: '「Webアプリとして開く」がオンなのを確かめて、「追加」を押す',
    body: 'iOS 18以前のiPhoneには、この項目はありません。そのまま「追加」を押してください。',
  },
  {
    icon: House,
    title: 'ホーム画面に増えたアイコンから開く',
    body: '次からは、このアイコンを押すだけで開けます。アドレスバーも検索バーも出ません。',
  },
];

// 画面の見本：左が Safari で開いた時、右がホーム画面から開いた時
const Phone = ({ safari, caption }: { safari: boolean; caption: string }) => (
  <figure className="flex flex-col items-center gap-3">
    <div className="relative h-[17rem] w-[8.5rem] overflow-hidden rounded-[1.6rem] border-[5px] border-[#141414] bg-[#0b0b0b] text-[#f2f2f2] shadow-sm sm:h-[19rem] sm:w-[9.5rem]">
      <div className="flex h-5 items-center justify-center">
        <span className="h-1.5 w-10 rounded-full bg-[#2a2a2a]" />
      </div>
      <div className="flex h-[calc(100%-1.25rem)] flex-col">
        <div className="grid flex-1 place-items-center">
          <div className="text-center">
            <p className="text-lg font-light tracking-[0.3em]">たまゆら</p>
            <span className="mt-3 inline-block rounded-full border border-[#5a5a5a] px-3 py-0.5 text-[10px] tracking-[0.2em]">始める</span>
          </div>
        </div>
        {safari && (
          <div className="mx-1.5 mb-2 rounded-xl bg-[#2a2a2a] px-2 py-1.5">
            <p className="truncate rounded-full bg-[#3a3a3a] px-2 py-1 text-center text-[9px] text-[#cfcfcf]">tamayura-theta.vercel.app</p>
            <div className="mt-1 flex justify-between px-1 text-[#cfcfcf]">
              <span className="text-[10px]">‹ ›</span>
              <Ellipsis className="size-3" aria-hidden />
            </div>
          </div>
        )}
      </div>
    </div>
    <figcaption className="text-center text-sm">{caption}</figcaption>
  </figure>
);

export const HomeScreenGuide = () => (
  <div className="zone-paper min-h-screen">
    <header className="border-b border-line/60">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="/#apps" className="inline-flex items-center gap-2 rounded-full px-2 py-1.5 text-sm hover:bg-panel">
          <ArrowLeft className="size-4" aria-hidden />
          うっしーのページへ戻る
        </a>
        <UssyMark className="size-8" />
      </div>
    </header>

    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-sm tracking-[0.2em] text-muted">HOW TO USE</p>
      <h1 className="mt-2 text-2xl leading-snug font-bold sm:text-3xl">
        うっしーのアプリを、
        <br />
        iPhoneのアプリのように使う方法
      </h1>
      <p className="mt-5 leading-loose">
        うっしーが作ったアプリは、ブラウザで開くWebアプリです。iPhoneのSafariで「ホーム画面に追加」をしておくと、次からはホーム画面のアイコンを押すだけで開けます。アドレスバーや検索バーが出ないので、App Storeから入れたアプリと同じような見た目で使えます。
      </p>
      <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-3">
        {['インストールも登録もいりません', 'お金はかかりません', '1分ほどでできます'].map((t) => (
          <li key={t} className="rounded-xl bg-panel px-4 py-3 text-center font-bold">
            {t}
          </li>
        ))}
      </ul>

      <section aria-labelledby="diff-title" className="mt-14">
        <h2 id="diff-title" className="text-xl font-bold">見た目のちがい</h2>
        <div className="mt-6 flex items-start justify-center gap-6 sm:gap-12">
          <Phone safari caption="Safariで開いた時" />
          <Phone safari={false} caption="ホーム画面から開いた時" />
        </div>
        <p className="mt-5 text-sm text-muted">右のように、画面いっぱいにアプリだけが表示されます。</p>
      </section>

      <section aria-labelledby="steps-title" className="mt-14">
        <h2 id="steps-title" className="text-xl font-bold">ホーム画面に追加する手順（iPhoneのSafari）</h2>
        <ol className="mt-6 grid gap-3">
          {steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-4 rounded-[1.25rem] bg-panel p-4 sm:p-5">
              <span className="grid size-11 place-items-center rounded-full bg-fg text-lg font-bold text-[var(--z-base)]">{i + 1}</span>
              <div>
                <p className="flex items-center gap-2 font-bold">
                  <step.icon className="size-5 shrink-0" aria-hidden />
                  {step.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="apps-title" className="mt-14">
        <h2 id="apps-title" className="text-xl font-bold">アプリを選ぶ</h2>
        <p className="mt-2 text-sm text-muted">押すとSafariでアプリが開きます。開いたら、上の手順2から進めてください。</p>
        <ul className="mt-5 grid gap-3">
          {apps
            .filter((app) => app.url)
            .map((app) => (
              <li key={app.title}>
                <a
                  href={app.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-[6.5rem_1fr] items-center gap-4 rounded-[1.25rem] bg-panel p-3 transition-colors hover:bg-raised sm:grid-cols-[8rem_1fr]"
                >
                  {app.thumbnail && <img src={app.thumbnail} alt="" loading="lazy" className="aspect-[1.91/1] w-full rounded-lg object-cover" />}
                  <div>
                    <p className="font-bold">{app.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{app.description}</p>
                  </div>
                </a>
              </li>
            ))}
        </ul>
      </section>

      <section aria-labelledby="notes-title" className="mt-14">
        <h2 id="notes-title" className="text-xl font-bold">知っておくと安心なこと</h2>
        <ul className="mt-4 grid gap-3 text-sm leading-relaxed">
          <li className="rounded-[1.25rem] border border-line p-4">
            <p className="font-bold">消したい時</p>
            <p className="mt-1 text-muted">ホーム画面のアイコンを長押しして、出てきたメニューから削除できます。ほかのアプリやデータには影響しません。</p>
          </li>
          <li className="rounded-[1.25rem] border border-line p-4">
            <p className="font-bold">Safariで開いた時と、保存される内容は別々です</p>
            <p className="mt-1 text-muted">タイマーの時間などの設定は、Safariで開いた時と、ホーム画面から開いた時とで、別々に保存されます。</p>
          </li>
          <li className="rounded-[1.25rem] border border-line p-4">
            <p className="font-bold">Androidの場合</p>
            <p className="mt-1 text-muted">Chromeでアプリを開き、右上の「︙」から「ホーム画面に追加」（「アプリをインストール」と出ることもあります）を選びます。</p>
          </li>
        </ul>
      </section>

      <p className="mt-14 text-center">
        <a href="/#apps" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-bold hover:bg-panel">
          <ArrowLeft className="size-4" aria-hidden />
          うっしーのページへ戻る
        </a>
      </p>
    </main>
  </div>
);
