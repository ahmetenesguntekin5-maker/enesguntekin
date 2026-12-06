import { motion } from 'motion/react';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
      title={isDark ? 'Açık Tema' : 'Koyu Tema'}
      className={`relative inline-flex h-10 w-[76px] shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-violet-400 ${
        isDark
          ? 'bg-slate-900 border border-indigo-500/35 shadow-[inset_0_1px_4px_rgba(0,0,0,0.6),0_0_12px_rgba(124,58,237,0.2)]'
          : 'bg-sky-100/90 border border-sky-200 shadow-[inset_0_1px_3px_rgba(14,165,233,0.18)]'
      }`}
    >
      {/* Background animated stars in dark mode */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden rounded-full transition-opacity duration-300 ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-2.5 top-2 h-1 w-1 rounded-full bg-indigo-200"
        />
        <motion.span
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute left-5 bottom-2 h-1 w-1 rounded-full bg-violet-300"
        />
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
          className="absolute left-6 top-2.5 h-0.5 w-0.5 rounded-full bg-white"
        />
      </span>

      {/* Background subtle sun warmth in light mode */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-2.5 flex items-center gap-0.5 transition-opacity duration-300 ${
          isDark ? 'opacity-0' : 'opacity-80'
        }`}
      >
        <span className="h-1 w-1 rounded-full bg-amber-400/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-sky-300/80" />
      </span>

      {/* Sliding thumb with Sun or Moon */}
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-sm ${
          isDark
            ? 'translate-x-[34px] bg-gradient-to-br from-indigo-500 to-violet-600 text-amber-100 shadow-[0_0_12px_rgba(139,92,246,0.55)]'
            : 'translate-x-0 bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 shadow-[0_2px_8px_rgba(245,158,11,0.35)]'
        }`}
      >
        {isDark ? (
          <motion.svg
            key="moon"
            initial={{ rotate: -35, scale: 0.7, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </motion.svg>
        ) : (
          <motion.svg
            key="sun"
            initial={{ rotate: 45, scale: 0.7, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" className="fill-amber-100/80" />
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '12px 12px' }}
            >
              <line x1="12" y1="2" x2="12" y2="4" />
              <line x1="12" y1="20" x2="12" y2="22" />
              <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
              <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
              <line x1="2" y1="12" x2="4" y2="12" />
              <line x1="20" y1="12" x2="22" y2="12" />
              <line x1="6.34" y1="17.66" x2="4.93" y2="19.07" />
              <line x1="19.07" y1="4.93" x2="17.66" y2="6.34" />
            </motion.g>
          </motion.svg>
        )}
      </motion.span>
    </button>
  );
}
