import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { repoRoot, skills } from './catalog.ts';

const requiredSections = ['Always', 'Modes', 'Settings', 'References'];
const skillBytes = 8 * 1024;
const paragraphChars = 400;
const descriptionChars = 300;
const patchHistory = /\b(?:supersed(?:e|es|ed|ing)|overrid(?:e|es|den|ing)) (?:the )?(?:older|previous|legacy|former) (?:profile )?(?:instructions|defaults|rules)\b|\b(?:replaces?|instead of) (?:the )?(?:old|previous|former) (?:workflow|behaviou?r|rules|instructions|defaults)\b/gi;

export function inspectPrompt(content: string) {
  const header = content.match(/^---\n([\s\S]*?)\n---\n/);
  const description = header?.[1].match(/^description: (.*)$/m)?.[1] ?? '';
  const sections = new Set<string>();
  const paragraphs: string[] = [];
  let lines: string[] = [];
  let fence: string | undefined;
  let title = false;

  function finishParagraph() {
    if (lines.length) paragraphs.push(lines.join(' '));
    lines = [];
  }
  const body = content.slice(header?.[0].length ?? 0).replace(/<!--[\s\S]*?-->/g, '');
  for (const line of body.split('\n')) {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
      continue;
    }
    if (marker) {
      finishParagraph();
      fence = marker[1];
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      finishParagraph();
      if (heading[1] === '#') title = true;
      if (heading[1] === '##') sections.add(heading[2]);
      continue;
    }
    if (!line.trim() || /^\s*\|/.test(line)) {
      finishParagraph();
      continue;
    }
    if (/^\s*(?:[-*+] |\d+[.)] )/.test(line)) finishParagraph();
    lines.push(line.trim());
  }
  finishParagraph();

  const oversized = paragraphs.map(paragraph => [...paragraph].length).filter(length => length > paragraphChars);
  return {
    missingSections: [...(title ? [] : ['Title']), ...requiredSections.filter(section => !sections.has(section))],
    bytes: Math.max(skillBytes, Buffer.byteLength(content)),
    descriptionChars: Math.max(descriptionChars, [...description].length),
    longParagraphs: oversized.length,
    longestParagraph: Math.max(paragraphChars, ...oversized),
    historyPhrases: paragraphs.flatMap(paragraph => [...paragraph.matchAll(patchHistory)].map(match => match[0].toLowerCase())),
  };
}

type PromptStyle = ReturnType<typeof inspectPrompt>;

export function promptRegressions(actual: PromptStyle, baseline?: PromptStyle) {
  const errors: string[] = [];
  for (const section of actual.missingSections) {
    if (!baseline?.missingSections.includes(section)) errors.push('missing ' + section);
  }
  for (const [metric, limit] of [
    ['bytes', skillBytes], ['descriptionChars', descriptionChars], ['longParagraphs', 0], ['longestParagraph', paragraphChars],
  ] as const) {
    if (actual[metric] > (baseline?.[metric] ?? limit)) errors.push(`${metric} ${actual[metric]} exceeds ${baseline?.[metric] ?? limit}`);
  }
  const previousPhrases = [...(baseline?.historyPhrases ?? [])];
  for (const phrase of actual.historyPhrases) {
    const previous = previousPhrases.indexOf(phrase);
    if (previous === -1) errors.push(`patch-history phrasing "${phrase}"`);
    else previousPhrases.splice(previous, 1);
  }
  return errors;
}

export async function checkPromptStyles() {
  const baseline = JSON.parse(await readFile(join(repoRoot, 'scripts/prompt-style-baseline.json'), 'utf8')) as Record<string, PromptStyle>;
  for (const name of Object.keys(baseline)) {
    if (!skills.some(skill => skill.name === name)) throw new Error('Unknown prompt style exception: ' + name);
  }
  const failures: string[] = [];
  for (const skill of skills) {
    const actual = inspectPrompt(await readFile(join(skill.path, 'SKILL.md'), 'utf8'));
    const errors = promptRegressions(actual, baseline[skill.name]);
    failures.push(...errors.map(error => skill.name + ': ' + error));
    const gaps = promptRegressions(actual);
    if (gaps.length) console.log(`${skill.name}: existing prompt style gaps: ${gaps.join(', ')}`);
  }
  if (failures.length) throw new Error('Prompt style checks failed:\n' + failures.join('\n'));
}
