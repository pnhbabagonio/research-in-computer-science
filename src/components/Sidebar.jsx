import ProgressBar from './ProgressBar';

function Sidebar({ overallProgress, readCount, totalTopics, onReset }) {
  return (
    <aside className="sticky top-24 hidden max-h-[calc(100vh-4rem)] w-full max-w-sm space-y-4 self-start lg:block">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Overall progress</p>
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
          className="mt-5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Reset all progress
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
