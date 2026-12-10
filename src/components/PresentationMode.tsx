import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Grid,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
} from 'lucide-react';
import { presentationSlides } from '../data/mathContent';
import { UIStrings } from '../data/translations';
import { Lang, PresentationSlide, ThemeMode } from '../types/math';
import { MathFormula, RichMathText } from './MathText';

interface PresentationModeProps {
  t: UIStrings;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  initialSlideIndex?: number;
  onExit: () => void;
}

const SlideVisual: React.FC<{ kind?: PresentationSlide['visualKind'] }> = ({ kind }) => {
  if (!kind) return null;

  if (kind === 'hero_curves') {
    return (
      <svg viewBox="0 0 320 220" className="w-full h-auto">
        <defs>
          <linearGradient id="presArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <line x1="20" y1="180" x2="300" y2="180" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
        <line x1="40" y1="20" x2="40" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
        <path
          d="M 75 180 L 75 120 C 110 100, 140 48, 175 48 C 210 48, 240 100, 270 120 L 270 180 Z"
          fill="url(#presArea)"
        />
        <path
          d="M 28 168 C 75 148, 125 48, 175 48 C 225 48, 268 148, 298 165"
          fill="none"
          className="stroke-sky-600 dark:stroke-sky-400"
          strokeWidth="3"
        />
        <circle cx="175" cy="48" r="4.5" className="fill-amber-500" />
      </svg>
    );
  }

  if (kind === 'trig_circle') {
    return (
      <svg viewBox="0 0 260 220" className="w-full h-auto">
        <line x1="20" y1="110" x2="240" y2="110" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
        <line x1="130" y1="15" x2="130" y2="205" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
        <circle cx="130" cy="110" r="72" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.2" />
        <line x1="58" y1="110" x2="178" y2="56" className="stroke-amber-500" strokeWidth="2" />
        <circle cx="178" cy="56" r="4.5" className="fill-sky-600 dark:fill-sky-400" />
        <circle cx="130" cy="77" r="4" className="fill-amber-500" />
        <text x="137" y="75" className="fill-amber-600 dark:fill-amber-400 text-[11px] font-mono">
          t = tan(x/2)
        </text>
      </svg>
    );
  }

  if (kind === 'euler_triangle') {
    return (
      <svg viewBox="0 0 260 200" className="w-full h-auto">
        <polygon
          points="42,162 212,162 212,48"
          className="fill-sky-500/15 stroke-sky-600 dark:stroke-sky-400"
          strokeWidth="2.5"
        />
        <rect x="198" y="148" width="14" height="14" fill="none" className="stroke-slate-500" strokeWidth="1.2" />
        <text x="115" y="95" className="fill-slate-800 dark:fill-slate-200 text-[13px] font-mono">
          a
        </text>
        <text x="219" y="108" className="fill-sky-700 dark:fill-sky-400 text-[13px] font-mono">
          x
        </text>
        <text x="95" y="182" className="fill-amber-700 dark:fill-amber-400 text-[13px] font-mono">
          √(a² - x²)
        </text>
      </svg>
    );
  }

  if (kind === 'hydro_turbine') {
    return (
      <svg viewBox="0 0 280 210" className="w-full h-auto">
        {/* Penstock / Circular Conduit Cross-Section */}
        <circle cx="140" cy="105" r="76" fill="none" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />
        <path
          d="M 69 132 A 76 76 0 0 0 211 132 Z"
          className="fill-sky-500/30 stroke-sky-600 dark:stroke-sky-400"
          strokeWidth="2"
        />
        <line x1="140" y1="105" x2="211" y2="132" className="stroke-amber-500" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="166" y="112" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-mono">
          R
        </text>
        <text x="108" y="160" className="fill-sky-800 dark:fill-sky-300 text-[11px] font-mono">
          ∫√(R² - x²) dx
        </text>
      </svg>
    );
  }

  return null;
};

