import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = 'test-results/ui-review/2026-11-28';
const sourceCommit = '7d51532e4ab8785c9ccca063079a47de7272f435';
const templatePath = '.github/ISSUE_TEMPLATE/ui-qa-audit.md';
const template = fs.readFileSync(templatePath, 'utf8');
const headings = [...template.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
const templateHash = crypto.createHash('sha256').update(template).digest('hex');
const findings = JSON.parse(fs.readFileSync(`${root}/catalog/consolidated-findings.json`, 'utf8'));
const preview = process.argv.includes('--preview');
const publication = preview ? { commit: 'EVIDENCE_COMMIT_PENDING' } : JSON.parse(fs.readFileSync(`${root}/catalog/asset-publication.json`, 'utf8'));

if (!preview && !/^[a-f0-9]{40}$/.test(publication.commit ?? '')) {
  throw new Error('Published issue bodies require a real immutable evidence commit.');
}
const availableLabels = new Set(
  JSON.parse(fs.readFileSync(`${root}/catalog/github-labels.json`, 'utf8')).map((label) => label.name),
);
const outputDir = `${root}/${preview ? 'issue-previews' : 'issues'}`;
const viewedImages = new Set();
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`, 'utf8'));

for (const row of state.components) {
  const file = `${root}/${row.slug}/summary.json`;

  if (fs.existsSync(file)) {
    for (const image of JSON.parse(fs.readFileSync(file, 'utf8')).imagesViewed ?? []) {
      viewedImages.add(image);
    }
  }
}

fs.mkdirSync(outputDir, { recursive: true });

function artifactUrl(file, raw = false) {
  const relative = file.replace(/^\.\//, '');

  if (!fs.existsSync(relative)) {
    throw new Error(`Missing evidence: ${relative}`);
  }

  const encoded = relative.split('/').map((segment) => encodeURIComponent(segment).replace(/[!'()*]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`)).join('/');

  return raw
    ? `https://raw.githubusercontent.com/flaut-org/react-md3e/${publication.commit}/${encoded}`
    : `https://github.com/flaut-org/react-md3e/blob/${publication.commit}/${encoded}`;
}

function list(value, checkboxes = false) {
  const items = Array.isArray(value) ? value : [value];

  return items.filter(Boolean).map((item) => `- ${checkboxes ? '[ ] ' : ''}${item}`).join('\n');
}

function prose(value) {
  if (typeof value === 'string') {
    return value;
  }

  const display = (entry) => {
    if (Array.isArray(entry)) {
      return entry.map(display).join('; ');
    }

    if (entry && typeof entry === 'object') {
      return Object.entries(entry).map(([key, field]) => `${key}: ${display(field)}`).join(', ');
    }

    return String(entry);
  };

  return Object.entries(value).map(([key, entry]) => `- **${key}**: ${display(entry)}`).join('\n');
}

