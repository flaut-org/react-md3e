import fs from 'node:fs';
import crypto from 'node:crypto';

const [action, component] = process.argv.slice(2);
const root = 'test-results/ui-review/2026-11-28';
const file = `${root}/catalog/official-source-access-control.json`;
const control = JSON.parse(fs.readFileSync(file, 'utf8'));
const row = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`, 'utf8')).components.find((item) => item.component === component);

if (!row || !['start', 'resolve'].includes(action)) {
  throw new Error('Use mark-source-recheck.mjs start|resolve <exact public component>.');
}

control.inProgressOwners ??= [];

if (action === 'start') {
  if (!control.pendingPriorOwners.includes(component)) {
    throw new Error(`${component} is not a pending prior owner.`);
  }

  if (!control.inProgressOwners.some((item) => item.component === component)) {
    control.inProgressOwners.push({ component, agent: row.agent, startedAt: new Date().toISOString() });
  }
} else {
  const evidence = `${root}/${row.slug}/source-access-control.json`;
  const content = fs.readFileSync(evidence, 'utf8');

  JSON.parse(content);
  control.pendingPriorOwners = control.pendingPriorOwners.filter((item) => item !== component);
  control.inProgressOwners = control.inProgressOwners.filter((item) => item.component !== component);
  control.resolvedOwners = control.resolvedOwners.filter((item) => item.component !== component);
  control.resolvedOwners.push({ component, agent: row.agent, reviewedAt: new Date().toISOString(), evidence, sha256: crypto.createHash('sha256').update(content).digest('hex'), note: 'Original independent component owner reconciled accessible official browser sources; outcome and limits are retained in the owner report.' });
}

fs.writeFileSync(file, `${JSON.stringify(control, null, 2)}\n`);
console.log(JSON.stringify({ action, component, remaining: control.pendingPriorOwners.length, running: control.inProgressOwners.map((item) => item.component) }));
