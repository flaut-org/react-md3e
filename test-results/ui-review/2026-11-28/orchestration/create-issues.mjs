import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';

const root = 'test-results/ui-review/2026-11-28';
const repo = 'flaut-org/react-md3e';
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`, 'utf8'));
const manifest = JSON.parse(fs.readFileSync(`${root}/catalog/issue-manifest.json`, 'utf8'));
const publication = JSON.parse(fs.readFileSync(`${root}/catalog/asset-publication.json`, 'utf8'));
const journalPath = `${root}/catalog/created-issues.json`;
const journal = fs.existsSync(journalPath) ? JSON.parse(fs.readFileSync(journalPath, 'utf8')) : [];
const assetChecks = new Map();
const controls = JSON.parse(fs.readFileSync(`${root}/catalog/evidence-controls.json`, 'utf8'));
const officialSources = JSON.parse(fs.readFileSync(`${root}/catalog/official-source-access-control.json`, 'utf8'));
const nativeContracts = JSON.parse(fs.readFileSync(`${root}/catalog/native-contract-followups.json`, 'utf8'));
const formResetPath = `${root}/catalog/native-form-reset-followups.json`;
const formReset = fs.existsSync(formResetPath) ? JSON.parse(fs.readFileSync(formResetPath, 'utf8')) : { pendingOwners: [] };
const additionalPath = `${root}/catalog/additional-owner-followups.json`;
const additional = fs.existsSync(additionalPath) ? JSON.parse(fs.readFileSync(additionalPath, 'utf8')) : { pendingOwners: [] };

if (state.components.length !== 77 || state.components.some((component) => component.status !== 'reported')) {
  throw new Error('All 77 separate component audits must be reported before issue creation.');
}

if (!/^[a-f0-9]{40}$/.test(publication.commit ?? '')) {
  throw new Error('Issue creation/recovery requires the published immutable evidence commit.');
}

if (controls.cacheIssue.pendingRechecks.length) {
  throw new Error('Diagnostic-cache adequacy rechecks must be resolved before creating Issues.');
}

if (officialSources.pendingPriorOwners.length) {
  throw new Error('Previously completed owners must reconcile the newly accessible official browser specifications before issue creation.');
}

if (nativeContracts.pendingOwners.length) {
  throw new Error('Bounded prior-owner native-contract followups must have an explicit positive, negative or inapplicable disposition.');
}

if (formReset.pendingOwners.length) {
  throw new Error('Bounded uncontrolled native-form-reset followups must have an explicit evidence-backed disposition.');
}

if (additional.pendingOwners.length) {
  throw new Error('Observed cross-owner or feasible declared-coverage leads still require original-owner closure.');
}

function gh(args) {
  return execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
}

function save() {
  fs.writeFileSync(journalPath, `${JSON.stringify(journal, null, 2)}\n`);
}

// Recover the narrow create-response/journal-write interruption window without duplicate Issues.
// This does not replace semantic deduplication against the complete repository backlog.
const existingPages = JSON.parse(gh(['api', '--paginate', '--slurp', `repos/${repo}/issues?state=all&per_page=100`]));
const existingIssues = existingPages.flat().filter((issue) => !issue.pull_request);
fs.writeFileSync(`${root}/catalog/github-issues-precreation.json`, `${JSON.stringify(existingIssues, null, 2)}\n`);

const dedupPath = `${root}/catalog/github-dedup-review.json`;

if (!fs.existsSync(dedupPath)) {
  throw new Error('Review the complete all-state GitHub backlog against the final consolidated findings before creating Issues.');
}

const dedup = JSON.parse(fs.readFileSync(dedupPath, 'utf8'));
const consolidatedHash = crypto.createHash('sha256').update(fs.readFileSync(`${root}/catalog/consolidated-findings.json`)).digest('hex');

if (dedup.consolidatedSha256 !== consolidatedHash) {
  throw new Error('Consolidated findings changed after the semantic duplicate review; review the new final batch first.');
}

const reviewedExisting = new Map(dedup.reviewedExistingIssues.map((issue) => [issue.number, issue]));

for (const issue of existingIssues) {
  const sameBatch = manifest.some((item) => issue.body?.includes(`Audit finding: \`${item.id}\``) && issue.body.includes(publication.commit));

  if (sameBatch) {
    continue;
  }

  const reviewed = reviewedExisting.get(issue.number);
  const bodySha256 = crypto.createHash('sha256').update(issue.body ?? '').digest('hex');

  if (!reviewed || reviewed.title !== issue.title || reviewed.bodySha256 !== bodySha256) {
    throw new Error(`Existing Issue #${issue.number} is new or changed since the semantic duplicate review; inspect it before creating this batch.`);
  }
}

