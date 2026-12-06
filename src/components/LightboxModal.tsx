import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, X } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  imageUrl: string | null;
  downloadUrl?: string | null;
  downloadFileName?: string;
}

export function LightboxModal({
  isOpen,
  onClose,
  title,
  subtitle,
  imageUrl,
  downloadUrl,
  downloadFileName,
}: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200/20 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div className="min-w-0">
                <h3 className="truncate font-display text-base font-semibold text-slate-950 dark:text-white">
                  {title}
                </h3>
                {subtitle && (
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {subtitle}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {downloadUrl && (
                  <a
                    href={downloadUrl}
                    download={downloadFileName || true}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <Download className="h-4 w-4" />
                    <span>İndir</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Kapat"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-slate-50 p-4 sm:p-6 dark:bg-[#05070E]">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[72vh] w-auto rounded-xl object-contain shadow-md"
                />
              ) : (
                <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/60">
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Belge Görseli Henüz Yüklenmedi
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Bu alana ait orijinal belge veya diploma görselini ilgili{' '}
                    <span className="font-mono-tabular text-xs text-blue-600 dark:text-violet-400">
                      public/images/
                    </span>{' '}
                    klasörüne ekleyip <span className="font-mono-tabular text-xs">src/data/portfolio.ts</span> üzerinden tanımlayabilirsiniz.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
