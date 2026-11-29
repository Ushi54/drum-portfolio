import { apps } from '../data/apps';
import { ChevronRight, Smartphone } from 'lucide-react';
import { SideColumn } from './Side';

// 「ドラムのほかの活動」の右側：作ったアプリ
export const Apps = () => (
  <SideColumn id="apps" title="つくったアプリ" lead="自分の練習や作業で欲しくなったものを作っています。">
    <div className="grid gap-4">
      {apps.map((app) => {
        const body = (
          <>
            <div className="aspect-[1.91/1] overflow-hidden rounded-xl bg-raised">
              {app.thumbnail ? (
                <img src={app.thumbnail} alt="" loading="lazy" className="size-full object-cover" />
              ) : (
                <div className="grid size-full place-items-center text-muted">準備中</div>
              )}
            </div>
            <h4 className="mt-4 text-lg font-bold">{app.title}</h4>
            <p className="mt-1 text-sm text-muted">{app.description}</p>
            <span className="mt-3 inline-block text-sm font-bold">
              {app.url ? '開いて使う' : '公開まで少しお待ちください'}
            </span>
          </>
        );
        return app.url ? (
          <a
            key={app.title}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[1.5rem] bg-panel p-4 transition-colors hover:bg-raised sm:p-5"
          >
            {body}
          </a>
        ) : (
          <div key={app.title} className="rounded-[1.5rem] border-2 border-dashed border-line p-4 sm:p-5">
            {body}
          </div>
        );
      })}
    </div>
    {/* 2026-11-29 追加：ホーム画面に追加して、アプリのように使う方法のページへ */}
    <a
      href="/home-screen/"
      className="mt-4 flex items-center gap-4 rounded-[1.5rem] border border-line p-4 transition-colors hover:bg-panel sm:p-5"
    >
      <Smartphone className="size-7 shrink-0" aria-hidden />
      <span className="flex-1">
        <span className="block font-bold">iPhoneのアプリのように使う方法</span>
        <span className="mt-0.5 block text-sm text-muted">ホーム画面に追加すると、アドレスバーの出ない画面で使えます。</span>
      </span>
      <ChevronRight className="size-5 shrink-0" aria-hidden />
    </a>
  </SideColumn>
);
