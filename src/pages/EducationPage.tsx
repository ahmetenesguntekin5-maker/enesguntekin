import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Building2, Eye, GraduationCap, ImagePlus } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { EducationItem } from '../types/portfolio';
import { LightboxModal } from '../components/LightboxModal';

export function EducationPage() {
  const [activeDiploma, setActiveDiploma] = useState<EducationItem | null>(null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
          Akademik Geçmiş
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Okuduğum Okullar
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          İlköğretimden üniversiteye uzanan eğitim yolculuğum ve kazandığım akademik temeller.
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative mt-12 pl-6 sm:pl-8">
        {/* Hairline timeline vertical line */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 top-2 bottom-2 w-px bg-slate-200 sm:left-3.5 dark:bg-slate-800"
        />

        <div className="space-y-8">
          {portfolioData.education.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="relative rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm dark:border-slate-800/90 dark:bg-slate-900/60 sm:p-7"
            >
              {/* Timeline node icon */}
              <div
                aria-hidden="true"
                className="absolute -left-[25px] top-7 flex h-6 w-6 items-center justify-center rounded-full border border-blue-600/30 bg-white text-blue-600 shadow-xs sm:-left-[29px] dark:border-violet-400/40 dark:bg-slate-950 dark:text-violet-400"
              >
                <GraduationCap className="h-3.5 w-3.5" />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                {/* School visual slot */}
                <div className="md:col-span-4">
                  {edu.schoolImage ? (
                    <img
                      src={edu.schoolImage}
                      alt={edu.institution}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-44 w-full rounded-xl object-cover border border-slate-200 dark:border-slate-800"
                    />
                  ) : (
                    <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4 text-center dark:border-slate-700 dark:bg-slate-950/60">
                      <Building2 className="h-7 w-7 text-slate-400 dark:text-slate-500" />
                      <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Okul Görseli Alanı
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                        public/images/education/ üzerinden eklenebilir
                      </p>
                    </div>
                  )}
                </div>

                {/* Education details */}
                <div className="flex flex-col justify-between md:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-blue-600 dark:text-violet-400">
                        {edu.degree}
                      </span>
                      {edu.statusNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-200">
                            {edu.statusNote}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                      {edu.institution}
                    </h2>

                    <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {edu.description.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  {/* Diploma / Belge Görüntüleme Alanı */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      {edu.diplomaImage ? (
                        <Award className="h-4 w-4 text-blue-600 dark:text-violet-400" />
                      ) : (
                        <ImagePlus className="h-4 w-4 text-slate-400" />
                      )}
                      <span>
                        {edu.diplomaImage
                          ? 'Diploma / belge görseli mevcut'
                          : 'Diploma / belge görseli henüz eklenmedi'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveDiploma(edu)}
                      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>
                        {edu.diplomaImage ? 'Diplomayı Görüntüle' : 'Belge Alanını Gör'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <LightboxModal
        isOpen={Boolean(activeDiploma)}
        onClose={() => setActiveDiploma(null)}
        title={activeDiploma?.diplomaTitle || ''}
        subtitle={activeDiploma?.institution}
        imageUrl={activeDiploma?.diplomaImage || null}
      />
    </div>
  );
}
