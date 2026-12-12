// Generated from scripts/message-links.ts by scripts/sync-runtime.ts. Do not edit.
import { isMain } from './_shared/paths.ts';
import { readFile } from 'node:fs/promises';

export interface MessageLink {
  label: string;
  title: string;
  url: string;
}

function checkTarget(value: string) {
  if (/[\r\n<>]/.test(value)) throw new Error('Use a single-line URL or absolute file path');
  if (value.startsWith('/')) return;
  const parsed = new URL(value);
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('Unsupported link protocol');
  if (parsed.username || parsed.password) throw new Error('Remove credentials from the link');
}

export function formatMessageLink({ label, title, url }: MessageLink): string {
  if (!label.trim() || /[\r\n:\[\]<>]/.test(label)) throw new Error('Use a short resource label');
  if (!title.trim() || /[\r\n]/.test(title) || /^(?:https?:\/\/|\/)/.test(title)) {
    throw new Error('Use a descriptive resource title');
  }
  checkTarget(url);
  return `${label.trim()}: ${title.trim()} (${url})`;
}

function proseOnly(text: string): string {
  return text
    .replace(/(`+)([^`]|(?!\1)`)*?\1/g, '')
    .replace(/!\[(?:\\.|[^\]\\])*\]\((?:<[^>]+>|[^\s)]+)\s*\)/g, '')
    .replace(/<img\b[^>]*>/gi, '');
}

function withoutFencedCode(text: string): string {
  let fence: string | undefined;
  return text.split(/\r?\n/).map(original => {
    const line = original.trim().replace(/^(?:>\s*)*(?:[-*+]\s+|\d+\.\s+)?/, '');
    const marker = line.match(/^(`{3,}|~{3,})/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !line.slice(marker[1].length).trim()) {
        fence = undefined;
      }
      return '';
    }
    if (marker) {
      fence = marker[1];
      return '';
    }
    return original;
  }).join('\n');
}

type LinkFormat = 'default' | 'markdown' | 'url';

