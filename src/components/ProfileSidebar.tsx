import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FileText,
  Gamepad2,
  Mail,
  MapPin,
  Phone,
  Rocket,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MAIN_NAV_ITEMS } from './Header';
import { GitHubIcon, InstagramGradientIcon, LinkedInIcon, WhatsAppIcon } from './SocialIcons';

export type AvatarMode = 'photo' | 'avatar';

interface ProfileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  avatarMode: AvatarMode;
  onChangeAvatarMode: (mode: AvatarMode) => void;
}

export function ProfileSidebar({
  isOpen,
  onClose,
  onOpen,
  currentPath,
  onNavigate,
  avatarMode,
  onChangeAvatarMode,
}: ProfileSidebarProps) {
  const touchStartRef = useRef<{ x: number; y: number; fromEdge: boolean } | null>(null);

  // ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Body scroll lock when sidebar is open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Mobile left-edge swipe right to open, swipe left to close
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        fromEdge: touch.clientX <= 28,
      };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current || e.changedTouches.length !== 1) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - touchStartRef.current.x;
      const dy = Math.abs(touch.clientY - touchStartRef.current.y);

      if (dy < 70) {
        if (!isOpen && touchStartRef.current.fromEdge && dx > 55) {
          onOpen();
        } else if (isOpen && dx < -55) {
          onClose();
        }
      }
      touchStartRef.current = null;
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isOpen, onOpen, onClose]);

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    onClose();
  };

  const activeImageSrc =
    avatarMode === 'photo'
      ? portfolioData.profile.profilePhotoUrl
      : portfolioData.profile.avatarPhotoUrl;

  const activeImageAlt =
    avatarMode === 'photo'
      ? 'Ahmet Enes Güntekin gerçek profil fotoğrafı'
      : 'Ahmet Enes Güntekin 3D avatarı';

  const profileMenuItems = [
    {
      label: 'CV',
      description: 'Özgeçmişi görüntüle ve indir',
      path: '/cv',
      icon: FileText,
    },
    {
      label: 'Gelecek Planlarım',
      description: 'Kısa, orta ve uzun vadeli hedefler',
      path: '/gelecek-planlarim',
      icon: Rocket,
    },
    {
      label: 'Hobilerim',
      description: 'Müzik, oyun geliştirme ve ilgi alanları',
      path: '/hobilerim',
      icon: Gamepad2,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="no-print fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Profil Menüsü">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
          />

          {/* Slide-out Panel */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-[86vw] max-w-[360px] flex-col overflow-y-auto border-r border-slate-200/80 bg-white/95 shadow-2xl backdrop-blur-2xl dark:border-slate-800/90 dark:bg-[#0B0F1B]/95"
          >
            {/* Top close bar */}
            <div className="flex items-center justify-between px-5 pt-4 pb-2">
              <span className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
                Profil Kartı
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Menüyü kapat"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Profile Photo & Avatar Switcher */}
            <div className="flex flex-col items-center px-6 pt-2 pb-5 text-center">
              <div className="relative mb-4 h-32 w-32 rounded-full p-1 bg-gradient-to-tr from-blue-600 via-sky-400 to-indigo-500 dark:from-violet-600 dark:via-indigo-500 dark:to-cyan-400 shadow-lg">
                <div className="h-full w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={avatarMode}
                      src={activeImageSrc}
                      alt={activeImageAlt}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.22 }}
                      className={`h-full w-full object-cover ${
                        avatarMode === 'photo' ? 'object-[50%_54%]' : 'object-center'
                      }`}
                    />
                  </AnimatePresence>
                </div>
              </div>

              {/* Sliding Resim | Avatar Segmented Switch */}
              <div
                role="tablist"
                aria-label="Profil görseli seçimi"
                className="mb-4 inline-grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={avatarMode === 'photo'}
                  onClick={() => onChangeAvatarMode('photo')}
                  className={`relative rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    avatarMode === 'photo'
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {avatarMode === 'photo' && (
                    <motion.span
                      layoutId="sidebar-avatar-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-slate-800"
                    />
                  )}
                  <span className="relative z-10">Resim</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={avatarMode === 'avatar'}
                  onClick={() => onChangeAvatarMode('avatar')}
                  className={`relative rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    avatarMode === 'avatar'
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {avatarMode === 'avatar' && (
                    <motion.span
                      layoutId="sidebar-avatar-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-slate-800"
                    />
                  )}
                  <span className="relative z-10">Avatar</span>
                </button>
              </div>

              <h2 className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                {portfolioData.profile.fullName}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-blue-600 dark:text-violet-400">
                {portfolioData.profile.degreeTitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {portfolioData.profile.shortTagline}
              </p>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{portfolioData.profile.location}</span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                {portfolioData.profile.availability}
              </p>
            </div>

            <div className="mx-5 h-px bg-slate-200/80 dark:bg-slate-800/80" />

            {/* Dedicated Profile Menu Buttons: CV, Gelecek Planlarım, Hobilerim */}
            <div className="px-4 py-4">
              <p className="px-2 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                Kişisel Bölümler
              </p>
              <div className="space-y-1.5">
                {profileMenuItems.map((item) => {
                  const Icon = item.icon;
                  const active = currentPath === item.path;
                  return (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => handleLinkClick(item.path)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                        active
                          ? 'bg-blue-50 text-blue-700 dark:bg-violet-500/15 dark:text-violet-200'
                          : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-white'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          active
                            ? 'bg-blue-600 text-white dark:bg-violet-500'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight">
                          {item.label}
                        </span>
                        <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile-only Primary Page Links */}
            <div className="lg:hidden px-4 pb-4">
              <div className="mb-3 h-px bg-slate-200/80 dark:bg-slate-800/80" />
              <p className="px-2 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                Sayfalar
              </p>
              <div className="grid grid-cols-1 gap-1">
                {MAIN_NAV_ITEMS.map((item) => {
                  const active = currentPath === item.path;
                  return (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => handleLinkClick(item.path)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Contact Icons */}
            <div className="mt-auto border-t border-slate-200/80 px-5 py-4 dark:border-slate-800/80">
              <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                Hızlı İletişim
              </p>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={portfolioData.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp ile mesaj gönder"
                  title="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#25D366] transition-transform hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href={portfolioData.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profilini görüntüle"
                  title="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white transition-transform hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <InstagramGradientIcon className="h-5 w-5" />
                </a>
                <a
                  href={portfolioData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profilini incele"
                  title="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-900 transition-transform hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                {portfolioData.contact.linkedinUrl && (
                  <a
                    href={portfolioData.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profilini görüntüle"
                    title="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0A66C2] transition-transform hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                )}
                {portfolioData.contact.showPhoneNumber && (
                  <a
                    href={portfolioData.contact.phoneHref}
                    aria-label="Telefon ile ara"
                    title="Telefon"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-blue-600 transition-transform hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-blue-400"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  aria-label="E-posta gönder"
                  title="E-posta"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 transition-transform hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
