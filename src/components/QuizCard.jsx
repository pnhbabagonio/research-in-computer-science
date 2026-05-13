import { useNavigate } from 'react-router-dom';

function QuizCard({ quiz }) {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-600">Quiz</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-slate-100">{quiz.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{quiz.description}</p>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/quiz/${quiz.id}`)}
          className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
        >
          Take Quiz
        </button>
      </div>
    </div>
  );
}

export default QuizCard;
