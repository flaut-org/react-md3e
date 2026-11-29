import { readFile, writeFile, stat } from 'node:fs/promises';

const base = new URL('./', import.meta.url);
const prefix = 'test-results/ui-review/2026-11-28/fab-menu/';
const reviewedAt = new Date().toISOString();
const raw = JSON.parse(await readFile(new URL('sources.json', base), 'utf8'));
const bundleStat = await stat(new URL('sources.json', base));
const summary = JSON.parse(await readFile(new URL('summary.json', base), 'utf8'));
const findings = JSON.parse(await readFile(new URL('findings.json', base), 'utf8'));
const inventoryBefore = await stat(new URL('initial-inventory.md', base));
const facts = {
  specs: [
    'FAB menu is available in Material 3 Expressive, with primary, secondary and tertiary color sets.',
    'Close control is 56dp and shares the originating FAB top trailing corner; larger FABs retain that upper anchor.',
    'The web treatment uses FAB plus Menu specifications; its gap is variable, with 4dp recommended rather than mandatory.',
  ],
  guidelines: [
    'Two to six related actions open from a FAB; RTL mirrors trailing alignment and icon/text order.',
    'Items hug content, retain rounded shapes and avoid label truncation; short windows may scroll actions.',
    'Entering/exiting content originates at a trailing FAB corner, preferably the upper corner; adaptive layouts retain the anchor.',
  ],
  accessibility: [
    'Targets meet at least 48dp and the close control remains unobstructed when actions scroll.',
    'The native focus description starts on the close control; the Web section expressly delegates to FAB/Menu accessibility.',
    'The FAB accessible name describes the actions menu it opens.',
  ],
};
const pages = ['specs', 'guidelines', 'accessibility'].map((section) => {
  const url = `https://m3.material.io/components/fab-menu/${section}`;
  const record = raw.find((item) => item.url === url);

  if (!record?.text || record.error) {
    throw new Error(`Retained rendered source is missing: ${url}`);
  }

  return {
    requestedURL: url,
    status: 'RENDERED_AND_READ',
    httpStatus: null,
    finalURL: null,
    metadataLimit: 'The original successful navigation logger did not persist HTTP status or page.url(); neither is inferred. Exact requested URL and substantive rendered section text were retained.',
    accessDate: '2026-11-28',
    accessTimeUpperBound: bundleStat.birthtime.toISOString(),
    timestampPrecision: 'Original source-bundle creation time; individual request timestamps were not logged.',
    accessMethod: 'Installed real Chromium through Playwright, JavaScript enabled, page.goto(domcontentloaded), then rendered body read after 1600ms; no product UI had been opened.',
    contentLengthRecorded: record.text.length,
    revision: 'Living official page; no revision identifier retained.',
    briefFacts: facts[section],
  };
});
const androidx = raw.find((item) => item.url?.includes('raw.githubusercontent.com/androidx/'));
const control = {
  component: 'FabMenu',
  closureReviewedAt: reviewedAt,
  closureMode: 'REUSE_SUCCESSFUL_ORIGINAL_RENDERED_ACCESS',
  newSourceRequests: 0,
  sourceBundleOriginallyRecordedAt: bundleStat.birthtime.toISOString(),
  discoverySavedAt: summary.discoverySavedAt,
  firstLibraryComponentUiCheckAt: summary.firstUiCheckAt,
  timingConclusion: 'Exact relevant official sections were rendered/read before the immutable initial inventory and before the first library-component UI observation. This follow-up reconciles retained evidence after implementation/results exposure; it is not fresh blind discovery.',
  initialTextToolControl: 'web.open returned JavaScript shells, followed by successful real-Chromium rendering of these exact component URLs in the original audit. The shell was not treated as source unavailability.',
  pages,
  supportingPinnedSource: {
    requestedURL: androidx.url,
    status: 'FETCHED_AND_READ',
    httpStatus: androidx.status,
    finalURL: null,
    metadataLimit: 'Response status was logged; final response URL was not separately persisted.',
    revision: '33b3d2d28722bf91670634ab0e707192330de497',
    accessDate: '2026-11-28',
  },
  reconciliation: [
    { invariantIds: ['FM-01', 'FM-02', 'FM-03', 'FM-06'], result: 'UNCHANGED', note: 'The shared trailing origin supports the original anchor contract. Viewport containment is also an explicit library promise and derived web-usability constraint. Existing measured normal-motion clipping remains a defect; no global ban on valid leading-side spring overshoot is introduced.' },
    { invariantIds: ['FM-03'], result: 'DOCUMENTED_WEB_ADAPTATION_RETAINED', note: 'The library 8px gap is its documented floating-pill presentation. Official web guidance allows variable spacing and recommends 4dp. This is not a new specification deviation.' },
    { invariantIds: ['FM-04', 'FM-05', 'FM-09', 'FM-14'], result: 'UNCHANGED', note: 'Short-window scrolling, readable untruncated labels, target size and accessible close are already in the initial inventory and measured scenarios. App-owned placement/margins remain outside root automatic positioning guarantees.' },
    { invariantIds: ['FM-13', 'FM-15'], result: 'DOCUMENTED_PLATFORM_ADAPTATION_RETAINED', note: 'Web Menu semantics and keyboard focus are intentional. The native initial-close-focus passage does not override the same official page Web section. Existing accessibility limits remain UNVERIFIED.' },
    { invariantIds: ['FM-16'], result: 'UNCHANGED', note: 'The custom-container defect rests on the public callback/container and inherited-theme contract; these official component pages neither prescribe that React API nor excuse its observed violation.' },
    { invariantIds: ['FM-06', 'FM-18'], result: 'UNCHANGED_PROPOSAL', note: 'Official guidance does not mandate a particular intrinsic-width CSS feature or identical cross-engine timing. The Firefox/WebKit fallback remains a low-priority enhancement, not a new conformance regression.' },
  ],
  criteriaAmendments: [],
  boundedAffectedReruns: [],
  rerunRationale: 'No newly accessible requirement or source conflict changes the retained contract; repeating the completed successful browser checks would add no source-closure evidence.',
  findingDelta: { added: [], removed: [], changedClassification: [], unchanged: findings.map((item) => item.id), confirmedDefects: 2, proposals: 1, overallBefore: 'FAIL', overallAfter: 'FAIL' },
  sourceImagesCaptured: [],
  sourceImagesViewed: [],
  localRetention: { file: `${prefix}sources.json`, handling: 'Local reference-only retention; do not attach or publish wholesale third-party text. Use this sanitized metadata and exact official URLs as source-access evidence.' },
  limits: [
    'HTTP response status and final resolved URLs of the three original rendered navigations were not captured; successful substantive access is evidenced, but 200/no-redirect is not claimed retrospectively.',
    'Per-page access timestamps and living-page revisions were not logged; the original bundle creation timestamp bounds the access date and establishes pre-discovery ordering.',
    'Interactive token-table variants, embedded videos and Figma nodes were not exhaustively inspected; no complete token, video or Figma parity is claimed.',
    'No new screenshots or source crops were captured in this reuse-only closure, so there are no additional source images to sign off.',
    'All existing component verification limits and unresolved anomalies remain as reported.',
  ],
};

