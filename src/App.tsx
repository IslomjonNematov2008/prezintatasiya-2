import { useEffect, useState } from 'react';
import { ExamplesSection } from './components/ExamplesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntegralVisualizer } from './components/IntegralVisualizer';
import { PresentationMode } from './components/PresentationMode';
import { QuizSection } from './components/QuizSection';
import { TheorySection } from './components/TheorySection';
import { VideoSection } from './components/VideoSection';
import { translations } from './data/translations';
import { AppMode, Lang, ThemeMode, TopicCategory } from './types/math';

const LANG_STORAGE_KEY = 'oliy_matematika_lang_v1';
const THEME_STORAGE_KEY = 'oliy_matematika_theme_v1';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
      return saved === 'uz' || saved === 'ru' || saved === 'en' ? saved : 'uz';
    } catch {
      return 'uz';
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  const [appMode, setAppMode] = useState<AppMode>('website');
  const [initialSlideIndex, setInitialSlideIndex] = useState<number>(0);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const t = translations[lang];

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLaunchPresentation = (slideIdx = 0) => {
    setInitialSlideIndex(slideIdx);
    setAppMode('presentation');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenSlideByTopic = (topic: TopicCategory) => {
    if (topic === 'partial') handleLaunchPresentation(2);
    else if (topic === 'trig') handleLaunchPresentation(4);
    else handleLaunchPresentation(5);
  };

  if (appMode === 'presentation') {
    return (
      <PresentationMode
        t={t}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        initialSlideIndex={initialSlideIndex}
        onExit={() => setAppMode('website')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header t={t} onLaunchPresentation={() => handleLaunchPresentation(0)} />

      <main>
        <HeroSection
          t={t}
          lang={lang}
          onChangeLang={setLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onLaunchPresentation={() => handleLaunchPresentation(0)}
        />

        <IntegralVisualizer t={t} />

        <TheorySection
          t={t}
          lang={lang}
          onOpenSlideByTopic={handleOpenSlideByTopic}
        />

        <ExamplesSection t={t} lang={lang} />

        <VideoSection t={t} lang={lang} />

        <QuizSection t={t} lang={lang} />
      </main>

      <Footer
        t={t}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
    </div>
  );
}
