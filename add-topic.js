import fs from 'fs/promises';
import path from 'path';
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const dataPath = path.resolve(process.cwd(), 'src', 'data', 'reviewerData.js');

function markdownToHtml(markdown) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let inList = false;

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      return;
    }

    if (line.startsWith('- ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${line.slice(2).trim()}</li>`);
      return;
    }

    if (inList) {
      html.push('</ul>');
      inList = false;
    }
    html.push(`<p>${line}</p>`);
  });

  if (inList) {
    html.push('</ul>');
  }

  return html.join('');
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function main() {
  const rl = readline.createInterface({ input, output });

  const chapterName = await rl.question('Enter chapter id (e.g. ch1): ');
  const topicTitle = await rl.question('Enter topic title: ');
  const topicContent = await rl.question('Enter topic content (use - for list items, blank line for paragraphs): ');
  rl.close();

  const topicId = slugify(topicTitle);
  const htmlContent = markdownToHtml(topicContent);

  const snippet = `{
  id: '${topicId}',
  title: '${topicTitle.replace(/'/g, "\\'")}',
  content: '${htmlContent.replace(/'/g, "\\'")}'
}`;

  try {
    const data = await fs.readFile(dataPath, 'utf-8');
    const marker = `id: '${chapterName}'`;
    if (!data.includes(marker)) {
      console.log(`Could not find chapter id '${chapterName}' in reviewerData.js.`);
      process.exit(1);
    }

    console.log('\nCopy this snippet into the selected chapter topics array in src/data/reviewerData.js:\n');
    console.log(snippet);
  } catch (error) {
    console.error('Failed to read reviewerData.js:', error.message);
    process.exit(1);
  }
}

main();