export function validateMessageLinks(text: string, format: LinkFormat = 'default'): string[] {
  const issues: string[] = [];
  for (const [index, original] of withoutFencedCode(text).split('\n').entries()) {
    const line = original.trim().replace(/^(?:>\s*)*(?:[-*+]\s+|\d+\.\s+)?/, '');
    // Preserve actual code blocks and image embeds. Check prose references only.
    const content = proseOnly(line);
    const references = content.replace(/\b(?:GET|HEAD|POST|PUT|DELETE|CONNECT|OPTIONS|TRACE|PATCH)\s+\/[^\s<>"`()[\]]+/g, '');
    if (!/https?:\/\/|\]\(|\]\[|(?:^|[\s(])\/[A-Za-z0-9_.~-]+(?:\/|\.[A-Za-z])/.test(references)) continue;
    if (format !== 'default') {
      const ref = content.replace(/^[^:\[\]<>]+: +/, '');
      const match = format === 'markdown'
        ? ref.match(/^\[([^\[\]]+)\]\((https?:\/\/[^\s<>]+|\/[^/\s][^\s]*)\)$/)
        : ref.match(/^()(https?:\/\/[^\s<>]+|\/[^/\s][^\s]*)$/);
      try {
        if (!match || !match[1].trim() && format === 'markdown' || /\]\(/.test(match[2])) {
          throw new Error('Use one ' + format + ' reference per line');
        }
        if (/https?:\/\/|^\//i.test(match[1].trim()) && match[1] !== match[2]) {
          throw new Error('Visible URL must match the hyperlink destination');
        }
        checkTarget(match[2]);
      } catch (error) {
        issues.push('Line ' + (index + 1) + ': ' + (error as Error).message);
      }
      continue;
    }
    const visibleUrlLink = content.match(/^([^:\[\]<>]+): \[(https?:\/\/[^\s\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (visibleUrlLink) {
      try {
        const [, label, visible, target] = visibleUrlLink;
        if (visible !== target) throw new Error('Visible URL must match the hyperlink destination');
        formatMessageLink({ label, title: 'Reference', url: target });
      } catch (error) {
        issues.push(`Line ${index + 1}: ${(error as Error).message}`);
      }
      continue;
    }
    const match = content.match(/^([^:\[\]<>]+): (.+) \((https?:\/\/.+|\/.+)\)$/);
    if (!match) {
      issues.push(`Line ${index + 1}: use Label: Descriptive title (original URL)`);
      continue;
    }
    try {
      const [, label, display, url] = match;
      const hyperlink = display.match(/^\[((?:\\.|[^\]\\])+)\]\((.+)\)$/);
      if (hyperlink && hyperlink[2] !== url) throw new Error('Visible URL must match the hyperlink destination');
      if (!hyperlink && /\]\(|https?:\/\/|<a\b/i.test(display)) throw new Error('Use a plain descriptive title');
      formatMessageLink({ label, title: hyperlink ? hyperlink[1] : display, url });
    } catch (error) {
      issues.push(`Line ${index + 1}: ${(error as Error).message}`);
    }
  }
  return issues;
}

export function validatePrSummary(text: string, format: LinkFormat = 'default'): string[] {
  text = text.replace(/\r\n/g, '\n');
  const issues = validateMessageLinks(text, format);
  text = withoutFencedCode(text);
  const headings = [...text.matchAll(/^#{1,6} .+$/gm)].map(match => match[0]);
  const expected = ['## Ticket', '## Background', '## What changed'];
  if (headings.includes('## Screenshots')) expected.push('## Screenshots');
  if (JSON.stringify(headings) !== JSON.stringify(expected)) {
    issues.push('Use Ticket, Background, What changed, then optional Screenshots in that order');
  }
  for (const heading of expected) {
    const section = text.split(heading + '\n')[1]?.split(/^## /m)[0]?.trim();
    if (!section) issues.push(`Fill or remove the empty section ${heading}`);
  }
  const changes = text.split('## What changed\n')[1]?.split(/^## /m)[0] || '';
  if (!/^- .+/m.test(changes)) issues.push('What changed needs concrete change bullets');
  const paragraphs = changes.trim().split(/\n[ \t]*\n/);
  const reviewIndex = paragraphs.findIndex(paragraph =>
    !paragraph.split('\n').every(line => !line.trim() || /^- .+|^ {2,}\S/.test(line)));
  const bullets = paragraphs.slice(0, reviewIndex).join('\n\n');
  const review = paragraphs[reviewIndex] || '';
  const supporting = paragraphs[reviewIndex + 1] || '';
  const supportLabel = /^\*\*[^\n]+\*\*(?:\n|$)|^[^:\n]+: .+ \(https?:\/\//;
  const isSupport = (paragraph: string) => supportLabel.test(paragraph) ||
    (format !== 'default' && /^(?:[^:\n]+: )?(?:\[.+\]\(|https?:\/\/)/.test(paragraph));
  if (reviewIndex < 1 || !/^- .+/m.test(bullets) || !review.trim() ||
      /^(?:[-*+] |\d+\. |#{1,6} |```|~~~|>|\*\*)/m.test(review) ||
      isSupport(review) || (supporting && !isSupport(supporting))) {
    issues.push('Follow the change bullets with one unheaded review and validation paragraph; labelled examples or spec links may follow');
  }
  const screenshots = text.split('## Screenshots\n')[1] || '';
  if (headings.includes('## Screenshots') && !/!\[[^\]\n]*\]\(\S+[^\n]*\)|<img\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*>/i.test(screenshots)) {
    issues.push('Screenshots needs an attached Markdown image or HTML img element');
  }
  if (/^(Hi|Hey|Hello)\b|^PR: /m.test(text)) issues.push('Keep the PR summary focused on the change and evidence');
  return issues;
}

if (await isMain(import.meta.url)) {
  try {
    const [command, file, ...extra] = process.argv.slice(2);
    const format = extra[1] ?? 'default';
    if (!file || (extra.length && (command === 'format' || extra.length !== 2 ||
        extra[0] !== '--format' || (format !== 'markdown' && format !== 'url'))) || !['format', 'check-links', 'check-pr'].includes(command)) {
      throw new Error('Usage: node scripts/message-links.ts format references.json | check-links message.md | check-pr summary.md [--format markdown|url]');
    }
    const input = await readFile(file, 'utf8');
    if (command === 'format') {
      const refs: unknown = JSON.parse(input);
      if (!Array.isArray(refs)) throw new Error('Expected an array of {label, title, url}');
      console.log(refs.map(ref => {
        if (!ref || ['label', 'title', 'url'].some(key => typeof ref[key] !== 'string')) {
          throw new Error('Each reference needs label, title and url strings');
        }
        return formatMessageLink(ref);
      }).join('\n'));
    } else {
      const issues = command === 'check-pr' ? validatePrSummary(input, format as LinkFormat) : validateMessageLinks(input, format as LinkFormat);
      if (issues.length) throw new Error(issues.join('\n'));
      console.log('Writing format passed.');
    }
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
