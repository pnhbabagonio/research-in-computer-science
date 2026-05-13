import { createContext, useEffect, useMemo, useState } from 'react';
import { reviewerData } from '../data/reviewerData';

export const ProgressContext = createContext();
const storageKey = 'research_reviewer_progress';

export function ProgressProvider({ children }) {
  const [readMap, setReadMap] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        setReadMap(JSON.parse(stored));
      } catch {
        setReadMap({});
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(readMap));
  }, [readMap]);

  function setTopicRead(topicId, value) {
    setReadMap((current) => ({ ...current, [topicId]: value }));
  }

  function resetProgress() {
    setReadMap({});
  }

  const allTopicIds = useMemo(
    () => reviewerData.chapters.flatMap((chapter) => chapter.topics.map((topic) => topic.id)),
    []
  );

  const totalTopics = allTopicIds.length;
  const readCount = allTopicIds.filter((id) => readMap[id]).length;
  const overallProgress = totalTopics ? Math.round((readCount / totalTopics) * 100) : 0;

  const chapterProgress = useMemo(
    () =>
      reviewerData.chapters.map((chapter) => {
        const chapterTotal = chapter.topics.length;
        const chapterRead = chapter.topics.filter((topic) => readMap[topic.id]).length;
        return {
          chapterId: chapter.id,
          title: chapter.title,
          total: chapterTotal,
          read: chapterRead,
          percent: chapterTotal ? Math.round((chapterRead / chapterTotal) * 100) : 0,
        };
      }),
    [readMap]
  );

  return (
    <ProgressContext.Provider
      value={{
        readMap,
        setTopicRead,
        resetProgress,
        totalTopics,
        readCount,
        overallProgress,
        chapterProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}
