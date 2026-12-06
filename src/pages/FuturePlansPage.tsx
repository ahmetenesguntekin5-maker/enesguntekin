import { motion } from 'motion/react';
import { Compass, Flag, Rocket, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function FuturePlansPage() {
  const icons = [Compass, Target, Rocket];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
          Kariyer Yol Haritası
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Gelecek Planlarım
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Gerçekleşmiş başarılar değil; disiplinli çalışma, sürekli öğrenme ve üretim ile ulaşmayı
          hedeflediğim kariyer adımları.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {portfolioData.futurePlans.map((horizon, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <motion.section
              key={horizon.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="flex flex-col rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm dark:border-slate-800/90 dark:bg-slate-900/60"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-violet-500/15 dark:text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
                  0{idx + 1} · {horizon.horizonLabel}
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-slate-950 dark:text-white">
                {horizon.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {horizon.subtitle}
              </p>

              <div className="my-5 h-px bg-slate-200/80 dark:bg-slate-800/80" />

              <ul className="space-y-3.5">
                {horizon.goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <Flag className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-violet-400" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}
