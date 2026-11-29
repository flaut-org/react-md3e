import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = 'test-results/ui-review/2026-11-28';
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`, 'utf8'));
const rows = [];
const errors = [];
const inventoryFile = `${root}/catalog/initial-inventory-integrity.json`;
const inventories = fs.existsSync(inventoryFile) ? JSON.parse(fs.readFileSync(inventoryFile, 'utf8')) : {};

for (const component of state.components) {
  const directory = `${root}/${component.slug}`;
  const summaryFile = `${directory}/summary.json`;
  const initialFile = `${directory}/initial-inventory.md`;
  let inventoryHash;

  if (fs.existsSync(initialFile)) {
    inventoryHash = crypto.createHash('sha256').update(fs.readFileSync(initialFile)).digest('hex');

    if (!inventories[component.component]) {
      const metadata = fs.statSync(initialFile);

      inventories[component.component] = { path: initialFile, sha256: inventoryHash, firstObservedAt: new Date().toISOString(), filesystemBirthtime: metadata.birthtime.toISOString(), filesystemMtime: metadata.mtime.toISOString(), summaryAlreadyExistedWhenFirstObserved: fs.existsSync(summaryFile), scope: 'Parent first-observation hash; this alone does not prove pre-UI chronology.' };
    } else if (inventories[component.component].sha256 !== inventoryHash) {
      errors.push(`${component.component}: initial inventory changed after its first parent integrity capture.`);
    }
  }

  if (!fs.existsSync(summaryFile)) {
    continue;
  }

  const summary = JSON.parse(fs.readFileSync(summaryFile, 'utf8'));
  const findings = JSON.parse(fs.readFileSync(`${directory}/findings.json`, 'utf8'));
  const checklist = Array.isArray(summary.checklist) ? summary.checklist : Object.values(summary.checklist ?? {});
  const discovery = Date.parse(summary.discoverySavedAt);
  const firstUi = Date.parse(summary.firstUiCheckAt);
  const issues = [];

  if (summary.component !== component.component) {
    issues.push('Component identity does not match its catalog assignment.');
  }

  if (!Number.isFinite(discovery) || !Number.isFinite(firstUi) || discovery >= firstUi) {
    issues.push('Missing or nonpreceding recorded discovery timestamp.');
  }

  if (checklist.length !== 15) {
    issues.push(`Expected fifteen workflow dispositions; found ${checklist.length}.`);
  }

  if (summary.findingsCount !== findings.length) {
    issues.push('Findings count differs from findings.json.');
  }

  const ids = findings.map((finding) => finding.id);

  if (new Set(ids).size !== ids.length) {
    issues.push('Duplicate finding IDs in one component.');
  }

  for (const file of ['initial-inventory.md', 'report.md']) {
    if (!fs.existsSync(`${directory}/${file}`)) {
      issues.push(`Missing ${file}.`);
    }
  }

  const declaredHash = summary.initialInventorySha256 ?? summary.inventorySha256;

  if (declaredHash && declaredHash !== inventoryHash) {
    issues.push('Initial inventory hash differs from the recorded immutable hash.');
  }

  const paths = new Set([...(summary.imagesViewed ?? []), ...findings.flatMap((finding) => finding.evidence ?? [])]);

  for (const file of paths) {
    if (typeof file !== 'string' || path.isAbsolute(file) || file.split('/').includes('..') || !file.startsWith(`${root}/`)) {
      issues.push(`Invalid diagnostic artifact path: ${JSON.stringify(file)}.`);
    } else if (!fs.existsSync(file)) {
      issues.push(`Missing diagnostic artifact: ${file}.`);
    }
  }

  rows.push({
    component: component.component,
    agent: component.agent,
    result: summary.overallResult ?? summary.overall ?? summary.result ?? summary.status,
    discoverySavedAt: summary.discoverySavedAt,
    firstUiCheckAt: summary.firstUiCheckAt,
    initialInventorySha256: inventoryHash,
    checklistDispositions: checklist.length,
    findings: findings.length,
    independentlyViewedImages: new Set(summary.imagesViewed ?? []).size,
    evidenceIntegrity: issues.length ? 'FAIL' : 'PASS',
    issues,
  });

  errors.push(...issues.map((issue) => `${component.component}: ${issue}`));
}

const result = {
  note: 'This validates handoff metadata, not component correctness or execution authenticity. PASS here is evidence-integrity scope only.',
  expectedComponents: state.components.length,
  reportsExamined: rows.length,
  rows,
  errors,
};

fs.writeFileSync(`${root}/catalog/deliverable-validation.json`, `${JSON.stringify(result, null, 2)}\n`);
fs.writeFileSync(inventoryFile, `${JSON.stringify(inventories, null, 2)}\n`);
console.log(JSON.stringify({ reports: rows.length, expected: state.components.length, errors }, null, 2));

if (errors.length) {
  process.exitCode = 1;
}
