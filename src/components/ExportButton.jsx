function ExportButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-2 flex min-h-11 w-full items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
    >
      {label}
    </button>
  );
}

export default ExportButton;
