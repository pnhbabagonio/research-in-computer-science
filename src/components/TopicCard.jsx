import { CheckCircle, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function TopicCard({ chapterId, topic, isRead, onToggleRead }) {
  const navigate = useNavigate();
  const containerClass = isRead
    ? 'rounded-3xl border border-sky-200 bg-sky-50/80 p-4 shadow-sm transition dark:border-sky-400/40 dark:bg-sky-900/10'
    : 'rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition dark:border-slate-700 dark:bg-slate-950';

  return (
    <div className={containerClass}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <h3 className="min-w-0 break-words text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">{topic.title}</h3>
            {isRead && <CheckCircle size={18} className="shrink-0 text-sky-600" />}
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{isRead ? 'Marked as read' : 'Unread topic'}</p>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:flex sm:flex-wrap sm:items-center">
          <label className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:w-auto">
            <input
              type="checkbox"
              checked={isRead}
              onChange={(event) => onToggleRead(topic.id, event.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            Read
          </label>
          <button
            type="button"
            onClick={() => navigate(`/topic/${chapterId}/${topic.id}`)}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 sm:w-24"
          >
            <Eye size={16} className="shrink-0" /> View
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopicCard;
