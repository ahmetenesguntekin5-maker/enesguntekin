import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  Code2,
  Gamepad2,
  Palette,
  Users,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { SkillCategory } from '../types/portfolio';

const CATEGORY_ICONS: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  brain: Brain,
  gamepad: Gamepad2,
  palette: Palette,
  wrench: Wrench,
  users: Users,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section id="beceriler" aria-labelledby="skills-heading" className="py-16 sm:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
            Yetkinlik ve Araç Seti
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
          >
            Teknik ve Kişisel Becerilerim
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Öğrenme sürecimdeki ve projelerimde aktif kullandığım teknolojiler; gerçekçi deneyim
            düzeyleriyle birlikte.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Beceri kategorileri"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 p-1 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Tümü
          </button>
          {portfolioData.skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.iconName];
          return (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="flex flex-col rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-violet-500/15 dark:text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 h-px bg-slate-200/70 dark:bg-slate-800/80" />

              <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/70">
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {skill.name}
                    </span>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
