import fs from 'node:fs';
import path from 'node:path';

const root = 'test-results/ui-review/2026-11-28';
const catalog = `${root}/catalog`;
const sourceCommit = '7d51532e4ab8785c9ccca063079a47de7272f435';
const candidates = JSON.parse(fs.readFileSync(`${catalog}/candidate-ledger.json`, 'utf8'));
const state = JSON.parse(fs.readFileSync(`${catalog}/audit-state.json`, 'utf8'));
const members = candidates.filter((finding) => finding.group === 'native-hidden-styling' && finding.disposition === 'create');
const overridesFile = `${catalog}/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(overridesFile, 'utf8'));
const group = overrides['native-hidden-styling'];
const corroborations = group.additionalCorroborations ?? [];
const indexFile = `${catalog}/native-hidden-evidence.md`;
const ownerCount = new Set(members.map((member) => member.component)).size;
const relative = (file) => path.relative(catalog, file).split(path.sep).map((segment) => encodeURIComponent(segment).replace(/[!'()*]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`)).join('/');
const visibleMarkdown = (value) => String(value).split(/(```[\s\S]*?```|`[^`\n]*`)/g)
  .map((part, index) => index % 2 ? part : part.replace(/<(?=[A-Za-z/])/g, '&lt;')).join('');
const links = members.map((member) => {
  const row = state.components.find((component) => member.key.startsWith(`${component.component}:`));
  const report = `${root}/${row.slug}/report.md`;
  const inventory = `${root}/${row.slug}/initial-inventory.md`;
  const original = `${root}/${row.slug}/findings.json`;
  const summary = JSON.parse(fs.readFileSync(`${root}/${row.slug}/summary.json`, 'utf8'));
  const inspected = new Set(summary.imagesViewed ?? []);
  const images = (member.evidence ?? []).filter((file) => /\.(png|jpe?g|webp|gif)$/i.test(file) && inspected.has(file));
  const records = (member.evidence ?? []).filter((file) => !/\.(png|jpe?g|webp|gif)$/i.test(file));
  const references = (member.sources ?? []).map((source) => {
    const url = typeof source === 'string' ? source : source.url;
    const resolved = /^https?:/.test(url) ? url : `https://github.com/flaut-org/react-md3e/blob/${sourceCommit}/${url}`;

    return `- [${typeof source === 'string' ? source : source.note ?? source.url}](${resolved})`;
  });

  return `## ${row.component} — ${member.id}\n\n${visibleMarkdown(member.description)}\n\n**Observed:** ${visibleMarkdown(member.actual)}\n\n[Independent report](${relative(report)}) · [Original finding](${relative(original)}) · [Pre-test inventory](${relative(inventory)})\n\n${images[0] ? `![${row.component} independently viewed native visibility control](${relative(images[0])})\n\n` : ''}**Additional independently viewed captures:**\n\n${images.map((file) => `- [${path.basename(file)}](${relative(file)})`).join('\n') || 'No additional visual capture needed.'}\n\n**Raw observations and reproducible consumers:**\n\n${records.map((file) => `- [${path.basename(file)}](${relative(file)})`).join('\n')}\n\n**Public contract / primary references:**\n\n${references.join('\n')}\n`;
});

const additionalLinks = corroborations.map((record) => {
  const row = state.components.find((component) => component.component === record.component);

  if (!row || !record.reviewNote || !record.actual || !record.evidence?.length) {
    throw new Error('Additional native-hidden corroboration requires explicit component, review rationale and evidence.');
  }

  const summary = JSON.parse(fs.readFileSync(`${root}/${row.slug}/summary.json`, 'utf8'));
  const viewed = new Set(summary.imagesViewed ?? []);
  const images = record.evidence.filter((file) => /\.(png|jpe?g|webp|gif)$/i.test(file) && viewed.has(file));
  const raw = record.evidence.filter((file) => !/\.(png|jpe?g|webp|gif)$/i.test(file));

  return `## ${record.component} — independently recorded composition corroboration\n\n${visibleMarkdown(record.description)}\n\n**Observed:** ${visibleMarkdown(record.actual)}\n\n**Review scope:** ${visibleMarkdown(record.reviewNote)}\n\nThis is explicitly routed integration evidence, not an invented additional raw finding.\n\n[Independent report](${relative(`${root}/${row.slug}/report.md`)}) · [Pre-test inventory](${relative(`${root}/${row.slug}/initial-inventory.md`)})\n\n${images[0] ? `![${record.component} independently viewed native visibility control](${relative(images[0])})\n\n` : ''}${raw.map((file) => `- [${path.basename(file)}](${relative(file)})`).join('\n')}\n`;
});

