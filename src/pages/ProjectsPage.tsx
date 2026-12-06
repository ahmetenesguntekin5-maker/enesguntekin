import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  Gamepad2,
  Globe,
  Info,
  Layers,
  Play,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [sourceModalProject, setSourceModalProject] = useState<ProjectItem | null>(null);
  const [playDemoProject, setPlayDemoProject] = useState<ProjectItem | null>(null);
  const [missingAssetModal, setMissingAssetModal] = useState<{
    title: string;
    filePath: string;
    description: string;
  } | null>(null);

  const [demoAvailable, setDemoAvailable] = useState(false);
  const [zipAvailable, setZipAvailable] = useState(false);

  // Check if real playable HTML and ZIP file exist in public/projects/
  // Distinguishes real static files from Vite SPA index.html fallback
  useEffect(() => {
    let active = true;

    async function checkProjectFiles() {
      const blockParty = portfolioData.projects.find((p) => p.id === 'block-party');
      if (!blockParty) return;

      if (blockParty.demoUrl) {
        try {
          const res = await fetch(blockParty.demoUrl, { cache: 'no-store' });
          if (res.ok) {
            const text = await res.text();
            const isSpaFallback =
              text.includes('id="root"') && text.includes('/src/main.tsx');
            if (active && !isSpaFallback && text.toLowerCase().includes('<canvas')) {
              setDemoAvailable(true);
            }
          }
        } catch {
          // Demo file not placed yet
        }
      }

      if (blockParty.zipUrl) {
        try {
          const res = await fetch(blockParty.zipUrl, { cache: 'no-store' });
          if (res.ok) {
            const contentType = res.headers.get('content-type') || '';
            if (!contentType.includes('text/html')) {
              const buf = await res.arrayBuffer();
              const bytes = new Uint8Array(buf.slice(0, 2));
              // ZIP magic header 'PK'
              if (active && bytes[0] === 0x50 && bytes[1] === 0x4b) {
                setZipAvailable(true);
              }
            }
          }
        } catch {
          // ZIP file not placed yet
        }
      }
    }

    checkProjectFiles();
    return () => {
      active = false;
    };
  }, []);

  const handlePlayGame = (project: ProjectItem) => {
    if (demoAvailable && project.demoUrl) {
      setPlayDemoProject(project);
    } else {
      setMissingAssetModal({
        title: 'Oynanabilir Oyun Demosu Hazır Bekliyor',
        filePath: 'public/projects/color-collapse-neon-party.html',
        description:
          'Bu çalışma alanında yalnızca projenin README.md belgesi paylaşılmış olup oyun HTML dosyası henüz yüklenmemiştir. Arşivdeki OYUN-DEMO/color-collapse-neon-party.html dosyasını yukarıdaki konuma eklediğinizde "Oyunu Oyna" butonu doğrudan tarayıcı içinde oyunu başlatacaktır.',
      });
    }
  };

  const handleDownloadZip = (project: ProjectItem) => {
    if (zipAvailable && project.zipUrl) {
      const a = document.createElement('a');
      a.href = project.zipUrl;
      a.download = project.zipFileName || 'block-party.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      setMissingAssetModal({
        title: 'Proje ZIP Arşivi Henüz Eklenmedi',
        filePath: 'public/projects/block-party.zip',
        description:
          'Bozuk bir 404 indirme bağlantısı oluşmaması için sahte dosya üretilmemiştir. Orijinal block-party.zip (color-collapse-neon-party) dosyasını yukarıdaki klasör yoluna eklediğiniz anda indirme butonu otomatik olarak aktif olacaktır.',
      });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
          Çalışmalar ve Prototipler
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Projelerim
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Oyun geliştirme ve web teknolojileri alanında yapay zekâ destekli geliştirme süreçleriyle
          oluşturduğum projeler.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {portfolioData.projects.map((project, idx) => {
          const isBlockParty = project.id === 'block-party';
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className={`flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm sm:p-7 dark:border-slate-800/90 dark:bg-slate-900/60 ${
                project.featured ? 'lg:col-span-7' : 'lg:col-span-5'
              }`}
            >
              <div>
                {/* Project Visual Area */}
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-52 w-full rounded-xl border border-slate-200 object-cover dark:border-slate-800"
                  />
                ) : isBlockParty ? (
                  <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-[#0B1026] via-[#131836] to-[#1D1238] p-6 text-white">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-mono-tabular text-xs font-medium text-cyan-300">
                          Canvas API · Web Audio API · 14 Renkli Palet
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">
                          COLOR COLLAPSE: NEON PARTY
                        </h3>
                      </div>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                        <Gamepad2 className="h-6 w-6" />
                      </div>
                    </div>
                    {/* Decorative authentic color grid representing tile collapse */}
                    <div aria-hidden="true" className="mt-5 grid grid-cols-6 gap-2">
                      {[
                        'bg-cyan-400/85',
                        'bg-fuchsia-500/85',
                        'bg-amber-400/85',
                        'bg-emerald-400/85',
                        'bg-violet-500/85',
                        'bg-rose-500/85',
                        'bg-emerald-400/35',
                        'bg-cyan-400/85',
                        'bg-violet-500/35',
                        'bg-fuchsia-500/85',
                        'bg-amber-400/85',
                        'bg-cyan-400/40',
                      ].map((colorClass, tileIdx) => (
                        <div
                          key={tileIdx}
                          className={`h-6 rounded-md ${colorClass} transition-transform duration-300 hover:scale-105`}
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-slate-300">
                      Mobil öncelikli dokunmatik joystick, 5 bot profili, 13 pist deseni ve 4 güçlendirme.
                    </p>
                  </div>
                ) : (
                  <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/90 p-5 text-center dark:border-slate-700 dark:bg-slate-950/60">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-violet-500/15 dark:text-violet-300">
                      <Globe className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Web Geliştirme Çalışmaları
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      Yayınlanan yeni web projeleri eklendikçe burada sergilenecektir.
                    </p>
                  </div>
                )}

                {/* Metadata & Title */}
                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-blue-600 dark:text-violet-400">
                    {project.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {project.title}
                </h2>
                {project.subtitle && (
                  <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
                    {project.subtitle}
                  </p>
                )}

                <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description.slice(0, 2).map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Technologies clean text list */}
                <div className="mt-5 border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Kullanılan Teknolojiler
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Project Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/70 pt-5 dark:border-slate-800/70">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-400"
                >
                  <Info className="h-3.5 w-3.5" />
                  <span>Projeyi İncele</span>
                </button>

                {isBlockParty ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handlePlayGame(project)}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-violet-600 dark:hover:bg-violet-500"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>Oyunu Oyna</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadZip(project)}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>ZIP Dosyasını İndir</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSourceModalProject(project)}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Kaynak Kodları İncele</span>
                    </button>
                  </>
                ) : (
                  <span className="inline-flex h-10 items-center px-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Henüz Yayınlanmadı
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-blue-600 dark:text-violet-400">
                    {selectedProject.category} · {selectedProject.status}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
                    {selectedProject.title}
                  </h2>
                  {selectedProject.subtitle && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {selectedProject.subtitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Kapat"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6">
                <h3 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                  Öne Çıkan Özellikler
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-violet-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  Teknolojiler
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Source Architecture Modal */}
      <AnimatePresence>
        {sourceModalProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Kaynak Kod Mimarisi"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={() => setSourceModalProject(null)}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-violet-400">
                    <FolderGit2 className="h-4 w-4" />
                    <span>COLOR-COLLAPSE-NEON-PARTY / KAYNAK-KOD</span>
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
                    8 Katmanlı Kaynak Kod Mimarisi
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Proje README belgesine göre ayrılmış modüler dosya yapısı (01–08 birleştirildiğinde tek HTML oyun elde edilir).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSourceModalProject(null)}
                  aria-label="Kapat"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 space-y-3">
                {sourceModalProject.sourceLayers?.map((layer) => (
                  <div
                    key={layer.file}
                    className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-blue-600 dark:text-violet-400">
                        {layer.file}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <Layers className="h-3.5 w-3.5" />
                        {layer.layer}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {layer.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <a
                  href="/projects/color-collapse-readme.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-violet-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Orijinal README.md Dosyasını Aç</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleDownloadZip(sourceModalProject)}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-white dark:text-slate-950"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>ZIP Arşivini İndir</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Playable Game Iframe Modal (when real HTML exists in public/projects/) */}
      <AnimatePresence>
        {playDemoProject && playDemoProject.demoUrl && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${playDemoProject.title} Canlı Demo`}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6"
          >
            <div
              onClick={() => setPlayDemoProject(null)}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 flex h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-slate-800 bg-black shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 text-white">
                <span className="font-display text-sm font-semibold">
                  {playDemoProject.subtitle || playDemoProject.title}
                </span>
                <button
                  type="button"
                  onClick={() => setPlayDemoProject(null)}
                  aria-label="Oyunu Kapat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <iframe
                src={playDemoProject.demoUrl}
                title={playDemoProject.title}
                className="h-full w-full flex-1 border-0"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Honest Missing File Guidance Modal */}
      <AnimatePresence>
        {missingAssetModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={missingAssetModal.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={() => setMissingAssetModal(null)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {missingAssetModal.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setMissingAssetModal(null)}
                  aria-label="Kapat"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {missingAssetModal.description}
              </p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono-tabular text-xs text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-violet-300">
                {missingAssetModal.filePath}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setMissingAssetModal(null)}
                  className="h-10 cursor-pointer rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-white dark:text-slate-950"
                >
                  Anladım
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
