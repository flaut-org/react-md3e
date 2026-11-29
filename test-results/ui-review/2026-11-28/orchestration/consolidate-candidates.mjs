import fs from 'node:fs';

const root = 'test-results/ui-review/2026-11-28';
const candidates = JSON.parse(fs.readFileSync(`${root}/catalog/candidate-ledger.json`, 'utf8'));
const overrides = JSON.parse(fs.readFileSync(`${root}/catalog/group-overrides.json`, 'utf8'));
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`, 'utf8'));
const existingLabels = new Set(JSON.parse(fs.readFileSync(`${root}/catalog/github-labels.json`, 'utf8')).map((label) => label.name));
const groups = new Map();
const resolved = [];
const results = [];

if (candidates.some((finding) => finding.disposition === 'unreviewed')) {
  throw new Error('Every finding needs an explicit consolidation review decision.');
}

for (const finding of candidates) {
  if (finding.disposition !== 'create') {
    resolved.push({ key: finding.key, disposition: finding.disposition, reason: finding.reason, existingIssue: finding.existingIssue });
    continue;
  }

  const key = finding.group ?? finding.key;
  const members = groups.get(key) ?? [];

  members.push(finding);
  groups.set(key, members);
}

function unique(members, field) {
  return [...new Set(members.flatMap((member) => member[field] ?? []))];
}

for (const [group, members] of groups) {
  const override = overrides[group] ?? {};
  const primary = members.find((member) => member.key === override.primaryKey) ?? members[0];
  const id = `QA-${String(results.length + 1).padStart(3, '0')}`;
  const result = {
    ...primary,
    ...override,
    id,
    disposition: 'create',
    group,
    sourceFindings: members.map((member) => member.key),
    affectedComponents: [...new Set([...unique(members, 'affectedComponents'), ...(override.additionalAffectedComponents ?? [])])],
    invariantIds: [...new Set([...unique(members, 'invariantIds'), ...(override.additionalInvariantIds ?? [])])],
    sources: override.sources ?? [...new Map([...members.flatMap((member) => member.sources ?? []), ...(override.additionalSources ?? [])].map((source) => [JSON.stringify(source), source])).values()],
    evidence: override.evidenceFiles ?? [...new Set([...unique(members, 'evidence'), ...(override.additionalEvidence ?? [])])],
    auditReports: [...new Set([...unique(members, 'auditReports'), ...(override.additionalAuditReports ?? [])])],
    initialInventories: [...new Set([...unique(members, 'initialInventories'), ...(override.additionalInitialInventories ?? [])])],
    acceptanceCriteria: override.acceptanceCriteria ?? unique(members, 'acceptanceCriteria'),
    regressionRecommendations: override.regressionRecommendations ?? unique(members, 'regressionRecommendations'),
  };

  if (override.evidenceImages) {
    result.evidence = [...override.evidenceImages, ...result.evidence.filter((file) => !/\.(png|jpe?g|gif|webp)$/i.test(file))];
  }

  const affectedLabels = result.affectedComponents
    .map((component) => state.components.find((row) => row.component === component))
    .filter(Boolean)
    .map((component) => `component: ${component.slug}`)
    .filter((label) => existingLabels.has(label));

  result.labels = [...new Set([...(result.labels ?? []), ...affectedLabels])];

  if (!result.title.startsWith('[') && !result.affectedComponents.some((component) => result.title.toLowerCase().includes(component.toLowerCase()))) {
    result.title = `[${result.affectedComponents.join(', ')}] ${result.title}`;
  }

  if (members.length > 1 && !override.consolidationRationale) {
    throw new Error(`${group}: shared findings need a written common-mechanism consolidation rationale`);
  }

  results.push(result);

  for (const member of members) {
    resolved.push({ key: member.key, disposition: members.length > 1 ? 'merged' : 'create', issueFinding: id, reason: override.consolidationRationale ?? 'Independent actionable finding.' });
  }
}

fs.writeFileSync(`${root}/catalog/consolidated-findings.json`, `${JSON.stringify(results, null, 2)}\n`);
fs.writeFileSync(`${root}/catalog/finding-dispositions.json`, `${JSON.stringify(resolved, null, 2)}\n`);
console.log(JSON.stringify({ rawFindings: candidates.length, consolidatedIssues: results.length, explicitlyDisposed: resolved.length }));