fs.writeFileSync(indexFile, `# Native hidden — independently verified owner evidence\n\nAudited source: [${sourceCommit}](https://github.com/flaut-org/react-md3e/commit/${sourceCommit}). ${members.length} raw findings from ${ownerCount} independent component audits are consolidated into one default-style cascade Issue, with ${corroborations.length} additional explicitly routed composition corroborations. This index preserves exact supported scopes, countercontrols, original findings, pre-test inventories and all corroborating diagnostics. Only actually inspected images appear inline. Ordinary hidden differs from until-found, deliberate caller display overrides and stateful open/invisible APIs. Passing roots/slots remain passing even where another element in the same component fails.\n\n${links.join('\n')}\n${additionalLinks.join('\n')}`);

if (process.argv.includes('--apply')) {
  const selectedImages = group.evidenceImages ?? [];

  group.evidenceIndex = indexFile;
  group.evidenceFiles = [...selectedImages, indexFile];
  group.sources = [{ url: 'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute', note: 'HTML Living Standard; ordinary hidden rendering and author stylesheet responsibility. The linked per-owner index contains each accepted public prop contract, exact source revision and native control.' }];
  group.description = 'Independent component owners reproduce one default-style cascade defect at the supported native DOM elements listed above. Ordinary hidden=true is forwarded, but authored display leaves boxes painted or occupying layout space; equivalent bare native controls disappear. Real focus, pointer and accessibility checks are retained where applicable. The linked evidence index preserves every owner’s exact variants, API scope, controls and original findings. Scope is element-specific: Calendar root, SplitButton wrapper, Avatar inner image and ordinary DialogTitle may pass while their day/action/root/fullScreen elements fail. Typography, Divider and Slider passing controls are not claimed affected. Deliberate caller display overrides, until-found and stateful open/invisible APIs remain distinct.';
  group.actual = 'Each independently evidenced failing element has ordinary hidden=true but a positive rendered box under default component presentation. Interactive affected elements remain user-operable in the scoped checks; bare controls have no rendered box or ordinary input path. Dimensions, branches, native tags and passing comparisons differ by owner and are documented in the linked evidence index; this is not a claim that every root or every visibility API fails.';
  group.regressionRecommendations = ['Use the linked exact owner fixtures, pre-test invariant IDs and bare native controls rather than only asserting that the hidden attribute was forwarded.', 'Check actual client rectangles and flow footprint, real sequential/programmatic focus, hit testing and callbacks, and accessible representation where applicable.', 'Retain root versus slot, fullScreen versus basic, button/link, image/initials and visible/hidden=false controls; do not generalize a passing wrapper to its descendants.', 'Verify supported Chromium, Firefox and WebKit paths and preserve normal visible interactions, child state and actual fixture-version preconditions.', 'Preserve until-found semantics and intentional caller overrides through an explicit supported policy; do not silently replace native hidden with a new convenience API.', 'Keep the fix in build-extracted component styling and preserve component CSS loading/tree-shaking, RSC boundaries and optional ThemeProvider.'];
  fs.writeFileSync(overridesFile, `${JSON.stringify(overrides, null, 2)}\n`);
}

console.log(`Prepared native hidden evidence index for ${members.length} independent owner findings${process.argv.includes('--apply') ? '; compact shared Issue curation applied' : ''}.`);
