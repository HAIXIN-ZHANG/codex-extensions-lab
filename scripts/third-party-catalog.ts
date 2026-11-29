import { readFile } from 'node:fs/promises';

const identifier = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function relativePath(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && !value.includes('\\') &&
    !value.includes(':') && value.split('/').every(part => part && part !== '.' && part !== '..');
}

/** Validate portable desired state only. Does not access upstreams or install files. */
export function validateThirdPartyCatalog(value: unknown) {
  const manifest = value as any;
  const fail = (message: string): never => { throw new Error(`Third-party catalog: ${message}`); };
  if (!manifest || manifest.schemaVersion !== 1 || manifest.kind !== 'third-party-skill-selection') fail('unsupported schema');
  if (manifest.policy?.scope !== 'user-local' ||
      ['installHooks', 'connectServices', 'installDependencies', 'overwriteExisting'].some(key => manifest.policy?.[key] !== false)) fail('unexpected installation policy');
  if (!Array.isArray(manifest.packages) || !manifest.packages.length) fail('missing packages');
  const packageIds = new Set<string>();
  const names = new Set<string>();
  for (const pkg of manifest.packages) {
    if (!pkg || typeof pkg.id !== 'string' || !identifier.test(pkg.id) || packageIds.has(pkg.id)) fail('invalid or duplicate package id');
    packageIds.add(pkg.id);
    if (typeof pkg.repository !== 'string' || !/^[A-Za-z0-9_-]+\/[A-Za-z0-9_.-]+$/.test(pkg.repository) || pkg.repository.split('/').some((p: string) => p === '.' || p === '..')) fail(`invalid repository: ${pkg.id}`);
    if (typeof pkg.ref !== 'string' || !/^[a-f0-9]{40}$/.test(pkg.ref)) fail(`unpinned revision: ${pkg.id}`);
    if (typeof pkg.purpose !== 'string' || !pkg.purpose.trim() || !Array.isArray(pkg.skills) || !pkg.skills.length) fail(`missing package selection: ${pkg.id}`);
    for (const skill of pkg.skills) {
      if (!skill || typeof skill.name !== 'string' || !identifier.test(skill.name) || skill.name.length >= 64 || names.has(skill.name)) fail('invalid or duplicate skill name');
      names.add(skill.name);
      for (const host of ['codex', 'claude']) {
        if (!relativePath(skill[host] ?? skill.path)) fail(`unsafe or missing ${host} path: ${skill.name}`);
      }
    }
    if (pkg.transforms !== undefined) {
      if (!Array.isArray(pkg.transforms)) fail('invalid transforms');
      for (const transform of pkg.transforms) {
        if (transform?.file !== 'SKILL.md' || transform.operation !== 'remove-top-level-frontmatter-field' || transform.field !== 'hooks' || typeof transform.reason !== 'string' || !transform.reason.trim()) fail('unsupported transform');
      }
    }
  }
  return { packages: packageIds.size, skills: names.size };
}

export async function checkThirdPartyCatalog() {
  const data = JSON.parse(await readFile(new URL('../integrations/manifest.json', import.meta.url), 'utf8'));
  const result = validateThirdPartyCatalog(data);
  console.log(`Third-party catalog: ${result.packages} pinned sources, ${result.skills} unique skills (desired state only)`);
  return result;
}