for (const item of manifest) {
  const body = fs.readFileSync(item.bodyFile, 'utf8');
  let record = journal.find((entry) => entry.id === item.id);

  if (!record) {
    const marker = `Audit finding: \`${item.id}\``;
    const matches = existingIssues.filter((issue) => issue.body?.includes(marker) && issue.body.includes(publication.commit));

    if (matches.length > 1) {
      throw new Error(`${item.id}: multiple existing Issues match this immutable audit batch; resolve duplicates before continuing.`);
    }

    if (matches.length === 1) {
      const existing = matches[0];

      if (existing.body.replaceAll('\r\n', '\n') !== body.replaceAll('\r\n', '\n') || existing.title !== item.title) {
        throw new Error(`${item.id}: existing audit Issue differs from the reviewed body; inspect human edits instead of overwriting or duplicating.`);
      }

      record = { id: item.id, url: existing.html_url, createdAt: existing.created_at, recoveredUnjournaledIssue: true, recoveredAt: new Date().toISOString(), verified: false };
    } else {
      const args = ['issue', 'create', '--repo', repo, '--title', item.title, '--body-file', item.bodyFile, '--milestone', item.milestone];

      for (const label of item.labels) {
        args.push('--label', label);
      }

      const url = gh(args).trim();

      record = { id: item.id, url, createdAt: new Date().toISOString(), verified: false };
    }

    journal.push(record);
    save();
  }

  const issueNumber = record.url.split('/').at(-1);
  // GitHub's documented full media type returns raw and actually rendered Markdown together.
  // https://docs.github.com/en/rest/issues/issues#get-an-issue
  const readback = JSON.parse(gh(['api', '-H', 'Accept: application/vnd.github.full+json', `repos/${repo}/issues/${issueNumber}`]));
  const labels = readback.labels.map((label) => label.name).sort();

  if (readback.body.replaceAll('\r\n', '\n') !== body.replaceAll('\r\n', '\n') || readback.title !== item.title) {
    throw new Error(`${item.id}: issue content does not match the reviewed template body`);
  }

  if (JSON.stringify(labels) !== JSON.stringify([...item.labels].sort()) || readback.milestone?.number !== 1 || readback.milestone?.title !== item.milestone) {
    throw new Error(`${item.id}: incorrect labels or milestone`);
  }

  const imageChecks = [];
  const renderedImages = [...(readback.body_html ?? '').matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);

  for (const asset of item.images) {
    const tag = renderedImages.find((entry) => entry.includes(asset.url));
    const renderedUrl = tag?.match(/(?:^|\s)src="([^"]+)"/i)?.[1]?.replaceAll('&amp;', '&');

    if (!renderedUrl) {
      throw new Error(`${item.id}: GitHub did not render an inline image for ${asset.url}`);
    }

    if (!assetChecks.has(asset.url)) {
      const downloaded = execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '40', asset.url], { maxBuffer: 30 * 1024 * 1024 });
      const expected = crypto.createHash('sha256').update(fs.readFileSync(asset.file)).digest('hex');
      const actual = crypto.createHash('sha256').update(downloaded).digest('hex');

      if (actual !== expected) {
        throw new Error(`${item.id}: image URL did not return the exact local evidence bytes: ${asset.url}`);
      }

      assetChecks.set(asset.url, { url: asset.url, sha256: actual, bytes: downloaded.length, checkedAt: new Date().toISOString() });
    }

    // Reuse immutable byte hashes, but check the rendered image's availability after EVERY
    // Issue readback, including shared images already attached to an earlier Issue.
    const response = execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '40', '--output', '/dev/null', '--write-out', '%{http_code} %{content_type}', renderedUrl], { encoding: 'utf8' }).trim();

    if (!/^200\s+image\//i.test(response)) {
      throw new Error(`${item.id}: the GitHub-rendered image is unavailable or has the wrong content type: ${response}`);
    }

    imageChecks.push({ ...assetChecks.get(asset.url), renderedUrl, response, renderedCheckedAt: new Date().toISOString() });
  }

  record.number = readback.number;
  record.verified = true;
  record.verifiedAt = new Date().toISOString();
  record.labels = labels;
  record.milestone = readback.milestone;
  record.images = imageChecks;
  fs.writeFileSync(`${root}/issues/${item.id}.readback.json`, `${JSON.stringify(readback, null, 2)}\n`);
  save();
  console.log(`${item.id}: ${record.url} — content, labels, milestone and ${imageChecks.length} inline images verified`);
}
