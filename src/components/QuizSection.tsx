import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { quizQuestions } from '../data/mathContent';
import { UIStrings } from '../data/translations';
import { Lang, TopicCategory } from '../types/math';
import { MathFormula, RichMathText } from './MathText';

interface QuizSectionProps {
  t: UIStrings;
  lang: Lang;
}

type QuizFilter = 'all' | TopicCategory;

const BEST_SCORE_KEY = 'oliy_matematika_best_score_v1';

export const QuizSection: React.FC<QuizSectionProps> = ({ t, lang }) => {
  const [category, setCategory] = useState<QuizFilter>('all');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState<boolean>(false);
  const [bestPercent, setBestPercent] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const activeQuestions = useMemo(() => {
    return category === 'all'
      ? quizQuestions
      : quizQuestions.filter((q) => q.category === category);
  }, [category]);

  const currentQuestion = activeQuestions[currentIdx] ?? activeQuestions[0];

  const correctCount = useMemo(() => {
    return activeQuestions.reduce((acc, q) => {
      return answers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [activeQuestions, answers]);

  const handleCategoryChange = (nextCat: QuizFilter) => {
    setCategory(nextCat);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswers({});
    setFinished(false);
  };

  const handleCheck = () => {
    if (selectedOption === null) return;
    const nextAnswers = { ...answers, [currentQuestion.id]: selectedOption };
    setAnswers(nextAnswers);
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= activeQuestions.length) {
      const totalCorrect = activeQuestions.reduce((acc, q) => {
        return answers[q.id] === q.correctIndex ? acc + 1 : acc;
      }, 0);
      const pct = Math.round((totalCorrect / activeQuestions.length) * 100);
      if (pct > bestPercent) {
        setBestPercent(pct);
        try {
          localStorage.setItem(BEST_SCORE_KEY, String(pct));
        } catch {
          // ignore storage errors
        }
      }
      setFinished(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setSubmitted(false);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswers({});
    setFinished(false);
  };

  const filterButtons: { id: QuizFilter; label: string }[] = [
    { id: 'all', label: t.quiz.filterAll },
    { id: 'partial', label: t.quiz.filterPartial },
    { id: 'trig', label: t.quiz.filterTrig },
    { id: 'irrational', label: t.quiz.filterIrrational },
  ];

  const isCorrect = submitted && selectedOption === currentQuestion.correctIndex;
  const percentScore = Math.round((correctCount / activeQuestions.length) * 100);

  return (
    <section
      id="quiz"
      className="py-16 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.quiz.sectionTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.quiz.sectionSubtitle}
            </p>
          </div>

          <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 flex items-center gap-2 shrink-0">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>{t.quiz.bestScoreLabel}:</span>
            <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
              {bestPercent}%
            </span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="inline-flex flex-wrap items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 mb-8">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => handleCategoryChange(btn.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === btn.id
                  ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {!finished ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-6 sm:p-8">
            {/* Progress Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                {t.quiz.questionOf}{' '}
                <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                  {currentIdx + 1} / {activeQuestions.length}
                </span>
              </div>

              <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                {t.quiz.scoreLabel}:{' '}
                <span className="font-mono tabular-nums font-bold text-sky-700 dark:text-sky-400">
                  {correctCount}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-6">
              <div
                className="h-full bg-sky-600 dark:bg-sky-400 transition-all duration-200"
                style={{
                  width: `${((currentIdx + (submitted ? 1 : 0)) / activeQuestions.length) * 100}%`,
                }}
              />
            </div>

            {/* Question Stem */}
            <div className="mb-6">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                <RichMathText text={currentQuestion.question[lang]} />
              </h3>

              {currentQuestion.questionLatex && (
                <div className="mt-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-4 text-lg text-slate-900 dark:text-white overflow-x-auto">
                  <MathFormula latex={currentQuestion.questionLatex} displayMode />
                </div>
              )}
            </div>

            {/* 4 Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQuestion.correctIndex;

                let cardStyle =
                  'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-600';

                if (submitted) {
                  if (isRightOption) {
                    cardStyle =
                      'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                  } else if (isSelected && !isRightOption) {
                    cardStyle =
                      'bg-rose-50/80 dark:bg-rose-950/40 border-rose-500 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                  } else {
                    cardStyle =
                      'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-70';
                  }
                } else if (isSelected) {
                  cardStyle =
                    'bg-sky-50/70 dark:bg-sky-950/40 border-sky-600 dark:border-sky-400';
                }

                const letter = ['A', 'B', 'C', 'D'][idx];

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedOption(idx)}
                    className={`text-left rounded-xl border p-4 transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default ${cardStyle}`}
                  >
                    <span className="font-mono text-xs font-bold w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                      {letter}
                    </span>
                    <div className="min-w-0 flex-1 text-sm sm:text-base text-slate-900 dark:text-slate-100 overflow-x-auto">
                      {opt.latex ? (
                        <MathFormula latex={opt.latex} />
                      ) : opt.text ? (
                        <RichMathText text={opt.text[lang]} />
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanation Box after Check */}
            {submitted && (
              <div
                className={`mt-6 rounded-xl border p-4 sm:p-5 ${
                  isCorrect
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                      <span className="text-emerald-800 dark:text-emerald-300">
                        {t.quiz.correctBadge}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
                      <span className="text-rose-800 dark:text-rose-300">
                        {t.quiz.incorrectBadge}
                      </span>
                    </>
                  )}
                </div>

                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  {t.quiz.explanationTitle}
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  <RichMathText text={currentQuestion.explanation[lang]} />
                </p>
                <div className="mt-3 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5 text-sm overflow-x-auto text-slate-900 dark:text-slate-100">
                  <MathFormula latex={currentQuestion.explanationLatex} />
                </div>
              </div>
            )}

            {/* Footer Action Buttons */}
            <div className="mt-6 flex items-center justify-end gap-3">
              {!submitted ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleCheck}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 dark:bg-sky-600 dark:hover:bg-sky-500 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {t.quiz.checkAnswer}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 transition-colors cursor-pointer"
                >
                  {currentIdx + 1 >= activeQuestions.length
                    ? t.quiz.finishQuiz
                    : t.quiz.nextQuestion}
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Result Summary Screen */
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {t.quiz.resultTitle}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  {percentScore >= 80
                    ? t.quiz.resultExcellent
                    : percentScore >= 55
                    ? t.quiz.resultGood
                    : t.quiz.resultPractice}
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-4 text-center shrink-0">
                <div className="font-mono text-3xl font-extrabold tabular-nums text-sky-700 dark:text-sky-400">
                  {correctCount} / {activeQuestions.length}
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                  {percentScore}%
                </div>
              </div>
            </div>

            {/* Question Review List */}
            <div className="mt-6">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                {t.quiz.reviewMistakes}
              </div>
              <div className="space-y-2.5">
                {activeQuestions.map((q, i) => {
                  const userAns = answers[q.id];
                  const ok = userAns === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0 text-xs sm:text-sm text-slate-800 dark:text-slate-200 truncate">
                        <span className="font-mono mr-2 text-slate-500 tabular-nums">
                          {String(i + 1).padStart(2, '0')}.
                        </span>
                        <RichMathText text={q.question[lang]} />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${
                          ok
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {ok ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{t.quiz.correctBadge}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>{t.quiz.incorrectBadge}</span>
                          </>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.quiz.restartQuiz}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