function visibleMarkdown(value) {
  return String(value)
    .split(/(```[\s\S]*?```|`[^`\n]*`)/g)
    .map((part, index) => index % 2 ? part : part.replace(/<(?=[A-Za-z/])/g, '&lt;'))
    .join('');
}

const manifest = [];

for (const finding of findings) {
  if (finding.disposition !== 'create') {
    continue;
  }

  const required = [
    'id', 'component', 'title', 'category', 'severity', 'priority', 'confidence', 'description',
    'expected', 'actual', 'environment', 'suggestedSolution', 'acceptanceCriteria', 'regressionRecommendations',
  ];

  for (const field of required) {
    if (!finding[field] || (Array.isArray(finding[field]) && finding[field].length === 0)) {
      throw new Error(`${finding.id}: missing ${field}`);
    }
  }

  if (finding.confidence === 'confirmed' && !finding.steps?.length) {
    throw new Error(`${finding.id}: a confirmed defect requires reproduction/captured-transient instructions`);
  }

  if (!finding.labels?.length || finding.labels.some((label) => !availableLabels.has(label))) {
    throw new Error(`${finding.id}: use existing repository labels`);
  }

  const artifacts = [...new Set(finding.evidence ?? [])];
  const images = artifacts.filter((file) => /\.(png|jpe?g|gif|webp)$/i.test(file));
  const rawEvidence = artifacts.filter((file) => !images.includes(file));

  if (images.some((file) => !viewedImages.has(file))) {
    throw new Error(`${finding.id}: every inline image must be in an independent reviewer's imagesViewed evidence`);
  }

  if (['visual defect', 'specification deviation'].includes(finding.category) && !images.length) {
    throw new Error(`${finding.id}: visual findings need inspected inline image evidence`);
  }

  const evidence = images.map((file) => {
    const owner = state.components.find((component) => file.startsWith(`${root}/${component.slug}/`));
    const caption = finding.evidenceCaptions?.[file] ?? `${owner?.component ?? finding.component}: ${file.split('/').slice(-2).join('/')}`;

    const alt = caption.replaceAll('\\', '\\\\').replaceAll('[', '\\[').replaceAll(']', '\\]');

    return `![${alt}](${artifactUrl(file, true)})\n\n*${caption}*`;
  });

  if (images.length) {
    evidence.push('These diagnostic images were opened and visually inspected by the independent component reviewer.');
  }

  if (!images.length && finding.nonvisualRationale) {
    evidence.push(finding.nonvisualRationale);
  }

  if (rawEvidence.length) {
    evidence.push(list(rawEvidence.map((file) => `[${path.basename(file)}](${artifactUrl(file)})`)));
  }

  const references = (finding.sources ?? []).map((source) => {
    const url = typeof source === 'string' ? source : source.url;
    const note = typeof source === 'string' ? source : source.note ?? source.url;
    const resolved = /^https?:/.test(url)
      ? url
      : `https://github.com/flaut-org/react-md3e/blob/${sourceCommit}/${url}`;

    return `[${note}](${resolved})`;
  });
  const components = finding.affectedComponents?.length ? finding.affectedComponents : [finding.component];
  const sections = {
    'Component': `${components.join(', ')}.\n\nAudited source: [\`${sourceCommit.slice(0, 12)}\`](https://github.com/flaut-org/react-md3e/commit/${sourceCommit}).`,
    'Category': `${finding.category}. Confidence: **${finding.confidence}**.`,
    'Severity / Priority': `**${finding.severity} / ${finding.priority}**. ${finding.impact ?? ''}`.trim(),
    'Description': `${finding.description}\n\nAudit invariant IDs: ${(finding.invariantIds ?? []).join(', ') || 'See linked discovery inventory'}.`,
    'Steps to reproduce': finding.steps?.length
      ? finding.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')
      : `Not applicable to this ${finding.category}: ${finding.useCase ?? finding.description}`,
    'Expected behavior': finding.expected,
    'Actual behavior': finding.actual,
    'Screenshots / visual evidence': evidence.join('\n\n') || finding.nonvisualRationale || 'This is a nonvisual finding. The linked public contract and audit evidence establish the observation or capability gap; a screenshot would not add a discriminating check.',
    'Environment': prose(finding.environment),
    'Specification reference': (list(references) || finding.rationale || 'Derived from the component purpose and public contract; see the linked discovery inventory.') + (finding.evidenceIndex ? `\n\n[Per-owner public contracts, exact scopes and corroboration](${artifactUrl(finding.evidenceIndex)}).` : ''),
    'Root cause': finding.rootCause || 'Unknown.',
    'Suggested solution': finding.suggestedSolution,
    'Acceptance criteria': list(finding.acceptanceCriteria, true),
    'Regression testing recommendations': list(finding.regressionRecommendations),
  };
  const reportLinks = finding.evidenceIndex
    ? [`[All independent owner reports and evidence](${artifactUrl(finding.evidenceIndex)})`]
    : (finding.auditReports ?? []).map((file) => `[${file.split('/').at(-2)} independent audit](${artifactUrl(file)})`);
  const body = headings.map((heading) => {
    if (!sections[heading]) {
      throw new Error(`${finding.id}: template section ${heading} missing`);
    }

    return `## ${heading}\n\n${visibleMarkdown(sections[heading])}`;
  }).join('\n\n') + `\n\n---\n\n${reportLinks.join(' · ')}\n\nGenerated from the repository UI QA audit issue template (SHA-256 \`${templateHash}\`). Audit finding: \`${finding.id}\`. Full Figma parity, physical-device testing and unexecuted scenarios are not claimed.\n`;

  if (Buffer.byteLength(body, 'utf8') > 60000) {
    throw new Error(`${finding.id}: curate the Issue below the60KB editorial budget; retain full per-owner corroboration in a linked durable evidence index.`);
  }

  const bodyFile = `${outputDir}/${finding.id}.md`;

  fs.writeFileSync(bodyFile, body);
  manifest.push({ id: finding.id, title: finding.title, labels: finding.labels, milestone: '1.0.0 stable release', bodyFile, images: images.map((file) => ({ file, url: artifactUrl(file, true) })) });
}

fs.writeFileSync(`${root}/catalog/${preview ? 'issue-preview-manifest' : 'issue-manifest'}.json`, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Rendered ${manifest.length} ${preview ? 'unpublished preview' : 'reviewable published-evidence'} issue bodies using all ${headings.length} template sections.`);
