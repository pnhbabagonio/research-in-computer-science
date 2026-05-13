import { CheckCircle, Eye, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function TopicCard({ chapterId, topic, isRead, onToggleRead, nextTopic, nextChapter }) {
  const navigate = useNavigate();
  const containerClass = isRead
    ? 'rounded-3xl border border-sky-200 bg-sky-50/80 p-4 shadow-sm transition dark:border-sky-400/40 dark:bg-sky-900/10'
    : 'rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition dark:border-slate-700 dark:bg-slate-950';

  return (
    <div className={containerClass}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-lg font-semibold text-slate-900 dark:text-slate-100">{topic.title}</h3>
            {isRead && <CheckCircle size={18} className="text-sky-600" />}
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{isRead ? 'Marked as read' : 'Unread topic'}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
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
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            <Eye size={16} /> View
          </button>
          {nextTopic && nextChapter && (
            <button
              type="button"
              onClick={() => navigate(`/topic/${nextChapter.id}/${nextTopic.id}`)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <ArrowRight size={16} /> Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TopicCard;
