import { useMemo, useState } from 'react';
import { reviewerData } from '../data/reviewerData';

function AdminPage() {
  const [chapterId, setChapterId] = useState(reviewerData.chapters[0]?.id || '');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [snippet, setSnippet] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedChapter = useMemo(() => reviewerData.chapters.find((chapter) => chapter.id === chapterId), [chapterId]);

  function buildSnippet(event) {
    event.preventDefault();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const htmlContent = content
      .split('\n')
      .map((line) => {
        if (line.startsWith('- ')) {
          return `<li>${line.slice(2).trim()}</li>`;
        }
        return `<p>${line.trim()}</p>`;
      })
      .join('');

    const json = `{
  id: '${slug}',
  title: '${title.replace(/'/g, "\\'")}',
  content: '${htmlContent.replace(/'/g, "\\'")}'
}`;
    setSnippet(`// Paste this object into the selected chapter\n${json}`);
    setCopied(false);
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
  }

  return (
    <div className="min-h-screen bg-slate-50 px-3 py-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-4 sm:py-10">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-700 dark:bg-slate-900 sm:p-8">
        <h1 className="break-words text-2xl font-semibold leading-tight sm:text-3xl">Admin topic snippet generator</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Use this form to create a JSON topic object for `reviewerData.js`. The result will copy to your clipboard.
        </p>

        <form onSubmit={buildSnippet} className="mt-6 space-y-5">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Select chapter</span>
            <select
              value={chapterId}
              onChange={(event) => setChapterId(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {reviewerData.chapters.map((chapter) => (
                <option key={chapter.id} value={chapter.id}>
                  {chapter.title}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Topic title</span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter topic title"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Content (each paragraph on a new line, use &#39;- &#39; for list items)</span>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows="8"
              placeholder="Enter content as markdown-like text"
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <button type="submit" className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-sky-600 px-5 text-center text-sm font-semibold text-white transition hover:bg-sky-700 sm:w-auto">
              Generate snippet
            </button>
            <button
              type="button"
              onClick={copyToClipboard}
              disabled={!snippet}
              className="inline-flex h-12 w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-center text-sm font-semibold text-slate-900 transition disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:w-auto"
            >
              Copy snippet
            </button>
          </div>
        </form>

        {snippet && (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">JSON snippet</p>
              {copied && <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-900/40 dark:text-sky-200">Copied</span>}
            </div>
            <pre className="whitespace-pre-wrap break-words text-sm text-slate-800 dark:text-slate-100">{snippet}</pre>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Paste this object into the selected chapter’s `topics` array in `src/data/reviewerData.js`.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
