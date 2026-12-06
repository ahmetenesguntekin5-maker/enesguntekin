import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import { portfolioData } from '../data/portfolio';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSidebar: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const MAIN_NAV_ITEMS = [
  { label: 'Ana Sayfa', path: '/' },
  { label: 'Okuduğum Okullar', path: '/okullar' },
  { label: 'Sertifikalarım', path: '/sertifikalar' },
  { label: 'Çalıştığım İşler', path: '/is-deneyimi' },
  { label: 'Projelerim', path: '/projeler' },
  { label: 'İletişim', path: '/iletisim' },
] as const;

export function Header({
  currentPath,
  onNavigate,
  onOpenSidebar,
  theme,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#070A12]/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Hamburger trigger + Brand Title */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Profil menüsünü aç"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-950 whitespace-nowrap shrink-0 dark:text-white"
          >
            {portfolioData.site.brandName}
          </a>
        </div>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Ana navigasyon"
          className="hidden lg:flex items-center gap-6"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-600 dark:text-violet-300'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-blue-600 dark:bg-violet-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Animated Light/Dark Theme Capsule Toggle */}
        <div className="flex items-center shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
