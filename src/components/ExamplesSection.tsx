import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ChevronUp, Lightbulb } from 'lucide-react';
import { workedExamples } from '../data/mathContent';
import { UIStrings } from '../data/translations';
import { Lang, TopicCategory, WorkedExample } from '../types/math';
import { MathFormula, RichMathText } from './MathText';

interface ExamplesSectionProps {
  t: UIStrings;
  lang: Lang;
}

type FilterOption = 'all' | TopicCategory;

export const ExamplesSection: React.FC<ExamplesSectionProps> = ({ t, lang }) => {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [revealedStepsMap, setRevealedStepsMap] = useState<Record<string, number>>({
    'ex-p1': 1,
  });
  const [hintOpenMap, setHintOpenMap] = useState<Record<string, boolean>>({});

  const filtered =
    filter === 'all'
      ? workedExamples
      : workedExamples.filter((ex) => ex.category === filter);

  const getDifficultyLabel = (diff: WorkedExample['difficulty']) => {
    if (diff === 'basic') return t.examples.difficultyBasic;
    if (diff === 'intermediate') return t.examples.difficultyIntermediate;
    return t.examples.difficultyAdvanced;
  };

  const getCategoryLabel = (cat: TopicCategory) => {
    if (cat === 'partial') return t.examples.filterPartial;
    if (cat === 'trig') return t.examples.filterTrig;
    return t.examples.filterIrrational;
  };

  const handleNextStep = (ex: WorkedExample) => {
    setRevealedStepsMap((prev) => {
      const curr = prev[ex.id] ?? 0;
      return { ...prev, [ex.id]: Math.min(ex.steps.length, curr + 1) };
    });
  };

  const handleShowAll = (ex: WorkedExample) => {
    setRevealedStepsMap((prev) => ({ ...prev, [ex.id]: ex.steps.length }));
  };

  const handleCollapse = (ex: WorkedExample) => {
    setRevealedStepsMap((prev) => ({ ...prev, [ex.id]: 0 }));
  };

  const toggleHint = (id: string) => {
    setHintOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filterButtons: { id: FilterOption; label: string }[] = [
    { id: 'all', label: t.examples.filterAll },
    { id: 'partial', label: t.examples.filterPartial },
    { id: 'trig', label: t.examples.filterTrig },
    { id: 'irrational', label: t.examples.filterIrrational },
  ];

  return (
    <section
      id="examples"
      className="py-16 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.examples.sectionTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.examples.sectionSubtitle}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 self-start">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === btn.id
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {filtered.map((ex, idx) => {
            const revealedCount = revealedStepsMap[ex.id] ?? 0;
            const hintOpen = !!hintOpenMap[ex.id];
            const allRevealed = revealedCount >= ex.steps.length;

            return (
              <article
                key={ex.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-5 sm:p-6"
              >
                {/* Unboxed Metadata + Problem Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">
                      <span className="font-mono tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getCategoryLabel(ex.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{getDifficultyLabel(ex.difficulty)}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      <RichMathText text={ex.title[lang]} />
                    </h3>
                  </div>

                  {/* Problem Formula Box */}
                  <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-base sm:text-lg text-slate-900 dark:text-white overflow-x-auto shrink-0">
                    <MathFormula latex={ex.problemLatex} />
                  </div>
                </div>

                {/* Controls Row */}
                <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleHint(ex.id)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                  >
                    <Lightbulb className="w-4 h-4 shrink-0" />
                    <span>{hintOpen ? t.examples.hideHint : t.examples.showHint}</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {!allRevealed && (
                      <button
                        type="button"
                        onClick={() => handleNextStep(ex)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>
                          {t.examples.nextStep} ({revealedCount}/{ex.steps.length})
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}

                    {!allRevealed ? (
                      <button
                        type="button"
                        onClick={() => handleShowAll(ex)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.examples.showAllSteps}</span>
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleCollapse(ex)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.examples.collapseSteps}</span>
                        <ChevronUp className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Hint Box */}
                {hintOpen && (
                  <div className="mt-4 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 px-4 py-3 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
                    <span className="font-semibold mr-1.5">{t.examples.hintLabel}:</span>
                    <RichMathText text={ex.hint[lang]} />
                  </div>
                )}

                {/* Revealed Solution Steps */}
                {revealedCount > 0 && (
                  <div className="mt-5 space-y-3">
                    {ex.steps.slice(0, revealedCount).map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4"
                      >
                        <div className="text-xs font-semibold text-sky-700 dark:text-sky-400 mb-2">
                          <span className="font-mono mr-1.5 tabular-nums">
                            {sIdx + 1}-{t.examples.stepWord}:
                          </span>
                          <RichMathText text={step.title[lang]} />
                        </div>
                        <div className="overflow-x-auto text-sm sm:text-base text-slate-900 dark:text-slate-100 py-1">
                          <MathFormula latex={step.latex} displayMode />
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                          <RichMathText text={step.explanation[lang]} />
                        </p>
                      </div>
                    ))}

                    {allRevealed && (
                      <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                          {t.examples.finalAnswer}
                        </span>
                        <div className="text-sm sm:text-base text-emerald-950 dark:text-emerald-100 overflow-x-auto">
                          <MathFormula latex={ex.finalAnswerLatex} />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