await writeFile(new URL('source-access-control.json', base), `${JSON.stringify(control, null, 2)}\n`);
const sourceEvidence = `${prefix}source-access-control.json`;

for (const finding of findings) {
  finding.sourceAccessClosure = {
    reviewedAt,
    evidence: sourceEvidence,
    result: 'UNCHANGED',
    criteriaAmended: false,
    note: finding.id === 'FM-F02'
      ? 'Official-source closure does not change this public-container-contract finding.'
      : 'Exact relevant official FAB menu pages were already rendered/read during original discovery; retained source reconciliation changes neither severity nor classification.',
  };

  if (!finding.evidence.includes(sourceEvidence)) {
    finding.evidence.push(sourceEvidence);
  }
}

summary.sourceAccessControl = {
  path: sourceEvidence,
  reviewedAt,
  originalAccessReused: true,
  originalSourceBundleRecordedAt: bundleStat.birthtime.toISOString(),
  exactOfficialPagesRendered: pages.map((page) => page.requestedURL),
  criteriaAmendments: 0,
  findingDelta: 'NONE: two confirmed medium defects and one low-priority proposal retained; overall FAIL.',
  metadataLimits: 'Original rendered-navigation HTTP statuses/final URLs and per-page timestamps were not logged; source access is not marked blocked and no status is invented.',
};

