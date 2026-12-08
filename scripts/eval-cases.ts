import { skills } from './catalog.ts';

export const expectationClasses = ['boundary', 'behaviour', 'quality'] as const;
type ExpectationClass = typeof expectationClasses[number];
type Expectation = string | { class: ExpectationClass; text: string };
export type EvalCase = {
  id: string;
  skill: string;
  context?: string;
  input: string;
  expect: Expectation[];
  fixtures?: Record<string, string>;
};

export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function isExpectation(value: unknown): value is Expectation {
  if (typeof value === 'string') return value.trim().length > 0;
  return isObject(value) && expectationClasses.some(group => group === value.class)
    && typeof value.text === 'string' && value.text.trim().length > 0;
}

export function classify(expectation: Expectation): ExpectationClass {
  return typeof expectation === 'string' ? 'behaviour' : expectation.class;
}

export function validateCases(input: unknown): EvalCase[] {
  if (!Array.isArray(input)) throw new Error('Invalid behavioral corpus');
  const ids = new Set<string>();
  return input.map((entry: unknown) => {
    if (!isObject(entry) || typeof entry.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id)
      || ids.has(entry.id) || !skills.some(skill => skill.name === entry.skill) || typeof entry.input !== 'string'
      || (entry.context !== undefined && typeof entry.context !== 'string')
      || !Array.isArray(entry.expect) || !entry.expect.length || !entry.expect.every(isExpectation)) {
      throw new Error('Invalid behavioral case');
    }
    if (entry.fixtures !== undefined) {
      if (!isObject(entry.fixtures)) throw new Error('Invalid fixtures for ' + entry.id);
      for (const [name, content] of Object.entries(entry.fixtures)) {
        const segments = name.split('/');
        if (/[\\:\p{Cc}]/u.test(name) || segments.some(part => !part || part === '.' || part === '..')
          || typeof content !== 'string') {
          throw new Error('Invalid fixture path or text for ' + entry.id);
        }
      }
    }
    ids.add(entry.id);
    return entry as EvalCase;
  });
}
