import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Download, Eye, FileCheck2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { CertificateItem } from '../types/portfolio';
import { LightboxModal } from '../components/LightboxModal';

interface CertificatesPageProps {
  onNotify: (message: string) => void;
}

export function CertificatesPage({ onNotify }: CertificatesPageProps) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
          Eğitim ve Belgeler
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Sertifikalarım
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Dil ve yazılım alanlarında tamamladığım sertifika programları.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {portfolioData.certificates.map((cert, index) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60"
          >
            <div>
              {/* Certificate visual / placeholder slot */}
              {cert.imageUrl ? (
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                >
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              ) : (
                <div className="flex h-52 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/90 p-5 text-center dark:border-slate-700 dark:bg-slate-950/60">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-violet-500/15 dark:text-violet-300">
                    <Award className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Sertifika Fotoğrafı Alanı
                  </p>
                  <p className="mt-1 max-w-xs text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    Belge görseli{' '}
                    <span className="font-mono-tabular">public/images/certificates/</span> klasörüne
                    eklendiğinde burada görüntülenecektir.
                  </p>
                </div>
              )}

              <div className="mt-5">
                <p className="text-xs font-medium text-blue-600 dark:text-violet-400">
                  Kurum: {cert.issuer}
                </p>
                <h2 className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white">
                  {cert.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cert.description}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-400"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Sertifikayı Görüntüle</span>
              </button>

              {cert.documentUrl ? (
                <a
                  href={cert.documentUrl}
                  download={cert.downloadFileName || true}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Belgeyi İndir</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onNotify(
                      'Belge dosyası henüz yüklenmedi. src/data/portfolio.ts içerisinden documentUrl eklediğinizde indirme aktif olur.'
                    )
                  }
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-4 text-xs font-medium text-slate-500 transition-colors hover:text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Belge Eklendiğinde İndirilebilir</span>
                </button>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <LightboxModal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title || ''}
        subtitle={selectedCert ? `Kurum: ${selectedCert.issuer}` : undefined}
        imageUrl={selectedCert?.imageUrl || null}
        downloadUrl={selectedCert?.documentUrl || null}
        downloadFileName={selectedCert?.downloadFileName}
      />
    </div>
  );
}
