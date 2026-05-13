import QuizCard from './QuizCard';
import { reviewerData } from '../data/reviewerData';

function QuizSection() {
  const quizzes = reviewerData.quizzes.filter(Boolean);

  return (
    <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Quizzes</p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-slate-100">Test your knowledge with chapter quizzes</h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Complete comprehensive assessments for each chapter to reinforce your understanding of research concepts.</p>
      </div>
      <div className="space-y-4">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>
    </section>
  );
}

export default QuizSection;
