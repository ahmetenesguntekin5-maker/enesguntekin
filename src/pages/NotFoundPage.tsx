import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="font-mono-tabular text-sm font-semibold text-blue-600 dark:text-violet-400">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
        Sayfa Bulunamadı
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Aradığınız bağlantı taşınmış veya mevcut değil. Ana sayfaya dönerek portföyü incelemeye
        devam edebilirsiniz.
      </p>
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-400"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Ana Sayfaya Dön</span>
      </button>
    </div>
  );
}
