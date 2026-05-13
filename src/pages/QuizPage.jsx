import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { reviewerData } from '../data/reviewerData';
import { ArrowLeft } from 'lucide-react';

function QuizPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const quiz = reviewerData.quizzes.find((item) => item?.id === quizId);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    if (!submitted || !quiz) return 0;
    return quiz.questions.reduce((count, question, index) => {
      const selected = answers[index];
      return selected === question.answerIndex ? count + 1 : count;
    }, 0);
  }, [answers, quiz, submitted]);

  if (!quiz) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xl font-semibold">Quiz not found</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-6 rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Back to dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={16} /> Dashboard
        </button>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.2em] text-sky-600">Quiz</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-100">{quiz.title}</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{quiz.description}</p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            {quiz.questions.map((question, index) => (
              <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
                <p className="text-base font-semibold text-slate-900 dark:text-slate-100">{index + 1}. {question.question}</p>
                <div className="mt-4 space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[index] === optionIndex;
                    const isCorrect = submitted && question.answerIndex === optionIndex;
                    const isWrong = submitted && selected && question.answerIndex !== optionIndex;
                    return (
                      <label
                        key={optionIndex}
                        className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition ${
                          selected ? 'border-sky-500 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/40' : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                        } ${isCorrect ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/40' : ''} ${isWrong ? 'border-rose-500 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/40' : ''}`}
                      >
                        <input
                          type="radio"
                          name={`question-${index}`}
                          checked={selected}
                          onChange={() => setAnswers((prev) => ({ ...prev, [index]: optionIndex }))}
                          className="h-4 w-4 rounded-full border-slate-400 text-sky-600 focus:ring-sky-500"
                        />
                        <span className="text-sm text-slate-800 dark:text-slate-100">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                Submit quiz
              </button>
              {submitted && (
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Score: {score}/{quiz.questions.length}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
