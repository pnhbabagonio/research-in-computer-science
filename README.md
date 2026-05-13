# Research Reviewer

A single-page dashboard web application for a Computer Science research reviewer. The app is built with React, Vite, and Tailwind CSS.

## Features

- Dashboard with chapters and topics
- Search and filter by topic title
- Mark topics as read/unread
- Progress tracking by chapter and overall
- Dark/light mode with persistence
- Export all content as PDF, Markdown, or TXT
- Topic pages open in a new tab with single-topic exports
- Hidden admin route for generating topic JSON snippets
- Deployable to Netlify or Vercel

## Installation

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npm run dev
```

3. Open the displayed local URL in your browser.

## Build

```bash
npm run build
```

The production output is generated in `dist/`.

## Deploy

### Netlify

1. Connect this repository to Netlify.
2. Set the build command to `npm run build`.
3. Set the publish directory to `dist/`.
4. Add a `_redirects` file in `public/` to enable SPA routing.

### Vercel

1. Connect this repository to Vercel.
2. Use the provided `vercel.json`.
3. Set the build command to `npm run build` and the output directory to `dist`.

## Add New Topics

### Method 1: Manual JSON edit

Edit `src/data/reviewerData.js`.
Add a new topic object under the desired chapter:

```js
{
  id: 'new-topic-id',
  title: 'New Topic Title',
  content: '<p>New topic content in HTML.</p>'
}
```

### Method 2: CLI script

Run the Node script to generate a JSON snippet:

```bash
node add-topic.js
```

Follow the prompts to enter chapter, topic title, and markdown text. The script outputs a JSON snippet for `reviewerData.js`.

## Project Structure

- `src/`
  - `components/` UI components
  - `contexts/` theme and progress state
  - `data/reviewerData.js` topic data
  - `pages/` dashboard, topic detail, and admin form
  - `App.jsx` main layout and routing
  - `main.jsx` app bootstrapping
  - `index.css` Tailwind styles

## Notes

- No backend or external APIs are required.
- Local storage keys:
  - `research_reviewer_progress`
  - `research_reviewer_theme`
- Ensure the browser supports local storage.
