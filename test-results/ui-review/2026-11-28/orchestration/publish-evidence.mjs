import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = 'test-results/ui-review/2026-11-28';
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`));

if (state.components.length !== 77 || state.components.some((row) => row.status !== 'reported')) {
  throw new Error('Publish the consolidated evidence only after all 77 independent reports and final handoffs.');
}

for (const [file, field] of [
  ['official-source-access-control.json', 'pendingPriorOwners'],
  ['native-contract-followups.json', 'pendingOwners'],
  ['native-form-reset-followups.json', 'pendingOwners'],
  ['additional-owner-followups.json', 'pendingOwners'],
]) {
  if (JSON.parse(fs.readFileSync(`${root}/catalog/${file}`))[field].length) {
    throw new Error(`Complete the original-owner closure queue: ${file}`);
  }
}

const stage = JSON.parse(fs.readFileSync(`${root}/catalog/evidence-stage.json`));

if (!stage.directory.startsWith('/private/tmp/react-md3e-qa-evidence-') || stage.branch === 'main') {
  throw new Error('Publication must use the dedicated temporary evidence repository/branch.');
}

const git = (args) => execFileSync('git', args, { cwd: stage.directory, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
const branch = git(['branch', '--show-current']).trim();

if (branch !== stage.branch) {
  throw new Error('The staged evidence branch changed unexpectedly.');
}

const publicationFile = `${root}/catalog/asset-publication.json`;

if (fs.existsSync(publicationFile)) {
  throw new Error('Immutable evidence was already published; use a deliberate follow-up commit for final reports.');
}

const remote = 'https://github.com/flaut-org/react-md3e.git';
const auth = ['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential'];
const existing = git([...auth, 'ls-remote', '--heads', remote, `refs/heads/${branch}`]).trim();

if (existing) {
  throw new Error('The proposed remote evidence branch already exists; inspect it instead of overwriting.');
}

const finalCatalogFiles = ['evidence-stage.json', 'evidence-files.json', 'publication-exclusions.json', 'local-source-downloads.json'];

for (const name of finalCatalogFiles) {
  const source = `${root}/catalog/${name}`;
  fs.copyFileSync(source, `${stage.directory}/${source}`);
}

git(['add', '--force', '--all']);
const changes = git(['diff', '--cached', '--stat']);
fs.writeFileSync(`${root}/orchestration/evidence-staged-stat.txt`, changes);

if (!process.argv.includes('--publish-reviewed-tree')) {
  console.log(`Prepared the staged tree for review. Inspect ${root}/orchestration/evidence-staged-stat.txt before the explicit publication command.`);
  process.exit(0);
}

git(['-c', 'user.name=Codex UI QA', '-c', 'user.email=codex-ui-qa@users.noreply.github.com', 'commit', '-m', 'Add independent component QA evidence without changing the product branch']);
const commit = git(['rev-parse', 'HEAD']).trim();
git([...auth, 'push', remote, `HEAD:refs/heads/${branch}`]);
const publication = {
  repository: 'flaut-org/react-md3e',
  branch,
  commit,
  publishedAt: new Date().toISOString(),
  files: stage.files,
  bytes: stage.bytes,
  evidenceManifestSha256: crypto.createHash('sha256').update(fs.readFileSync(`${root}/catalog/evidence-files.json`)).digest('hex'),
  baselineUpdates: false,
  productBranchModified: false,
};
fs.writeFileSync(publicationFile, `${JSON.stringify(publication, null, 2)}\n`);
console.log(JSON.stringify(publication));
