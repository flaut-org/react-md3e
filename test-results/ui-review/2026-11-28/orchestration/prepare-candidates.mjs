import fs from 'node:fs';

const root = 'test-results/ui-review/2026-11-28';
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`, 'utf8'));
const decisions = JSON.parse(fs.readFileSync(`${root}/catalog/review-decisions.json`, 'utf8'));
const candidates = [];

for (const row of state.components) {
  const file = `${root}/${row.slug}/findings.json`;

  if (!fs.existsSync(file)) {
    continue;
  }

  const findings = JSON.parse(fs.readFileSync(file, 'utf8'));

  for (const finding of findings) {
    const key = `${row.component}:${finding.id}`;
    const decision = decisions[key] ?? { disposition: 'unreviewed', labels: [] };

    candidates.push({
      ...finding,
      ...decision,
      key,
      auditReports: [`${root}/${row.slug}/report.md`],
      initialInventories: [`${root}/${row.slug}/initial-inventory.md`],
    });
  }
}

fs.writeFileSync(`${root}/catalog/candidate-ledger.json`, `${JSON.stringify(candidates, null, 2)}\n`);
console.log(JSON.stringify({
  candidates: candidates.length,
  reviewed: candidates.filter((finding) => finding.disposition !== 'unreviewed').length,
  unreviewed: candidates.filter((finding) => finding.disposition === 'unreviewed').map((finding) => ({ key: finding.key, title: finding.title, severity: finding.severity, confidence: finding.confidence })),
}, null, 2));
