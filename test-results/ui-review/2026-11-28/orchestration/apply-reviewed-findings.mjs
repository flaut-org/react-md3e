import fs from 'node:fs';

const root = 'test-results/ui-review/2026-11-28';
const catalog = `${root}/catalog`;

export function applyReviewedFindings(component, selected) {
  const row = JSON.parse(fs.readFileSync(`${catalog}/audit-state.json`)).components.find((item) => item.component === component);

  if (!row) {
    throw new Error(`Unknown public component: ${component}`);
  }

  const findings = JSON.parse(fs.readFileSync(`${root}/${row.slug}/findings.json`));
  const summary = JSON.parse(fs.readFileSync(`${root}/${row.slug}/summary.json`));
  const viewed = new Set(summary.imagesViewed ?? []);
  const labels = new Set(JSON.parse(fs.readFileSync(`${catalog}/github-labels.json`)).map((label) => label.name));
  const path = `${catalog}/review-decisions.json`;
  const decisions = JSON.parse(fs.readFileSync(path));
  const updates = [];

  for (const [id, review] of Object.entries(selected)) {
    const finding = findings.find((item) => item.id === id);
    const key = `${component}:${id}`;

    if (!finding || !review.note) {
      throw new Error(`${key}: explicit finding selection and review rationale are required.`);
    }

    if (decisions[key] && !review.replaceExisting) {
      throw new Error(`${key}: already reviewed; refuse an implicit overwrite.`);
    }

    const disposition = review.disposition ?? 'create';
    const confidence = review.confidence ?? finding.confidence;
    const category = review.category ?? finding.category;
    const proposed = confidence === 'proposal';
    const investigation = confidence === 'investigation';
    const type = investigation ? 'maintenance' : category === 'missing feature' ? 'feature' : proposed || ['improvement', 'nice-to-have'].includes(category) ? 'enhancement' : 'bug';
    const status = investigation ? 'needs verification' : proposed ? 'needs discussion' : 'confirmed';
    const defaultLabels = [`type: ${type}`, `priority: ${review.priority ?? finding.priority}`, `status: ${status}`];
    const exactComponentLabel = `component: ${row.slug}`;

    if (labels.has(exactComponentLabel)) {
      defaultLabels.push(exactComponentLabel);
    }

    const chosenLabels = review.labels ?? [...defaultLabels, ...(review.extraLabels ?? [])];

    if (chosenLabels.some((label) => !labels.has(label))) {
      throw new Error(`${key}: use existing labels only: ${chosenLabels.filter((label) => !labels.has(label)).join(', ')}`);
    }

    const evidence = review.evidence ?? finding.evidence.filter((file) => !/\.(png|jpe?g|webp|gif)$/i.test(file) || viewed.has(file));
    const omittedImages = finding.evidence.filter((file) => /\.(png|jpe?g|webp|gif)$/i.test(file) && !evidence.includes(file));
    const { note, replaceExisting, extraLabels, ...fields } = review;

    decisions[key] = {
      ...fields,
      disposition,
      labels: [...new Set(chosenLabels)],
      evidence,
      reviewNote: note + (omittedImages.length ? ' Inline curation retains only independently attested viewed captures; omitted source images are not claimed separately inspected.' : ''),
    };
    updates.push({ key, disposition, group: review.group ?? null, omittedUnattestedImages: omittedImages });
  }

  fs.writeFileSync(path, `${JSON.stringify(decisions, null, 2)}\n`);
  console.log(JSON.stringify({ component, explicitlyReviewed: updates }, null, 2));
}
