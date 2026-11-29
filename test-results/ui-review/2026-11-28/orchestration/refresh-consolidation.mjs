import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const root = 'test-results/ui-review/2026-11-28';
const run = (name, ...args) => {
  const result = spawnSync(process.execPath, [`${root}/orchestration/${name}.mjs`, ...args], { stdio: 'inherit' });

  if (result.error || result.status !== 0) {
    throw result.error ?? new Error(`${name} exited ${result.status}; later publication drafts were not refreshed.`);
  }
};

run('summarize-progress', '--compact');
run('validate-deliverables');
run('prepare-candidates');

const candidates = JSON.parse(fs.readFileSync(`${root}/catalog/candidate-ledger.json`, 'utf8'));
const unreviewed = candidates.filter((finding) => finding.disposition === 'unreviewed').map((finding) => finding.key);

if (unreviewed.length) {
  throw new Error(`New handoffs require manual review before refreshing drafts: ${unreviewed.join(', ')}`);
}

run('curate-native-hidden', '--apply');
run('consolidate-candidates');
run('validate-source-links');
run('render-issues', '--preview');
run('render-report', '--draft');
