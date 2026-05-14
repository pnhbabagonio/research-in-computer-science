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
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:py-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900 sm:p-10">
          <p className="text-xl font-semibold">Quiz not found</p>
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 sm:w-auto"
        >
          <ArrowLeft size={16} /> Dashboard
        </button>

        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-700 dark:bg-slate-900 sm:mt-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.16em] text-sky-600 sm:text-sm sm:tracking-[0.2em]">Quiz</p>
            <h1 className="mt-3 break-words text-2xl font-semibold leading-tight text-slate-950 dark:text-slate-100 sm:text-3xl">{quiz.title}</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{quiz.description}</p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            {quiz.questions.map((question, index) => {
              const selectedAnswer = answers[index];
              const answeredIncorrectly = submitted && selectedAnswer !== undefined && selectedAnswer !== question.answerIndex;
              const correctAnswer = question.options[question.answerIndex];

              return (
                <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950 sm:p-5">
                  <p className="break-words text-base font-semibold text-slate-900 dark:text-slate-100">{index + 1}. {question.question}</p>
                  <div className="mt-4 space-y-3">
                    {question.options.map((option, optionIndex) => {
                      const selected = selectedAnswer === optionIndex;
                      const isCorrect = submitted && question.answerIndex === optionIndex;
                      const isWrong = submitted && selected && question.answerIndex !== optionIndex;
                      return (
                        <label
                          key={optionIndex}
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 transition ${
                            selected ? 'border-sky-500 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/40' : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                          } ${isCorrect ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/40' : ''} ${isWrong ? 'border-rose-500 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/40' : ''}`}
                        >
                          <input
                            type="radio"
                            name={`question-${index}`}
                            checked={selected}
                            onChange={() => setAnswers((prev) => ({ ...prev, [index]: optionIndex }))}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded-full border-slate-400 text-sky-600 focus:ring-sky-500"
                          />
                          <span className="min-w-0 flex-1 break-words text-sm text-slate-800 dark:text-slate-100">{option}</span>
                          {isCorrect && (
                            <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/70 dark:text-emerald-200">
                              Correct answer
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                  {answeredIncorrectly && (
                    <p className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                      Correct answer: {correctAnswer}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-slate-900 px-6 text-center text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 sm:w-36"
              >
                Submit quiz
              </button>
              {submitted && (
                <p className="text-center text-sm font-semibold text-slate-700 dark:text-slate-200 sm:text-left">Score: {score}/{quiz.questions.length}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
