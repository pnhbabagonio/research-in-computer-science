import html2pdf from 'html2pdf.js';
import { saveAs } from 'file-saver';
import { reviewerData } from '../data/reviewerData';

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
}

function buildMarkdown() {
  const lines = [`# ${reviewerData.title}`, ''];
  reviewerData.chapters.forEach((chapter) => {
    lines.push(`## ${chapter.title}`, '');
    chapter.topics.forEach((topic) => {
      lines.push(`### ${topic.title}`, '');
      lines.push(stripHtml(topic.content), '');
    });
  });
  return lines.join('\n');
}

function buildText() {
  const lines = [`${reviewerData.title}`, ''];
  reviewerData.chapters.forEach((chapter) => {
    lines.push(`${chapter.title}`, '');
    chapter.topics.forEach((topic) => {
      lines.push(`${topic.title}`, '');
      lines.push(stripHtml(topic.content), '');
    });
  });
  return lines.join('\n');
}

export function exportAllAsMarkdown() {
  const content = buildMarkdown();
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  saveAs(blob, 'research-reviewer.md');
}

export function exportAllAsText() {
  const content = buildText();
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  saveAs(blob, 'research-reviewer.txt');
}

export function exportAllAsPdf() {
  const html = document.createElement('div');
  html.style.padding = '24px';
  html.innerHTML = `<h1 style="font-size: 28px; margin-bottom: 16px;">${reviewerData.title}</h1>`;
  reviewerData.chapters.forEach((chapter) => {
    const section = document.createElement('section');
    section.innerHTML = `<h2 style="font-size: 20px; margin-top: 20px; margin-bottom: 8px;">${chapter.title}</h2>`;
    chapter.topics.forEach((topic) => {
      const topicDiv = document.createElement('div');
      topicDiv.style.marginBottom = '12px';
      topicDiv.innerHTML = `<h3 style="font-size: 16px; margin-bottom: 6px;">${topic.title}</h3>${topic.content}`;
      section.appendChild(topicDiv);
    });
    html.appendChild(section);
  });

  html2pdf().set({ margin: 14, filename: 'research-reviewer.pdf', html2canvas: { scale: 2 }, jsPDF: { unit: 'mm', format: 'a4' } }).from(html).save();
}

export function exportTopicAsMarkdown(topic, chapter) {
  const markdown = [`# ${topic.title}`, '', `**${chapter.title}**`, '', stripHtml(topic.content)].join('\n');
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  saveAs(blob, `${topic.id}.md`);
}

export function exportTopicAsText(topic, chapter) {
  const text = [`${topic.title}`, chapter.title, '', stripHtml(topic.content)].join('\n');
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  saveAs(blob, `${topic.id}.txt`);
}

export function exportTopicAsPdf(topic, chapter) {
  const html = document.createElement('div');
  html.style.padding = '24px';
  html.innerHTML = `<h1 style="font-size: 26px; margin-bottom: 12px;">${topic.title}</h1><h2 style="font-size: 18px; margin-bottom: 10px;">${chapter.title}</h2>${topic.content}`;
  html2pdf().set({ margin: 14, filename: `${topic.id}.pdf`, html2canvas: { scale: 2 }, jsPDF: { unit: 'mm', format: 'a4' } }).from(html).save();
}
