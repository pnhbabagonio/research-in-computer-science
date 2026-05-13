import { useContext, useState } from 'react';
import { Moon, Sun, Download } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import ExportButton from './ExportButton';
import { exportAllAsMarkdown, exportAllAsText, exportAllAsPdf } from '../utils/exportHelpers';

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 shadow-soft backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-sky-600 sm:text-sm">Research Reviewer</p>
          <h1 className="break-words text-lg font-semibold leading-tight tracking-tight text-slate-950 dark:text-slate-100 sm:text-2xl">Computer Science Research Dashboard</h1>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="relative flex-1 sm:flex-none">
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 dark:border-slate-700 sm:w-auto"
            >
              <Download size={16} /> Export
            </button>
            {open && (
              <div className="absolute right-0 z-30 mt-2 w-[min(calc(100vw-2rem),16rem)] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <ExportButton label="Export all to PDF" onClick={() => exportAllAsPdf()} />
                <ExportButton label="Export all to Markdown" onClick={() => exportAllAsMarkdown()} />
                <ExportButton label="Export all to TXT" onClick={() => exportAllAsText()} />
                <button
                  type="button"
                  className="mt-3 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
