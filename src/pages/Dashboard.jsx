import { useContext, useMemo, useState } from 'react';
import { ProgressContext } from '../contexts/ProgressContext';
import { reviewerData } from '../data/reviewerData';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import SearchFilter from '../components/SearchFilter';
import ChapterAccordion from '../components/ChapterAccordion';
import QuizSection from '../components/QuizSection';

function Dashboard() {
  const { readMap, setTopicRead, resetProgress, overallProgress, readCount, totalTopics } = useContext(ProgressContext);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredChapters = useMemo(() => {
    return reviewerData.chapters.map((chapter) => ({
      ...chapter,
      topics: chapter.topics.filter((topic) => {
        const matchesQuery = topic.title.toLowerCase().includes(query.toLowerCase());
        if (!matchesQuery) return false;
        if (filter === 'read') return readMap[topic.id];
        if (filter === 'unread') return !readMap[topic.id];
        return true;
      }),
    }));
  }, [query, filter, readMap]);

  const visibleTopicCount = filteredChapters.reduce((sum, chapter) => sum + chapter.topics.length, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto flex max-w-7xl flex-col gap-5 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1 space-y-5 sm:space-y-6">
          <SearchFilter query={query} onQueryChange={setQuery} filter={filter} onFilterChange={setFilter} />

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-700 dark:bg-slate-900 sm:p-5">
            <p className="text-sm text-slate-500 dark:text-slate-400">Showing {visibleTopicCount} topic{visibleTopicCount === 1 ? '' : 's'} across {reviewerData.chapters.length} chapter{reviewerData.chapters.length === 1 ? '' : 's'}.</p>
          </div>

          <div className="space-y-5">
            {filteredChapters.map((chapter) => (
              <ChapterAccordion key={chapter.id} chapter={chapter} filter={filter} query={query} readMap={readMap} onToggleRead={setTopicRead} />
            ))}
          </div>

          <QuizSection />

          {visibleTopicCount === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 sm:p-8">
              <p className="text-lg font-semibold">No topics found</p>
              <p className="mt-2 text-sm">Try updating your search terms or filter selection.</p>
            </div>
          )}
        </div>

        <Sidebar overallProgress={overallProgress} readCount={readCount} totalTopics={totalTopics} onReset={resetProgress} />
      </main>
    </div>
  );
}

export default Dashboard;
