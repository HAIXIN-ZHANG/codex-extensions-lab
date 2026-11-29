import test from 'node:test';
import assert from 'node:assert/strict';
import { validateThirdPartyCatalog } from '../scripts/third-party-catalog.ts';

function fixture() {
  return { schemaVersion: 1, kind: 'third-party-skill-selection',
    policy: { scope: 'user-local', installHooks: false, connectServices: false, installDependencies: false, overwriteExisting: false },
    packages: [{ id: 'sample', repository: 'example/skills', ref: 'a'.repeat(40), purpose: 'Example',
      skills: [{ name: 'sample', codex: '.agents/skills/sample', claude: '.claude/skills/sample' }] }] };
}

test('third-party selection supports host-specific paths and rejects unpinned or unsafe sources', () => {
  assert.deepEqual(validateThirdPartyCatalog(fixture()), { packages: 1, skills: 1 });
  const revision = fixture(); revision.packages[0].ref = 'main';
  assert.throws(() => validateThirdPartyCatalog(revision), /unpinned/);
  for (const path of ['../outside', '/absolute', 'C:\\outside', 'safe/../outside', 'safe//folder']) {
    const value = fixture(); value.packages[0].skills[0].codex = path;
    assert.throws(() => validateThirdPartyCatalog(value), /path/);
  }
});

test('third-party selection rejects cross-package name collisions and policy expansion', () => {
  const duplicate = fixture(); duplicate.packages.push({ ...structuredClone(duplicate.packages[0]), id: 'another' });
  assert.throws(() => validateThirdPartyCatalog(duplicate), /duplicate skill/);
  const policy = fixture(); policy.policy.installHooks = true;
  assert.throws(() => validateThirdPartyCatalog(policy), /policy/);
});

test('only the documented hook-removal transform is accepted', () => {
  const value: any = fixture();
  value.packages[0].transforms = [{ file: 'SKILL.md', operation: 'remove-top-level-frontmatter-field', field: 'hooks', reason: 'No automatic hooks' }];
  assert.doesNotThrow(() => validateThirdPartyCatalog(value));
  value.packages[0].transforms[0].file = '../settings.json';
  assert.throws(() => validateThirdPartyCatalog(value), /transform/);
});
