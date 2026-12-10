import React from 'react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { UIStrings } from '../data/translations';
import { Lang, ThemeMode } from '../types/math';

interface FooterProps {
  t: UIStrings;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  t,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}) => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="text-sm font-semibold text-slate-900 dark:text-white">
            {t.footer.academicLine}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {t.footer.copyright}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center p-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(['uz', 'ru', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`px-2.5 py-1 text-xs font-semibold rounded uppercase cursor-pointer ${
                  lang === code
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.workspace.lightMode}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>{t.workspace.darkMode}</span>
              </>
            )}
          </button>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-700 dark:hover:text-sky-400 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
