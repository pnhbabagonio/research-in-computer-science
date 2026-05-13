import { useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProgressContext } from '../contexts/ProgressContext';
import { reviewerData } from '../data/reviewerData';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

function TopicPage() {
  const { chapterId, topicId } = useParams();
  const navigate = useNavigate();
  const { readMap, setTopicRead } = useContext(ProgressContext);

  const chapter = reviewerData.chapters.find((item) => item.id === chapterId);
  const topic = chapter?.topics.find((item) => item.id === topicId);
  const chapterIndex = reviewerData.chapters.findIndex((item) => item.id === chapterId);
  const topicIndex = chapter ? chapter.topics.findIndex((item) => item.id === topicId) : -1;

  const previousTopicInfo = (() => {
    if (!chapter || topicIndex < 0) return null;
    if (topicIndex > 0) {
      return { chapter, topic: chapter.topics[topicIndex - 1] };
    }
    const prevChapter = reviewerData.chapters[chapterIndex - 1] ?? reviewerData.chapters[reviewerData.chapters.length - 1];
    return prevChapter ? { chapter: prevChapter, topic: prevChapter.topics[prevChapter.topics.length - 1] } : null;
  })();

  const nextTopicInfo = (() => {
    if (!chapter || topicIndex < 0) return null;
    if (topicIndex < chapter.topics.length - 1) {
      return { chapter, topic: chapter.topics[topicIndex + 1] };
    }
    const nextChapter = reviewerData.chapters[chapterIndex + 1] ?? reviewerData.chapters[0];
    return nextChapter ? { chapter: nextChapter, topic: nextChapter.topics[0] } : null;
  })();

  useEffect(() => {
    if (topic && !readMap[topic.id]) {
      setTopicRead(topic.id, true);
    }
  }, [topic, readMap, setTopicRead]);

  if (!chapter || !topic) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:py-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900 sm:p-10">
          <p className="text-xl font-semibold">Topic not found</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-sky-600 px-5 text-center text-sm font-semibold text-white transition hover:bg-sky-700 sm:w-auto"
          >
            Back to dashboard
          </button>
        </div>
      </div>
    );
  }

  const isRead = Boolean(readMap[topic.id]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 sm:w-auto"
        >
          <ArrowLeft size={16} /> Back to dashboard
        </button>

        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-700 dark:bg-slate-900 sm:mt-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="break-words text-xs uppercase tracking-[0.16em] text-sky-600 sm:text-sm sm:tracking-[0.2em]">{chapter.title}</p>
              <h1 className="mt-3 break-words text-2xl font-semibold leading-tight text-slate-950 dark:text-slate-100 sm:text-3xl">{topic.title}</h1>
            </div>
            <div className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setTopicRead(topic.id, !isRead)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 sm:w-auto"
              >
                <CheckCircle size={16} /> {isRead ? 'Mark unread' : 'Mark read'}
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-4 overflow-x-auto break-words leading-7 text-slate-700 dark:text-slate-200" dangerouslySetInnerHTML={{ __html: topic.content }} />

          <div className="mt-8 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
              {previousTopicInfo && (
                <button
                  type="button"
                  onClick={() => navigate(`/topic/${previousTopicInfo.chapter.id}/${previousTopicInfo.topic.id}`)}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 lg:w-auto"
                >
                  <ArrowLeft size={16} /> Previous Topic
                </button>
              )}

              {nextTopicInfo && (
                <button
                  type="button"
                  onClick={() => navigate(`/topic/${nextTopicInfo.chapter.id}/${nextTopicInfo.topic.id}`)}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 lg:w-auto"
                >
                  Next Topic <ArrowRight size={16} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 lg:w-auto"
            >
              Back to dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopicPage;