await writeFile(new URL('summary.json', base), `${JSON.stringify(summary, null, 2)}\n`);
await writeFile(new URL('findings.json', base), `${JSON.stringify(findings, null, 2)}\n`);

let report = await readFile(new URL('report.md', base), 'utf8');
const marker = '## Official-source closure — retained exact-page access';

if (!report.includes(marker)) {
  report += `\n\n${marker}\n\nFollow-up recorded mechanically at **${reviewedAt}**. The original exact FAB menu\n[Specs](https://m3.material.io/components/fab-menu/specs),\n[Guidelines](https://m3.material.io/components/fab-menu/guidelines) and\n[Accessibility](https://m3.material.io/components/fab-menu/accessibility) pages were already\nrendered and read in real Chromium during initial discovery. The retained source bundle was\ncreated at **${bundleStat.birthtime.toISOString()}**, before the immutable inventory saved at\n**${summary.discoverySavedAt}** and before first library UI observation at\n**${summary.firstUiCheckAt}**. No successful check was repeated. This closure occurs after\nimplementation/results exposure and does not claim a new blind derivation.\n\nSanitized access metadata, brief paraphrased facts and reconciliation:\n[source-access-control.json](source-access-control.json). The original logger retained exact\nrequested URLs and substantive section text, but did not persist the three navigation HTTP\nstatuses, final resolved URLs or individual request timestamps. Those fields remain explicitly\nunknown; a retrospective HTTP 200 or no-redirect claim would be unsupported. The pinned\nAndroidX reference did separately log HTTP 200. Raw third-party source payloads in sources.json\nremain local reference material and must not be attached wholesale as public audit evidence.\n\nThe official shared trailing origin, 56dp close control, 2–6 related actions, mirrored RTL,\nshort-window scrolling and unobstructed close agree with the original inventory. Native\ninitial-close focus is distinguished from the page's explicit web FAB/Menu adaptation. The\nlibrary's documented 8px gap is compatible with official variable web spacing and its 4dp\nrecommendation; no new gap deviation is inferred. Application-owned margins remain an integration\nchoice. The callback-container finding is grounded in the public API rather than a nonexistent\nMaterial React API prescription. The unsupported intrinsic-size fallback remains a proposal.\n\n**Finding delta: none.** FM-F01 and FM-F02 remain confirmed medium/P2 defects; FM-P01 remains\nlow/P3 proposal; overall FAIL and all existing UNVERIFIED limits remain. No criteria change or\naffected rerun was justified. No source screenshots/crops were captured during this reuse-only\nclosure; the existing 28 viewed component/native-frame images remain the inspected image set.\nInteractive token-table variants, embedded official videos and Figma parity remain outside claims.\n`;
  await writeFile(new URL('report.md', base), report);
}

const inventoryAfter = await stat(new URL('initial-inventory.md', base));

if (inventoryBefore.mtimeMs !== inventoryAfter.mtimeMs || inventoryBefore.size !== inventoryAfter.size) {
  throw new Error('Immutable initial inventory changed unexpectedly.');
}

console.log({ reviewedAt, reusedOfficialPages: pages.length, sourceRequests: 0, findingsDelta: 'none', overall: summary.overall, initialInventoryPreserved: true, sanitizedRecord: sourceEvidence });
