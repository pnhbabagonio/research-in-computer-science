import ProgressBar from './ProgressBar';

function Sidebar({ overallProgress, readCount, totalTopics, onReset }) {
  return (
    <aside className="w-full space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-4rem)] lg:max-w-sm lg:self-start">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-700 dark:bg-slate-900 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-600 sm:text-sm sm:tracking-[0.2em]">Overall progress</p>
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-4xl font-semibold text-slate-900 dark:text-slate-100">{overallProgress}%</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{readCount}/{totalTopics} topics read</p>
          </div>
        </div>
        <div className="mt-5">
          <ProgressBar value={overallProgress} />
        </div>
        <button
          type="button"
          onClick={onReset}
          className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 text-center text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Reset all progress
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
