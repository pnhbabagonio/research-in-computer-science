import { useContext, useState } from 'react';
import { Moon, Sun, Download } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import ExportButton from './ExportButton';
import { exportAllAsMarkdown, exportAllAsText, exportAllAsPdf } from '../utils/exportHelpers';

function Header({ onExportAll }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 shadow-soft backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div>
          <p className="text-sm font-medium text-sky-600">Research Reviewer</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100">Computer Science Research Dashboard</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 dark:border-slate-700"
            >
              <Download size={16} /> Export
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <ExportButton label="Export all to PDF" onClick={() => exportAllAsPdf()} />
                <ExportButton label="Export all to Markdown" onClick={() => exportAllAsMarkdown()} />
                <ExportButton label="Export all to TXT" onClick={() => exportAllAsText()} />
                <button
                  type="button"
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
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
