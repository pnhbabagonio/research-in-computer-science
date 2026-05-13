function SearchFilter({ query, onQueryChange, filter, onFilterChange }) {
  return (
    <div className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-[minmax(0,1fr)_220px] sm:p-4 lg:grid-cols-[minmax(0,1fr)_180px]">
      <label className="block">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Search topics</span>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          type="search"
          placeholder="Type topic name..."
          className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-900"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Filter status</span>
        <select
          value={filter}
          onChange={(event) => onFilterChange(event.target.value)}
          className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-900"
        >
          <option value="all">All</option>
          <option value="read">Read</option>
          <option value="unread">Unread</option>
        </select>
      </label>
    </div>
  );
}

export default SearchFilter;
