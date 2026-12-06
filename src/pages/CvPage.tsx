import { useState } from 'react';
import {
  Download,
  FileText,
  Maximize2,
  Printer,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { LightboxModal } from '../components/LightboxModal';

interface CvPageProps {
  onNotify: (message: string) => void;
}

export function CvPage({ onNotify }: CvPageProps) {
  const [zoom, setZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleZoomIn = () => setZoom((z) => Math.min(180, z + 15));
  const handleZoomOut = () => setZoom((z) => Math.max(60, z - 15));
  const handleReset = () => setZoom(100);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header & Toolbar */}
      <div className="no-print flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
            Dijital Özgeçmiş
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Özgeçmiş (CV)
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {portfolioData.profile.fullName} — {portfolioData.cv.lastUpdatedNote}
          </p>
        </div>

        {/* Viewer Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Uzaklaştır"
              title="Uzaklaştır"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="font-mono-tabular min-w-[3.25rem] text-center text-xs font-semibold text-slate-700 dark:text-slate-200">
              %{zoom}
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Yakınlaştır"
              title="Yakınlaştır"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Sıfırla"
              title="Orijinal Boyut (%100)"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Tam Ekran</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Yazdır</span>
          </button>

          <a
            href={portfolioData.cv.imageUrl}
            download={portfolioData.cv.imageFileName}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CV&apos;yi İndir</span>
          </a>
        </div>
      </div>

      {/* Original CV Image Viewer preserving aspect ratio */}
      <div className="mt-8 overflow-auto rounded-2xl border border-slate-200/90 bg-slate-100/80 p-4 sm:p-8 dark:border-slate-800 dark:bg-slate-950/70 print-only-cv">
        <div className="mx-auto flex justify-center">
          <img
            src={portfolioData.cv.imageUrl}
            alt="Ahmet Enes Güntekin Özgeçmiş (CV)"
            referrerPolicy="no-referrer"
            style={{ width: `${zoom}%`, maxWidth: 'none' }}
            className="h-auto max-w-full rounded-lg bg-white shadow-xl transition-[width] duration-200 sm:max-w-[780px]"
          />
        </div>
      </div>

      {/* Optional PDF Slot */}
      <div className="no-print mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-violet-500/15 dark:text-violet-300">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
              PDF Formatında Özgeçmiş Alanı
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {portfolioData.cv.pdfUrl
                ? 'PDF formatındaki özgeçmiş indirilmeye hazır.'
                : 'İleride PDF CV eklendiğinde public/documents/cv.pdf üzerinden doğrudan indirilebilir.'}
            </p>
          </div>
        </div>

        {portfolioData.cv.pdfUrl ? (
          <a
            href={portfolioData.cv.pdfUrl}
            download={portfolioData.cv.pdfFileName}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Download className="h-3.5 w-3.5" />
            <span>PDF İndir</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              onNotify(
                'PDF dosyası henüz eklenmedi. public/documents/cv.pdf dosyasını ekleyip src/data/portfolio.ts içinden tanımlayabilirsiniz.'
              )
            }
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
          >
            <span>PDF Henüz Eklenmedi</span>
          </button>
        )}
      </div>

      <LightboxModal
        isOpen={isFullscreen}
        onClose={() => setIsFullscreen(false)}
        title="Ahmet Enes Güntekin — Özgeçmiş (CV)"
        subtitle="Orijinal Tam Boyutlu Görünüm"
        imageUrl={portfolioData.cv.imageUrl}
        downloadUrl={portfolioData.cv.imageUrl}
        downloadFileName={portfolioData.cv.imageFileName}
      />
    </div>
  );
}
