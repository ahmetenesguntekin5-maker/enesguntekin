import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Building, CheckCircle2, ImagePlus } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { LightboxModal } from '../components/LightboxModal';

export function ExperiencePage() {
  const [previewImage, setPreviewImage] = useState<{ title: string; url: string } | null>(null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
          Profesyonel Geçmiş
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Çalıştığım İşler
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Üretim disiplini, mekanik sistemler ve teknik problem çözme konularında edindiğim saha
          deneyimi.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {portfolioData.experience.map((exp, idx) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/60"
          >
            {/* Header row with Company Logo slot */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                {exp.companyLogo ? (
                  <img
                    src={exp.companyLogo}
                    alt={`${exp.company} logosu`}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-2xl border border-slate-200 object-contain p-2 bg-white dark:border-slate-800"
                  />
                ) : (
                  <div
                    title="Şirket logosu alanı (src/data/portfolio.ts üzerinden eklenebilir)"
                    className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-950/60"
                  >
                    <Building className="h-6 w-6" />
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-tabular font-semibold text-blue-600 dark:text-violet-400">
                      Deneyim: {exp.duration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      Durum: {exp.status}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
                    {exp.company}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <Briefcase className="h-4 w-4 text-blue-600 dark:text-violet-400" />
                    <span>Pozisyon: {exp.role}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="my-6 h-px bg-slate-200/80 dark:bg-slate-800/80" />

            {/* Description */}
            <div className="space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {exp.description.map((paragraph, pIdx) => (
                <p key={pIdx} className="max-w-[75ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Acquired Experiences */}
            <div className="mt-8">
              <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Kazanılan Deneyimler
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Workplace photos slot */}
            <div className="mt-8 border-t border-slate-200/70 pt-6 dark:border-slate-800/70">
              <h3 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                İş Yeri Görselleri
              </h3>
              {exp.workplacePhotos.length > 0 ? (
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {exp.workplacePhotos.map((photoUrl, photoIdx) => (
                    <button
                      key={photoUrl}
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          title: `${exp.company} — Görsel ${photoIdx + 1}`,
                          url: photoUrl,
                        })
                      }
                      className="cursor-pointer overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                    >
                      <img
                        src={photoUrl}
                        alt={`${exp.company} iş yeri fotoğrafı ${photoIdx + 1}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-40 w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-3 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/80 px-5 py-8 text-center dark:border-slate-700 dark:bg-slate-950/50">
                  <ImagePlus className="h-6 w-6 text-slate-400" />
                  <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                    Şirket logosu ve iş yeri fotoğrafları için ayrılmış alan
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                    Görseller eklendiğinde <span className="font-mono-tabular">src/data/portfolio.ts</span> üzerinden kolayca tanımlanabilir.
                  </p>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <LightboxModal
        isOpen={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        title={previewImage?.title || ''}
        imageUrl={previewImage?.url || null}
      />
    </div>
  );
}
