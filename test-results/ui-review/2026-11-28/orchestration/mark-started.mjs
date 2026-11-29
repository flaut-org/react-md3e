import fs from 'node:fs';

const file = 'test-results/ui-review/2026-11-28/catalog/audit-state.json';
const state = JSON.parse(fs.readFileSync(file, 'utf8'));
const row = state.components.find((component) => component.component === process.argv[2]);

if (!row) {
  throw new Error(`Unknown public component: ${process.argv[2]}`);
}

if (row.status === 'pending') {
  row.status = 'running';
}

row.agent = `qa_${row.slug.replaceAll('-', '_')}`;
row.agentType = 'ui-qa';
row.markedRunningAt = new Date().toISOString();
fs.writeFileSync(file, `${JSON.stringify(state, null, 2)}\n`);
console.log(`${row.component}: ${row.agent}`);
