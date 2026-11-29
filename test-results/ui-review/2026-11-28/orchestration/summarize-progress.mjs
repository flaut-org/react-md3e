import fs from 'node:fs';
import path from 'node:path';

const root = 'test-results/ui-review/2026-11-28';
const statePath = `${root}/catalog/audit-state.json`;
const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
const completed = [];
const problems = [];

for (const row of state.components) {
  const dir = `${root}/${row.slug}`;
  const required = ['initial-inventory.md', 'report.md', 'findings.json', 'summary.json'];

  if (required.every((name) => fs.existsSync(`${dir}/${name}`))) {
    try {
      const findings = JSON.parse(fs.readFileSync(`${dir}/findings.json`, 'utf8'));
      const summary = JSON.parse(fs.readFileSync(`${dir}/summary.json`, 'utf8'));

      if (!Array.isArray(findings)) {
        throw new Error('findings.json must contain an array');
      }

      row.status = 'reported';
      row.findingsCount = findings.length;
      row.confirmedCount = findings.filter((finding) => finding.confidence === 'confirmed').length;
      row.report = `${dir}/report.md`;
      row.summary = `${dir}/summary.json`;
      completed.push({ component: row.component, findings: findings.length, confirmed: row.confirmedCount });

      for (const finding of findings) {
        for (const evidence of finding.evidence ?? []) {
          const file = typeof evidence === 'string' ? evidence : evidence.path;

          if (file && !fs.existsSync(file) && !fs.existsSync(path.join(dir, file))) {
            problems.push({ component: row.component, finding: finding.id, missingEvidence: file });
          }
        }
      }

      if (!summary.imagesViewed?.length) {
        problems.push({ component: row.component, problem: 'No imagesViewed in summary.json' });
      }
    } catch (error) {
      problems.push({ component: row.component, problem: String(error) });
    }
  }
}

fs.writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`);
const compact = process.argv.includes('--compact');

console.log(JSON.stringify({
  completed: completed.length,
  total: state.components.length,
  components: compact ? undefined : completed,
  running: state.components.filter((component) => component.status === 'running').map((component) => component.component),
  problems,
}, null, 2));
