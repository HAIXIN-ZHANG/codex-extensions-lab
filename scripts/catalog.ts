import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const repoRoot = fileURLToPath(new URL('../', import.meta.url));

type Entry = [name: string, legacyName: string, purpose: string, example: string, plugin?: string];
const entries: Entry[] = [
  ['skilldock-polish', 'polish', 'Edit wording while retaining meaning.', 'Polish this: We might ship Friday, pending the last test.'],
  ['skilldock-pr-comms', 'skilldock-pr-comms', 'Draft PR summaries and review requests.', 'Draft a PR summary: the login form retains email after failure.'],
  ['skilldock-work-messages', 'skilldock-work-messages', 'Draft ordinary workplace messages.', 'Draft a QA update: integration is blocked, with no ETA.'],
  ['skilldock-prompt-rewrite', 'prompt-rewriting', 'Rewrite a prompt for later use.', 'Rewrite this prompt: investigate a flaky login test before fixing it.'],
  ['skilldock-agent-handoff', 'skilldock-agent-handoff', 'Resume or transfer a task.', 'Draft a handoff: filters reset on reload; check page initialization.'],
  ['skilldock-learning', 'skilldock-learning', 'Study courses and technical topics.', 'Show my study options.'],
  ['skilldock-meeting', 'skilldock-meeting', 'Prepare or recap a meeting.', 'Prep: review search latency. What should I ask?'],
  ['skilldock-help', 'skilldock-help', 'Choose a SkillDock workflow.', 'Show the SkillDock catalogue.'],
  ['skilldock-job-search', 'job-opportunity-search', 'Compare roles and review applications.', 'Compare these samples only: hybrid TypeScript and remote Python.'],
  ['skilldock-property-search', 'property-opportunity-search', 'Review listing evidence and decisions.', 'Compare these samples: AUD 720,000 with 400 m²; AUD 690,000 and unknown lot size.'],
  ['skilldock-product-discovery', 'product-spike', 'Assess problems and test ideas.', 'What should we validate before adding saved search filters?'],
  ['skilldock-ux-brief', 'product-design-brief', 'Define flows and interaction states.', 'Brief the flow for saving and reopening a filter, including errors.'],
  ['skilldock-tech-design', 'technical-design', 'Specify implementation and validation.', 'Design saved filters using our app and database. Cover permissions and retries.'],
  ['skilldock-english', 'english-learning', 'Practise spoken or written English.', 'Rehearse a technical interview in English, one question at a time.', 'skilldock-english'],
  ['skilldock-update', 'skilldock-update', 'Check release or installation status.', 'Diagnose this client’s local SkillDock installation offline.', 'skilldock-updates'],
];

export const skills = entries.map(([name, legacyName, , , plugin]) => ({
  name,
  legacyName,
  path: join(repoRoot, ...(plugin ? ['plugins', plugin, 'skills', name] : ['skills', name])),
}));
export const helpEntries = entries.map(([name, , purpose, example, plugin]) => ({ name, purpose, example, plugin }));