export const PresentationMode: React.FC<PresentationModeProps> = ({
  t,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  initialSlideIndex = 0,
  onExit,
}) => {
  const [slideIdx, setSlideIdx] = useState<number>(initialSlideIndex);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const total = presentationSlides.length;
  const slide = presentationSlides[slideIdx] ?? presentationSlides[0];

  useEffect(() => {
    setSlideIdx(initialSlideIndex);
  }, [initialSlideIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setSlideIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape') {
        if (showOverview) {
          setShowOverview(false);
        } else {
          onExit();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total, showOverview, onExit]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    const el = rootRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between"
    >
      {/* Top Presenter Toolbar */}
      <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.presentation.exitToSite}</span>
        </button>

        <div className="hidden md:block text-xs font-mono text-slate-500 dark:text-slate-400">
          {t.presentation.slideLabel} {slide.slideNumber} / {String(total).padStart(2, '0')}
        </div>

        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            {(['uz', 'ru', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md uppercase transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowOverview((o) => !o)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
              showOverview
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">{t.presentation.overview}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={t.presentation.fullscreen}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main Slide Canvas */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-10">
        {showOverview ? (
          <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {presentationSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSlideIdx(idx);
                  setShowOverview(false);
                }}
                className={`text-left rounded-xl p-5 border transition-colors cursor-pointer ${
                  idx === slideIdx
                    ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-600 dark:border-sky-400'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-mono text-sky-700 dark:text-sky-400 mb-1.5">
                  {t.presentation.slideLabel} {s.slideNumber}
                </div>
                <div className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white line-clamp-2">
                  <RichMathText text={s.title[lang]} />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="max-w-6xl w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 lg:p-12 shadow-sm math-grid-bg min-h-[480px] flex flex-col justify-between">
            {/* Slide Header */}
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800">
                <span>
                  {slide.kind === 'cover' ? t.presentation.coverBadge : t.brandName}
                </span>
                <span className="tabular-nums">
                  {slide.slideNumber} / {String(total).padStart(2, '0')}
                </span>
              </div>

              {slide.kind === 'cover' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4">
                  <div className="lg:col-span-8">
                    <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white text-balance">
                      {slide.title[lang]}
                    </h1>
                    {slide.subtitle && (
                      <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {slide.subtitle[lang]}
                      </p>
                    )}

                    <div className="mt-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 space-y-2">
                      <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 font-medium">
                        {t.hero.institution} · {t.hero.faculty} · {t.hero.specialtyAndGroup}{' '}
                        <span className="font-bold text-sky-700 dark:text-sky-400">
                          {t.hero.studentName}
                        </span>{' '}
                        {t.hero.subjectAndWork}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {t.hero.teacherPrefix}{' '}
                        <span className="font-bold text-slate-900 dark:text-white">
                          {t.hero.teacherName}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                    <SlideVisual kind={slide.visualKind} />
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                    <RichMathText text={slide.title[lang]} />
                  </h2>
                  {slide.subtitle && (
                    <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                      <RichMathText text={slide.subtitle[lang]} />
                    </p>
                  )}

                  {/* Body Layout */}
                  <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {slide.bullets && (
                      <div
                        className={`${
                          slide.visualKind ? 'lg:col-span-8' : 'lg:col-span-12'
                        } space-y-3`}
                      >
                        {slide.bullets.map((b, bIdx) => (
                          <div
                            key={bIdx}
                            className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-4 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed flex items-start gap-3.5"
                          >
                            <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400 mt-1 shrink-0 tabular-nums">
                              0{bIdx + 1}
                            </span>
                            <div className="min-w-0">
                              <RichMathText text={b[lang]} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {slide.formulas && (
                      <div
                        className={`${
                          slide.visualKind ? 'lg:col-span-8' : 'lg:col-span-12'
                        } grid grid-cols-1 sm:grid-cols-2 gap-4`}
                      >
                        {slide.formulas.map((f, fIdx) => (
                          <div
                            key={fIdx}
                            className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4"
                          >
                            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                              {f.label[lang]}
                            </div>
                            <div className="text-sm sm:text-base text-slate-900 dark:text-slate-100 overflow-x-auto">
                              <MathFormula latex={f.latex} displayMode />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {slide.visualKind && (
                      <div className="lg:col-span-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                        <SlideVisual kind={slide.visualKind} />
                      </div>
                    )}
                  </div>

                  {slide.callout && (
                    <div className="mt-6 rounded-xl bg-sky-50/80 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 px-5 py-3.5 text-sm sm:text-base text-sky-950 dark:text-sky-100">
                      <RichMathText text={slide.callout[lang]} />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Slide Footer Hint */}
            <div className="mt-8 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{t.presentation.shortcutsHint}</span>
              <span className="font-mono">38-26 · Ne'matov Islomjon</span>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Presenter Navigation Controls */}
      <footer className="h-16 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
        <button
          type="button"
          disabled={slideIdx === 0}
          onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{t.presentation.prevSlide}</span>
        </button>

        {/* Progress Dots */}
        <div className="hidden sm:flex items-center gap-1.5">
          {presentationSlides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => {
                setSlideIdx(idx);
                setShowOverview(false);
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === slideIdx
                  ? 'w-7 bg-sky-600 dark:bg-sky-400'
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={slideIdx >= total - 1}
          onClick={() => setSlideIdx((i) => Math.min(total - 1, i + 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>{t.presentation.nextSlide}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
};
