import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  GraduationCap,
  Layers,
  Moon,
  Presentation,
  Sun,
  UserCheck,
  Zap,
} from 'lucide-react';
import { UIStrings } from '../data/translations';
import { Lang, ThemeMode } from '../types/math';
import { MathFormula } from './MathText';

interface HeroSectionProps {
  t: UIStrings;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onLaunchPresentation: () => void;
}

type HoverCardKey = 'institution' | 'faculty' | 'student' | 'teacher';

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  onLaunchPresentation,
}) => {
  const [activeHover, setActiveHover] = useState<HoverCardKey>('student');

  const hoverDetails: Record<
    HoverCardKey,
    { title: string; desc: string; icon: React.ReactNode }
  > = {
    institution: {
      title: t.hero.hoverCards.institutionTitle,
      desc: t.hero.hoverCards.institutionDesc,
      icon: <Building2 className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />,
    },
    faculty: {
      title: t.hero.hoverCards.facultyTitle,
      desc: t.hero.hoverCards.facultyDesc,
      icon: <Zap className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />,
    },
    student: {
      title: t.hero.hoverCards.studentTitle,
      desc: t.hero.hoverCards.studentDesc,
      icon: <GraduationCap className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />,
    },
    teacher: {
      title: t.hero.hoverCards.teacherTitle,
      desc: t.hero.hoverCards.teacherDesc,
      icon: <UserCheck className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />,
    },
  };

  const activeInfo = hoverDetails[activeHover];

  const langOptions: { code: Lang; label: string }[] = [
    { code: 'uz', label: "O'zbek" },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
  ];

  return (
    <section
      id="top"
      className="relative border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pb-20">
        {/* Workspace Utility Strip: Language (UZ/RU/EN), Theme (Kun/Tun), Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            {t.hero.topicKicker}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Language Segmented Control */}
            <div
              role="group"
              aria-label={t.workspace.languageLabel}
              className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              {langOptions.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === item.code
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Day / Night Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.workspace.lightMode : t.workspace.darkMode}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{t.workspace.lightMode}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>{t.workspace.darkMode}</span>
                </>
              )}
            </button>

            {/* Quick Mode Switcher */}
            <div className="hidden sm:inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="px-3 py-1.5 text-xs font-semibold rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white whitespace-nowrap shrink-0">
                {t.workspace.websiteMode}
              </span>
              <button
                type="button"
                onClick={onLaunchPresentation}
                className="px-3 py-1.5 text-xs font-semibold rounded-md text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.workspace.presentationMode}
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Headline, Subhead, Hover-Enriched Attribution, CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white text-balance">
                {t.hero.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {t.hero.subheadline}
              </p>

              {/* Academic Attribution Block with Interactive Hover Enrichments */}
              <div className="mt-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 transition-colors">
                <p className="text-base sm:text-[1.0625rem] leading-relaxed text-slate-800 dark:text-slate-200">
                  <span
                    tabIndex={0}
                    onMouseEnter={() => setActiveHover('institution')}
                    onFocus={() => setActiveHover('institution')}
                    onClick={() => setActiveHover('institution')}
                    className={`hover-line-reveal cursor-pointer font-semibold transition-colors px-1 py-0.5 rounded ${
                      activeHover === 'institution'
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                        : 'text-slate-900 dark:text-white hover:text-sky-700 dark:hover:text-sky-300'
                    }`}
                  >
                    {t.hero.institution}
                  </span>{' '}
                  <span
                    tabIndex={0}
                    onMouseEnter={() => setActiveHover('faculty')}
                    onFocus={() => setActiveHover('faculty')}
                    onClick={() => setActiveHover('faculty')}
                    className={`hover-line-reveal cursor-pointer font-semibold transition-colors px-1 py-0.5 rounded ${
                      activeHover === 'faculty'
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                        : 'text-slate-900 dark:text-white hover:text-sky-700 dark:hover:text-sky-300'
                    }`}
                  >
                    {t.hero.faculty}
                  </span>{' '}
                  <span
                    tabIndex={0}
                    onMouseEnter={() => setActiveHover('student')}
                    onFocus={() => setActiveHover('student')}
                    onClick={() => setActiveHover('student')}
                    className={`hover-line-reveal cursor-pointer font-semibold transition-colors px-1 py-0.5 rounded ${
                      activeHover === 'student'
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                        : 'text-slate-900 dark:text-white hover:text-sky-700 dark:hover:text-sky-300'
                    }`}
                  >
                    {t.hero.specialtyAndGroup} {t.hero.studentName}
                  </span>{' '}
                  <span>{t.hero.subjectAndWork}.</span>
                </p>

                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500 dark:text-slate-400 mr-1.5">
                      {t.hero.teacherPrefix}
                    </span>
                    <span
                      tabIndex={0}
                      onMouseEnter={() => setActiveHover('teacher')}
                      onFocus={() => setActiveHover('teacher')}
                      onClick={() => setActiveHover('teacher')}
                      className={`hover-line-reveal cursor-pointer font-bold transition-colors px-1.5 py-0.5 rounded ${
                        activeHover === 'teacher'
                          ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                          : 'text-slate-900 dark:text-white hover:text-amber-700 dark:hover:text-amber-300'
                      }`}
                    >
                      {t.hero.teacherName}
                    </span>
                  </p>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {t.hero.hoverHint}
                  </span>
                </div>

                {/* Live Hover Detail Reveal Panel */}
                <div className="mt-4 rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-3.5 transition-all duration-200">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                      {activeInfo.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {activeInfo.title}
                      </div>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {activeInfo.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onLaunchPresentation}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Presentation className="w-4 h-4 shrink-0" />
                <span>{t.hero.ctaPresentation}</span>
              </button>

              <a
                href="#visualizer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{t.hero.ctaStartLearning}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Geometric Integral Stage & Curriculum Reference Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 math-grid-bg">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                <span>{t.hero.blueprintLabel}</span>
                <span className="font-mono tabular-nums">№ 15</span>
              </div>

              {/* Clean Mathematical Curve Graphic */}
              <div className="my-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 p-4">
                <svg
                  viewBox="0 0 360 170"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Integral curve visualization"
                >
                  <defs>
                    <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0284c7" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#0284c7" stopOpacity="0.04" />
                    </linearGradient>
                  </defs>
                  {/* Axes */}
                  <line
                    x1="24"
                    y1="142"
                    x2="342"
                    y2="142"
                    className="stroke-slate-400 dark:stroke-slate-600"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="44"
                    y1="16"
                    x2="44"
                    y2="156"
                    className="stroke-slate-400 dark:stroke-slate-600"
                    strokeWidth="1.2"
                  />
                  {/* Shaded Integral Area under rational bell curve 1/(1+x^2) */}
                  <path
                    d="M 85 142 L 85 95 C 120 78, 148 34, 185 34 C 222 34, 250 78, 285 95 L 285 142 Z"
                    fill="url(#heroAreaGrad)"
                  />
                  {/* Function Curve */}
                  <path
                    d="M 30 132 C 80 120, 128 34, 185 34 C 242 34, 290 120, 340 132"
                    fill="none"
                    className="stroke-sky-600 dark:stroke-sky-400"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Integration Bounds Markers */}
                  <line
                    x1="85"
                    y1="95"
                    x2="85"
                    y2="142"
                    className="stroke-sky-700 dark:stroke-sky-300"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="285"
                    y1="95"
                    x2="285"
                    y2="142"
                    className="stroke-sky-700 dark:stroke-sky-300"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <circle cx="85" cy="95" r="3.5" className="fill-sky-600 dark:fill-sky-400" />
                  <circle cx="285" cy="95" r="3.5" className="fill-sky-600 dark:fill-sky-400" />
                  <circle cx="185" cy="34" r="3.5" className="fill-amber-500" />
                  <text
                    x="80"
                    y="157"
                    className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono"
                  >
                    a
                  </text>
                  <text
                    x="281"
                    y="157"
                    className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono"
                  >
                    b
                  </text>
                  <text
                    x="194"
                    y="30"
                    className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono"
                  >
                    f(x)
                  </text>
                </svg>

                <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-center text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  <div className="py-1 px-2 rounded bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                    <MathFormula latex="\frac{P(x)}{Q(x)}" />
                  </div>
                  <div className="py-1 px-2 rounded bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                    <MathFormula latex="R(\sin x, \cos x)" />
                  </div>
                  <div className="py-1 px-2 rounded bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                    <MathFormula latex="\sqrt{ax^2+bx+c}" />
                  </div>
                </div>
              </div>
            </div>

            {/* Official Syllabus Topic Card with Attached Image */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                <Layers className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" />
                <span>{t.hero.curriculumRefTitle}</span>
              </div>
              <div className="overflow-hidden rounded border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <img
                  src="/assets/aistudio/image_509fc685.png"
                  alt={t.hero.curriculumRefDesc}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {t.hero.curriculumRefDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              val: t.hero.stats.topicsValue,
              label: t.hero.stats.topicsLabel,
            },
            {
              val: t.hero.stats.examplesValue,
              label: t.hero.stats.examplesLabel,
            },
            {
              val: t.hero.stats.videosValue,
              label: t.hero.stats.videosLabel,
            },
            {
              val: t.hero.stats.testsValue,
              label: t.hero.stats.testsLabel,
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-4"
            >
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                {stat.val}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
