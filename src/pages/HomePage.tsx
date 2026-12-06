import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  FileText,
  Gamepad2,
  Mail,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { AvatarMode } from '../components/ProfileSidebar';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { SkillsSection } from '../components/SkillsSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
  avatarMode: AvatarMode;
  onChangeAvatarMode: (mode: AvatarMode) => void;
  onNotify: (message: string) => void;
}

export function HomePage({
  onNavigate,
  avatarMode,
  onChangeAvatarMode,
  onNotify,
}: HomePageProps) {
  // Typewriter cycling through all 7 roles
  const roles = portfolioData.profile.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Subtle mouse-reactive glow position
  const [mousePos, setMousePos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 38 : 72;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, displayedText.length + 1);
        setDisplayedText(next);
        if (next === currentRole) {
          window.setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        const next = currentRole.slice(0, Math.max(0, displayedText.length - 1));
        setDisplayedText(next);
        if (next.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleLinkedInClick = () => {
    if (portfolioData.contact.linkedinUrl) {
      window.open(portfolioData.contact.linkedinUrl, '_blank', 'noopener,noreferrer');
    } else {
      onNotify('LinkedIn profil bağlantısı yakında eklenecektir.');
    }
  };

  const activePortraitSrc =
    avatarMode === 'photo'
      ? portfolioData.profile.profilePhotoUrl
      : portfolioData.profile.avatarPhotoUrl;

  return (
    <div className="relative overflow-hidden">
      {/* Interactive Hero Section */}
      <section
        onMouseMove={handleMouseMove}
        className="relative border-b border-slate-200/70 dark:border-slate-800/80"
      >
        {/* Subtle cursor-reactive ambient gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(640px circle at ${mousePos.x}% ${mousePos.y}%, rgba(37, 99, 235, 0.08), transparent 60%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden dark:block"
          style={{
            background: `radial-gradient(640px circle at ${mousePos.x}% ${mousePos.y}%, rgba(139, 92, 246, 0.12), transparent 60%)`,
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Typography & Actions */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-slate-500 sm:text-sm dark:text-slate-400">
                {portfolioData.profile.location} · {portfolioData.profile.degreeTitle} ·{' '}
                {portfolioData.profile.availability}
              </p>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] dark:text-white">
                {portfolioData.profile.heroGreeting}
              </h1>

              {/* Typewriter Role Line */}
              <div
                aria-live="polite"
                className="mt-4 flex min-h-[2.25rem] items-center font-display text-lg font-semibold text-blue-600 sm:text-2xl dark:text-violet-400"
              >
                <span>{displayedText}</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-blue-600 dark:bg-violet-400"
                />
              </div>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {portfolioData.profile.aboutParagraphs[0]}
              </p>

              {/* Hero Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/projeler')}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-400 dark:hover:text-slate-950"
                >
                  <span>Projelerimi Keşfet</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/cv')}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-4 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                >
                  <FileText className="h-4 w-4 text-blue-600 dark:text-violet-400" />
                  <span>CV&apos;mi İncele</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/iletisim')}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-4 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                >
                  <Mail className="h-4 w-4 text-blue-600 dark:text-violet-400" />
                  <span>Benimle İletişime Geç</span>
                </button>
              </div>

              {/* Secondary Social Links: GitHub & LinkedIn */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={portfolioData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Profilim</span>
                </a>

                {portfolioData.contact.linkedinUrl ? (
                  <a
                    href={portfolioData.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
                    <span>LinkedIn Profilim</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleLinkedInClick}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
                    <span>LinkedIn Profilim (Yakında)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Interactive Photo / 3D Avatar Showcase */}
            <div className="lg:col-span-5">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-4 shadow-sm backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/70"
              >
                <div className="relative flex-1 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-950 aspect-[4/4.3] lg:aspect-auto lg:min-h-[420px]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={avatarMode}
                      src={activePortraitSrc}
                      alt={
                        avatarMode === 'photo'
                          ? 'Ahmet Enes Güntekin profil fotoğrafı'
                          : 'Ahmet Enes Güntekin 3D avatarı'
                      }
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className={`h-full max-h-[480px] w-full object-cover ${
                        avatarMode === 'photo' ? 'object-[50%_56%]' : 'object-center'
                      }`}
                    />
                  </AnimatePresence>
                </div>

                {/* Portrait switcher bar */}
                <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-slate-950 dark:text-white">
                      {portfolioData.profile.fullName}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {avatarMode === 'photo' ? 'Gerçek Fotoğraf' : '3D Sanal Avatar'}
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Görsel görünümü"
                    className="inline-grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 shrink-0 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={avatarMode === 'photo'}
                      onClick={() => onChangeAvatarMode('photo')}
                      className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                        avatarMode === 'photo'
                          ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                          : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      Resim
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={avatarMode === 'avatar'}
                      onClick={() => onChangeAvatarMode('avatar')}
                      className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                        avatarMode === 'avatar'
                          ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                          : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      Avatar
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Full-width 4-column Summary Stats Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {portfolioData.summaryStats.map((stat, idx) => (
              <motion.button
                key={stat.id}
                type="button"
                onClick={() => onNavigate(stat.route)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1 + idx * 0.05 }}
                whileHover={{ y: -2 }}
                className="group cursor-pointer rounded-2xl border border-slate-200/90 bg-white/85 p-5 text-left shadow-xs backdrop-blur-sm transition-all hover:border-blue-300/80 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/65 dark:hover:border-violet-500/40"
              >
                <p className="font-mono-tabular font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800 group-hover:text-blue-600 dark:text-slate-200 dark:group-hover:text-violet-400">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {stat.detail}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hakkımda Section */}
        <section
          aria-labelledby="about-heading"
          className="border-b border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/80"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
                Profil Özeti
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
              >
                Hakkımda
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Yazılım, yapay zekâ destekli geliştirme ve oyun prototipleme alanlarında sürekli
                üreten yeni mezun bir teknoloji adayı.
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-8 dark:text-slate-300">
              {portfolioData.profile.aboutParagraphs.map((paragraph, i) => (
                <p key={i} className="max-w-[72ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Bento Preview of Featured Project & Experience */}
        <section
          aria-labelledby="featured-heading"
          className="border-b border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/80"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
                Seçili Başlıklar
              </p>
              <h2
                id="featured-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
              >
                Öne Çıkan Proje ve Deneyim
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projeler')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-violet-400 dark:hover:text-violet-300"
            >
              <span>Tüm Projeleri Gör</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Block Party Bento Highlight */}
            <motion.article
              whileHover={{ y: -2 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs lg:col-span-7 dark:border-slate-800/90 dark:bg-slate-900/60"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Gamepad2 className="h-4 w-4 text-blue-600 dark:text-violet-400" />
                  <span>Oyun Geliştirme</span>
                  <span aria-hidden="true">·</span>
                  <span>Color Collapse: Neon Party</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
                  Block Party — Mobil Odaklı 2D Arcade Oyunu
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {portfolioData.projects[0].description[0]}{' '}
                  {portfolioData.projects[0].description[2]}
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Canvas API · Web Audio API · Dokunmatik Joystick · 5 Bot Profili · Erişilebilirlik Modları
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/projeler')}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-400"
                >
                  <span>Projeyi ve Mimarîyi İncele</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>

            {/* Gestfünter Hilal Makina Highlight */}
            <motion.article
              whileHover={{ y: -2 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs lg:col-span-5 dark:border-slate-800/90 dark:bg-slate-900/60"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Briefcase className="h-4 w-4 text-blue-600 dark:text-violet-400" />
                  <span>2 Yıl Deneyim</span>
                  <span aria-hidden="true">·</span>
                  <span>Devam Ediyor</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
                  Gestfünter Hilal Makina
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-600 dark:text-violet-400">
                  Montaj Personeli
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {portfolioData.experience[0].description[0]}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/is-deneyimi')}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span>Detayları Gör</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/gelecek-planlarim')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-violet-400"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Gelecek Planlarım</span>
                </button>
              </div>
            </motion.article>
          </div>
        </section>

        {/* Technical Skills Section */}
        <SkillsSection />
      </div>
    </div>
  );
}
