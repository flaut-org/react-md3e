import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = 'test-results/ui-review/2026-11-28';
const read = (file) => JSON.parse(fs.readFileSync(`${root}/catalog/${file}`));
const state = read('audit-state.json');
const stats = read('final-statistics.json');
const findings = read('consolidated-findings.json');
const journal = read('created-issues.json');
const publication = read('asset-publication.json');
const stage = read('evidence-stage.json');

if (state.components.length !== 77 || state.components.some((row) => row.status !== 'reported') || stats.draft || stats.completedComponents !== 77) {
  throw new Error('Only the completed 77-component final report may be published.');
}

if (journal.length !== findings.length || journal.some((item) => !item.verified) || stats.verifiedIssues !== findings.length) {
  throw new Error('Every final Issue must have verified metadata and inline images.');
}

if (!/^[a-f0-9]{40}$/.test(publication.commit) || !stage.directory.startsWith('/private/tmp/react-md3e-qa-evidence-') || stage.branch !== publication.branch || stage.branch === 'main') {
  throw new Error('Keep final publication in the dedicated evidence repository and preserve its immutable image commit.');
}

const git = (args) => execFileSync('git', args, { cwd: stage.directory, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });

if (git(['branch', '--show-current']).trim() !== stage.branch) {
  throw new Error('Unexpected evidence branch.');
}

git(['merge-base', '--is-ancestor', publication.commit, 'HEAD']);

for (const name of ['evidence-stage.json', 'evidence-files.json', 'publication-exclusions.json', 'local-source-downloads.json']) {
  const relative = `${root}/catalog/${name}`;
  fs.copyFileSync(relative, `${stage.directory}/${relative}`);
}

git(['add', '--force', '--all']);
fs.writeFileSync(`${root}/orchestration/final-evidence-staged-stat.txt`, git(['diff', '--cached', '--stat']));

if (!process.argv.includes('--publish-reviewed-tree')) {
  console.log('Final evidence tree staged for agent review; no commit or push performed.');
  process.exit(0);
}

if (git(['diff', '--cached', '--name-only']).trim()) {
  git(['-c', 'user.name=Codex UI QA', '-c', 'user.email=codex-ui-qa@users.noreply.github.com', 'commit', '-m', 'Publish complete QA report and verified GitHub backlog']);
}

const commit = git(['rev-parse', 'HEAD']).trim();
const remote = 'https://github.com/flaut-org/react-md3e.git';
const auth = ['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential'];
git([...auth, 'push', remote, `HEAD:refs/heads/${stage.branch}`]);

const remoteHead = git([...auth, 'ls-remote', '--heads', remote, `refs/heads/${stage.branch}`]).trim().split(/\s+/)[0];

if (remoteHead !== commit) {
  throw new Error('Final remote evidence commit did not match the reviewed local HEAD.');
}

publication.finalReportCommit = commit;
publication.finalReportPublishedAt = new Date().toISOString();
publication.finalReportUrl = `https://github.com/flaut-org/react-md3e/blob/${commit}/${root}/consolidated-report.ru.md`;
fs.writeFileSync(`${root}/catalog/asset-publication.json`, `${JSON.stringify(publication, null, 2)}\n`);
console.log(JSON.stringify({ commit, imageCommit: publication.commit, report: publication.finalReportUrl, verifiedIssues: journal.length }));
