import { motion } from 'motion/react';
import {
  Cpu,
  Gamepad2,
  Globe2,
  Languages,
  Music,
  Sparkles,
  Video,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { HobbyItem } from '../types/portfolio';

const HOBBY_ICONS: Record<HobbyItem['iconName'], typeof Cpu> = {
  cpu: Cpu,
  sparkles: Sparkles,
  gamepad: Gamepad2,
  music: Music,
  globe: Globe2,
  languages: Languages,
  video: Video,
};

export function HobbiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
          Kişisel İlgi Alanları
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Hobilerim
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Yaratıcılığımı besleyen, ufkumu genişleten ve teknik merakımı canlı tutan uğraşlar.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.hobbies.map((hobby, idx) => {
          const Icon = HOBBY_ICONS[hobby.iconName];
          return (
            <motion.article
              key={hobby.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-shadow hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${hobby.accentClass} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <h2 className="mt-5 font-display text-lg font-bold text-slate-950 dark:text-white">
                {hobby.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {hobby.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
