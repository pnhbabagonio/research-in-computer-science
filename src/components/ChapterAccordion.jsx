import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { reviewerData } from '../data/reviewerData';
import TopicCard from './TopicCard';

function ChapterAccordion({ chapter, filter, query, readMap, onToggleRead }) {
  const [open, setOpen] = useState(true);
  const filteredTopics = chapter.topics.filter((topic) => {
    const matchesQuery = topic.title.toLowerCase().includes(query.toLowerCase());
    if (!matchesQuery) return false;
    if (filter === 'read') return readMap[topic.id];
    if (filter === 'unread') return !readMap[topic.id];
    return true;
  });

  const readCount = chapter.topics.filter((topic) => readMap[topic.id]).length;

  const chapterIndex = reviewerData.chapters.findIndex((ch) => ch.id === chapter.id);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 text-left"
        onClick={() => setOpen((current) => !current)}
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">{chapter.title}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {readCount}/{chapter.topics.length} read
          </p>
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="text-sm">{open ? 'Collapse' : 'Expand'}</span>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {open && (
        <div className="mt-5 space-y-4">
          {filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => {
              const topicIndex = chapter.topics.findIndex((t) => t.id === topic.id);
              let nextTopic = null;
              let nextChapter = null;
              if (topicIndex < chapter.topics.length - 1) {
                nextTopic = chapter.topics[topicIndex + 1];
                nextChapter = chapter;
              } else if (chapterIndex < reviewerData.chapters.length - 1) {
                nextChapter = reviewerData.chapters[chapterIndex + 1];
                nextTopic = nextChapter.topics[0];
              } else {
                // Last topic of last chapter, loop to first
                nextChapter = reviewerData.chapters[0];
                nextTopic = nextChapter.topics[0];
              }
              return (
                <TopicCard
                  key={topic.id}
                  chapterId={chapter.id}
                  topic={topic}
                  isRead={Boolean(readMap[topic.id])}
                  onToggleRead={onToggleRead}
                  nextTopic={nextTopic}
                  nextChapter={nextChapter}
                />
              );
            })
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
              No topics match the current filters.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default ChapterAccordion;
