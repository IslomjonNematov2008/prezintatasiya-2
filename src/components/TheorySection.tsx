import React, { useState } from 'react';
import { Presentation } from 'lucide-react';
import { theoryModules } from '../data/mathContent';
import { UIStrings } from '../data/translations';
import { Lang, TopicCategory } from '../types/math';
import { MathFormula, RichMathText } from './MathText';

interface TheorySectionProps {
  t: UIStrings;
  lang: Lang;
  onOpenSlideByTopic: (topic: TopicCategory) => void;
}

export const TheorySection: React.FC<TheorySectionProps> = ({
  t,
  lang,
  onOpenSlideByTopic,
}) => {
  const [activeId, setActiveId] = useState<TopicCategory>('partial');
  const activeModule =
    theoryModules.find((m) => m.id === activeId) ?? theoryModules[0];

  return (
    <section
      id="theory"
      className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.theory.sectionTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.theory.sectionSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenSlideByTopic(activeModule.id)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-700 rounded-lg transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Presentation className="w-4 h-4 shrink-0" />
            <span>{t.theory.openInPresentation}</span>
          </button>
        </div>

        {/* Interactive Module Switcher Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {theoryModules.map((mod) => {
            const isActive = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                className={`text-left rounded-xl p-5 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 border-sky-600 dark:border-sky-500 shadow-xs'
                    : 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>{mod.number}</span>
                </div>
                <div className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {mod.title[lang]}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  {mod.subtitle[lang]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Theory Content */}
        <div className="space-y-8">
          {/* Overview + Key Rule */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <div className="text-xs font-mono text-sky-700 dark:text-sky-400 mb-2">
                {activeModule.number}. {activeModule.title[lang]}
              </div>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <RichMathText text={activeModule.summary[lang]} />
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  {t.theory.keyRuleLabel} · {activeModule.keyRuleTitle[lang]}
                </div>
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                  <RichMathText text={activeModule.keyRuleText[lang]} />
                </p>
              </div>
            </div>

            {/* Algorithm Steps */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4">
                {t.theory.algorithmTitle}
              </h3>
              <ol className="space-y-3">
                {activeModule.algorithmSteps.map((step, i) => (
                  <li
                    key={i}
                    className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pb-3 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 last:pb-0"
                  >
                    <RichMathText text={step[lang]} />
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* 4 Formula Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeModule.formulas.map((fc) => (
              <div
                key={fc.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    <RichMathText text={fc.label[lang]} />
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 px-4 py-3 text-sm sm:text-base text-slate-900 dark:text-slate-100 overflow-x-auto">
                    <MathFormula latex={fc.latex} displayMode />
                  </div>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  <RichMathText text={fc.note[lang]} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
