function ProgressBar({ value }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
      <div className="h-3 rounded-2xl bg-sky-600 transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

export default ProgressBar;
