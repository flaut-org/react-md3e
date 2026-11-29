import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const root = 'test-results/ui-review/2026-11-28';
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`));
const findings = JSON.parse(fs.readFileSync(`${root}/catalog/consolidated-findings.json`));
const paths = new Map();

for (const finding of findings) {
  for (const source of finding.sources ?? []) {
    const url = typeof source === 'string' ? source : source.url;
    let file;

    if (!/^https?:\/\//.test(url)) {
      file = url.split(/[?#]/)[0];
    } else {
      const match = url.match(/^https:\/\/github\.com\/flaut-org\/react-md3e\/blob\/([^/]+)\/(.+)$/);

      if (match && [state.head, state.head.slice(0, 12)].includes(match[1])) {
        file = decodeURIComponent(match[2].split(/[?#]/)[0]);
      }
    }

    if (file) {
      const owners = paths.get(file) ?? [];
      owners.push(finding.id);
      paths.set(file, owners);
    }
  }
}

const errors = [];

for (const [file, owners] of paths) {
  const check = spawnSync('git', ['cat-file', '-e', `${state.head}:${file}`], { stdio: 'ignore' });

  if (check.status !== 0) {
    errors.push({ file, findings: [...new Set(owners)], reason: 'Not present at the audited source commit; a local generated file is not a durable source link.' });
  }
}

fs.writeFileSync(`${root}/catalog/source-link-validation.json`, `${JSON.stringify({ at: new Date().toISOString(), sourceCommit: state.head, checkedRepositoryPaths: paths.size, errors }, null, 2)}\n`);
console.log(JSON.stringify({ checkedRepositoryPaths: paths.size, errors }));

if (errors.length) {
  process.exitCode = 1;
}
