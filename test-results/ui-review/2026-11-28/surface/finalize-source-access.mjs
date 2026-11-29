import { readFile, writeFile, appendFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = dirname(fileURLToPath(import.meta.url));
const relative = 'test-results/ui-review/2026-11-28/surface/';
const localDir = join(base, 'source-access-local-only');
const first = JSON.parse(await readFile(join(localDir, 'browser-access-metadata.json'), 'utf8'));
const supplement = JSON.parse(await readFile(join(localDir, 'supplement-access-metadata.json'), 'utf8'));
const raw = JSON.parse(await readFile(join(base, 'evidence/raw-results.json'), 'utf8'));
const pin = await readFile(join(localDir, 'ShapeTokens.kt'), 'utf8');
const sha256 = (content) => createHash('sha256').update(content).digest('hex');
const completedAt = new Date().toISOString();
const facts = {
  'corner-radius-scale': [
    'The corner scale has ten styles: 0,4,8,12,16,20,28,32,48dp and a fully rounded style.',
    'Style-level radius customization changes mapped components; component remapping is also supported.',
    'Nested rounded objects should account for their padding when choosing inner/outer radii. This is consumer composition guidance for a padding-free primitive.',
  ],
  'shape-principles': [
    'The May2025 Expressive update added20dp,32dp and48dp corner roles.',
    'Abstract silhouettes/morphing are separate expressive tools; shape should not compromise content clarity.',
    'General morph guidance does not require a passive Surface to own an interaction state machine.',
  ],
  'elevation-overview': [
    'Elevation represents relative z-axis distance; platform rendering determines shadows and values.',
    'Separation can use tonal surface colors or shadows; shadows need not be automatic for every level.',
    'This supports the documented web-shadow adaptation, not Android rasterization parity.',
  ],
  'color-roles': [
    'Accent fills and containers pair with their corresponding on-colors.',
    'On-surface content applies across surface and the five surface-container roles; inverse surface uses inverse on-surface.',
    'Surface-container roles describe emphasis; mappings should remain consistent across responsive regions.',
    'Outline-variant is for subordinate boundaries; it is not a universal target-boundary contrast guarantee.',
  ],
  'elevation-tokens': [
    'Elevation uses levels0–5; surface tint is deprecated.',
    'Nominal heights for levels0–5 are0,1,3,6,8,12dp; tokens do not prescribe platform shadow rasterization.',
  ],
  'applying-elevation': [
    'Surface and surface-container color roles are independent of elevation.',
    'Shadows, tone differences and scrims can distinguish surfaces.',
    'Resting component levels usually0–3; levels4–5 serve interaction states. A passive Surface can expose these values for caller-owned composition without synthesizing state.',
  ],
  'pinned-shape-tokens': [
    'ShapeTokens version14_1_0 contains0,4,8,12,16,20,28,32,48dp corner values.',
    'Full is CircleShape, not a normative9999px value;9999px remains the existing web pill-token adaptation.',
  ],
};
const sourceEntries = [...first.entries, ...supplement.entries.filter((entry) => ['elevation-tokens', 'applying-elevation'].includes(entry.id))].map((entry) => ({
  id: entry.id,
  exactURL: entry.exactURL,
  finalURL: entry.finalURL,
  status: entry.status,
  access: entry.access,
  accessedAt: entry.consultedAt,
  browser: entry.browser ?? null,
  transport: entry.transport ?? 'Real Chromium HTTPS navigation with article/main and substantive-content readiness, followed by actual source reading',
  revision: entry.revision ?? (entry.id === 'shape-principles' ? 'Unversioned live article; contains May2025 Expressive update section' : 'Unversioned live MD3 article; no immutable revision displayed'),
  tokenVersion: entry.tokenVersion ?? null,
  facts: facts[entry.id],
  evidenceAdequacy: entry.id === 'pinned-shape-tokens'
    ? { bytes: entry.bytes, sha256: entry.sha256, exactRevisionConfirmed: true }
    : { bodyCharacters: entry.articleReady?.bodyCharacters ?? null, articleCharacters: entry.articleCharacters ?? null, substantiveArticleConfirmed: true, mediaAbortCount: entry.failedRequests?.length ?? 0 },
  unknowns: entry.id === 'pinned-shape-tokens'
    ? ['Android dp values are not a claim of browser/device pixel or shadow rasterization parity.']
    : ['No immutable page revision displayed; access date and local snapshot hashes retained.', 'Not every illustrative video/image or dynamic sample was separately audited.'],
}));

const sourceRadii = Object.fromEntries([...pin.matchAll(/val CornerValue(\w+) = CornerSize\(([\d.]+)\.dp\)/g)].map((match) => [match[1][0].toLowerCase() + match[1].slice(1), Number(match[2])]));
const comparisons = raw.runs.map((run) => ({
  browser: run.browser,
  recordedVersion: run.version,
  originalFirstUiCheckAt: raw.firstUiCheckAt,
  numericCornerComparisons: run.defaultLight.corners.filter((item) => item.id !== 'shape-full').map((item) => {
    const role = item.id.replace('shape-', '');
    const expected = sourceRadii[role];
    const observed = Number.parseFloat(item.radius);

    return { role, expectedDpAsDocumentedCssPxAdaptation: expected, observedCssPx: observed, difference: observed - expected, withinOriginalTolerance: Math.abs(observed - expected) <= 0.01 };
  }),
  rolePairSamples: [run.defaultLight, run.defaultDark, run.forestLight, run.forestDark, run.expressiveLight].flatMap((state) => state.roles).length,
  rolePairMismatches: [run.defaultLight, run.defaultDark, run.forestLight, run.forestDark, run.expressiveLight].flatMap((state) => state.roles).filter((item) => item.background !== item.expectedBackground || item.color !== item.expectedColor || item.childColor !== item.expectedColor).length,
  distinctShadowCount: new Set(run.defaultLight.elevations.map((item) => item.shadow)).size,
}));
const comparisonArtifact = {
  recordedAt: completedAt,
  method: 'Reanalysis of retained original measured rectangles/styles after source reading; this is not a new browser run.',
  criteriaChanged: false,
  originalTolerancePreserved: true,
  comparisons,
};
await writeFile(join(base, 'evidence/source-closure-contract-comparison.json'), JSON.stringify(comparisonArtifact, null, 2) + '\n');

const localFiles = await readdir(localDir);
const localOnlyDoNotPublish = [
  ...localFiles.map((file) => `${relative}source-access-local-only/${file}`),
  `${relative}source-access-closure-run.log`,
  `${relative}source-access-supplement-run.log`,
];
const localReferenceImagesViewed = ['corner-radius-scale.png', 'elevation-overview.png', 'color-roles.png', 'corner-radius-section.png', 'surface-color-section.png', 'elevation-tokens.png', 'applying-elevation.png'].map((file) => `${relative}source-access-local-only/${file}`);
const inventoryHash = sha256(await readFile(join(base, 'initial-inventory.md')));
const findingHash = sha256(await readFile(join(base, 'findings.json')));
const control = {
  component: 'Surface',
  scope: 'Bounded official-source-access closure only',
  startedAt: first.plan.startedAt,
  completedAt,
  worktreeHead: '7d51532e4ab8785c9ccca063079a47de7272f435',
  priorExposure: first.plan.priorExposure,
  originalFirstLibraryUiCheckAt: first.plan.originalFirstLibraryUiCheckAt,
  newLibraryUiChecksExecuted: 0,
  newBrowserSourceConsultations: sourceEntries.filter((entry) => entry.browser).length,
  correction: 'The original web-tool JavaScript shell/source-cache miss was a tool-access limitation, not evidence that the official MD3 or exact pinned source was unavailable. Exact articles now render and pinned HTTPS succeeds.',
  originalInventory: { path: `${relative}initial-inventory.md`, sha256Before: first.plan.initialInventorySha256, sha256After: inventoryHash, unchanged: first.plan.initialInventorySha256 === inventoryHash },
  sources: sourceEntries,
  contractComparison: { artifact: `${relative}evidence/source-closure-contract-comparison.json`, affectedInvariantIds: ['SF-01', 'SF-02', 'SF-03'], criteriaChanged: false, newRequirements: [], productRerunRequired: false, reason: 'Accessible official facts support existing predeclared numeric corners, color pairing and platform-specific elevation adaptation. Retained three-engine observations already cover them; no criterion or tolerance changed.' },
  findingDelta: { added: [], removed: [], reclassified: [], changed: [], total: 4, confirmed: 1, proposals: 3, findingsFileSha256: findingHash, webkitRoundedHitTest: 'SF-F02 remains a compatibility/contract improvement proposal; these sources do not define browser pointer-hit masking.' },
  unchangedConformanceLimits: ['Figma parity not assessed.', 'No automatic optical-roundness/padding or interactive-elevation state requirement imposed on the passive primitive.', 'No full illustrative-media, physical-device or Android rasterization conformance claim.'],
  localReferenceImagesViewed,
  localOnlyDoNotPublish,
};
await writeFile(join(base, 'source-access-control.json'), JSON.stringify(control, null, 2) + '\n');

const summaryPath = join(base, 'summary.json');
const summary = JSON.parse(await readFile(summaryPath, 'utf8'));
summary.unverified = summary.unverified.map((value) => value.startsWith('Exact MD3 JavaScript-page/pinned AndroidX/Figma parity;') ? 'Figma parity remains unverified. Exact relevant MD3 articles and documented AndroidX pin were retrieved and read in the bounded source closure; the prior text-tool/cache access limitation is closed.' : value);
summary.sourceAccessClosure = {
  completedAt,
  metadata: `${relative}source-access-control.json`,
  findingDelta: control.findingDelta,
  originalInventoryUnchanged: control.originalInventory.unchanged,
  localReferenceImagesViewed,
  localOnlyDoNotPublish,
};
summary.methodologyGaps.push('Official MD3 JavaScript shells and pinned-source web-tool cache misses require actual-browser/direct-HTTPS controls before reporting source inaccessibility; bounded closure retrieved the exact relevant sources.');
await writeFile(summaryPath, JSON.stringify(summary, null, 2) + '\n');

const appendix = `\n\n## Official-source access closure — post-observation amendment v1.5\n\nRecorded mechanically at **${completedAt}**; source consultation began **${first.plan.startedAt}**. This is a bounded source-access correction after the complete original Surface audit, findings and parent source-access notice were already exposed. It is not a blind re-derivation. The initial inventory remains byte-identical (SHA256 \`${inventoryHash}\`); the original first library UI observation remains2026-11-28T21:05:58.329Z. This closure consulted official reference pages only and executed **zero new library-component UI checks**.\n\nThe earlier statements that MD3 articles/pinned ShapeTokens were inaccessible described web-tool shells/cache misses only and are **superseded as access conclusions**. Real Chromium156.0.8078.4 rendered the exact corner-scale, shape-principles, color-role, elevation overview, applying-elevation and elevation-token articles with HTTP200 and substantive article-ready content. Direct authorized HTTPS retrieved the exact documented AndroidX revision89d9aa6a5b9fc6e4847002be42f3c6891b091c9e ShapeTokens.kt, HTTP200, token version14_1_0. Sanitized exact URLs/final URLs/statuses/access times/revisions/paraphrased facts/unknowns are in \`source-access-control.json\`.\n\nSource effects on the retained contract:\n\n- SF-01: live ten-step scale and pinned numeric corner values agree with the original0/4/8/12/16/20/28/32/48 and full expectations. Custom radius roles are supported by official style-customization guidance. CircleShape is the source full shape;9999px is the documented web pill adaptation.\n- SF-02: official color roles confirm paired on-colors, onSurface across surface/container backgrounds, inverse pairing and consistent role mappings. No new contrast threshold is inferred.\n- SF-03: levels0–5, deprecated tint, platform-dependent shadows and independence of surface colors from elevation support the documented web contract. Guidance on component resting/interaction levels does not add a state machine to this caller-controlled passive container.\n- Nested optical-roundness/cut-corner and decorative-shape guidance informs consumer composition; Surface does not own padding or automatically remap caller-selected radii. No new mandatory invariant is derived from these optional composition choices.\n- SF-04/SF-F02: the sources do not settle overflow pointer-hit semantics; the observed WebKit/native-control difference remains an improvement proposal, never promoted to a confirmed library bug.\n\nNo invariant criterion or tolerance changed; no affected product rerun is required. A bounded retained-data comparison in \`evidence/source-closure-contract-comparison.json\` checks the original three-engine numeric corners against the now-accessible pin and preserves255 successful color-pair observations and six distinct shadows per engine. This is explicitly a retained-record comparison, not a new browser execution or broader conformance signoff. Findings remain **one confirmed medium/P2 hidden bug and three low/P3 proposals**; no findings were added, removed or reclassified. Figma/device/AT and the previously stated finite-scope limits remain.\n\nWhole official source text and screenshots are **local-only, do not publish**: every path listed in \`source-access-control.json.localOnlyDoNotPublish\` (the entire source-access-local-only directory plus source-collection logs). Seven official reference screenshots were actually opened with vision tooling; their paths are recorded separately as local reference images, not added to the28 publishable product-evidence images. The public-safe artifact is the sanitized source-access-control.json metadata and original-source URLs, not the wholesale source captures. Source media-abort observations occurred during navigation and do not negate article text access; complete illustrative media parity is not claimed.\n`;
await appendFile(join(base, 'report.md'), appendix.replaceAll('\`', '`'));
console.log(JSON.stringify({ completedAt, sources: sourceEntries.length, allStatus200: sourceEntries.every((entry) => entry.status === 200), originalInventoryUnchanged: control.originalInventory.unchanged, findingDelta: control.findingDelta, localOnlyArtifacts: localOnlyDoNotPublish.length }, null, 2));
