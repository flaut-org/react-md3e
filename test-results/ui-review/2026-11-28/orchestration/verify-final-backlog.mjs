import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = 'test-results/ui-review/2026-11-28';
const read = (name) => JSON.parse(fs.readFileSync(`${root}/catalog/${name}`, 'utf8'));
const manifest = read('issue-manifest.json');
const journal = read('created-issues.json');
const publication = read('asset-publication.json');
const pages = JSON.parse(execFileSync('gh', ['api', '--paginate', '--slurp', 'repos/flaut-org/react-md3e/issues?state=all&per_page=100'], { encoding: 'utf8', maxBuffer: 30 * 1024 * 1024 }));
const issues = pages.flat().filter((issue) => !issue.pull_request);
const failures = [];
const auditedNumbers = new Set();

if (journal.length !== manifest.length || journal.some((entry) => !entry.verified)) {
  failures.push('Every manifest entry must already have its individual metadata and inline-image verification.');
}

for (const item of manifest) {
  const entry = journal.find((record) => record.id === item.id);
  const body = fs.readFileSync(item.bodyFile, 'utf8');
  const matching = issues.filter((issue) => issue.body?.includes(`Audit finding: \`${item.id}\``) && issue.body.includes(publication.commit));

  if (matching.length !== 1 || !entry || matching[0].number !== entry.number) {
    failures.push(`${item.id}: expected exactly one journaled Issue.`);
    continue;
  }

  const issue = matching[0];
  const normalize = (text) => text.replaceAll('\r\n', '\n');

  if (issue.title !== item.title || normalize(issue.body) !== normalize(body)) {
    failures.push(`${item.id}: final content changed.`);
  }

  if (issue.milestone?.number !== 1 || JSON.stringify(issue.labels.map((label) => label.name).sort()) !== JSON.stringify([...item.labels].sort())) {
    failures.push(`${item.id}: final labels or milestone differ.`);
  }

  if (entry.images.length !== item.images.length || entry.images.some((image) => !/^200\s+image\//i.test(image.response))) {
    failures.push(`${item.id}: incomplete individual inline-image receipt.`);
  }

  auditedNumbers.add(issue.number);
}

const result = {
  checkedAt: new Date().toISOString(),
  repository: 'flaut-org/react-md3e',
  auditedSourceCommit: '7d51532e4ab8785c9ccca063079a47de7272f435',
  evidenceCommit: publication.commit,
  manifestSha256: crypto.createHash('sha256').update(fs.readFileSync(`${root}/catalog/issue-manifest.json`)).digest('hex'),
  expectedIssues: manifest.length,
  verifiedIssues: journal.filter((entry) => entry.verified).length,
  uniqueIssueNumbers: auditedNumbers.size,
  individuallyVerifiedInlineAttachments: journal.reduce((total, entry) => total + (entry.images?.length ?? 0), 0),
  allStateRepositoryIssueCount: issues.length,
  additionalNonAuditIssues: issues.filter((issue) => !auditedNumbers.has(issue.number)).map((issue) => ({ number: issue.number, title: issue.title, url: issue.html_url })),
  failures,
  result: failures.length ? 'FAIL' : 'PASS',
};

fs.writeFileSync(`${root}/catalog/final-backlog-verification.json`, `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result, null, 2));

if (failures.length) {
  process.exitCode = 1;
}
