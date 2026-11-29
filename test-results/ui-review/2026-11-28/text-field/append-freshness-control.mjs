import fs from 'node:fs';

const dir = 'test-results/ui-review/2026-11-28/text-field';
const p = (name) => `${dir}/${name}`;
const data = JSON.parse(fs.readFileSync(p('freshness-control.json')));
const freshImages = ['chromium', 'firefox', 'webkit'].flatMap((browser) => [
  `${browser}-fresh-desktop.png`,
  `${browser}-fresh-mobile-320-rtl-large.png`,
  `${browser}-fresh-desktop-outlined-rest.png`,
  `${browser}-fresh-desktop-filled-rest.png`,
]).map(p);
const summary = JSON.parse(fs.readFileSync(p('summary.json')));

summary.freshnessControl = {
  status: 'PASS',
  start: data.start,
  finished: data.finished,
  scope: 'Diagnostic freshness and actual evaluated fixture props only; the component defect remains FAIL.',
  marker: data.sourceMarker,
  sourceHashes: data.sourceHashes,
  artifact: p('freshness-control.json'),
  cases: data.cases.length,
  failures: data.failures,
  findingDisposition: 'TF-F01 remains confirmed in both variants, all three engines, desktop/actual 320px/RTL 200% text; 24px icon controls do not overlap.',
};
summary.imagesViewed.push(...freshImages);
summary.methodologyGaps.push('Shared Vite7 ignores test-results module changes: repeat controls use immutable new HTML/module filenames, SHA256 source hashes and evaluated DOM/runtime markers rather than assuming reload means current source. The new TextField fixture was never edited after first request.');
summary.checklist['Responsive behavior'].evidence += ' Fresh immutable control verifies innerWidth/clientWidth/scrollWidth=320 in Chromium/Firefox/WebKit, including RTL 32px root typography; TextField prefix collision remains.';
summary.checklist['Browser compatibility'].evidence += ' Three-engine 2026-11-28T19:45Z marker-controlled reproduction independently reconfirms the defect; Firefox compact viewport uses desktop-engine width constraint because Playwright Firefox has no isMobile option.';
fs.writeFileSync(p('summary.json'), JSON.stringify(summary, null, 2) + '\n');

const findings = JSON.parse(fs.readFileSync(p('findings.json')));
const bug = findings.find((finding) => finding.id === 'TF-F01');
bug.description += ' A focused freshness control on 2026-11-28T19:45Z used a new immutable HTML/module pair, SHA256 hashes and evaluated runtime+DOM marker TF-CACHE-20261128-01. All nine engine/scenario contexts verified actual prefix=https://, variants filled/outlined, empty values, label=Website address and expected viewport/root-font/direction. Same-line intersection is approximately 19.85px at normal typography and 75.70px at 200% RTL. A simultaneous 24px icon control has zero horizontal intersection.';
bug.steps.push('Cache-independent minimal reproduction: freshness-control-20261128.html loads new immutable freshness-control-20261128.tsx. Assert runtime/DOM source marker TF-CACHE-20261128-01 and actual prefix/variant/value/label before observations. freshness-control-run.ts records nine contexts in freshness-control.json.');
bug.evidence = [
  p('chromium-fresh-desktop-outlined-rest.png'),
  p('chromium-fresh-desktop-filled-rest.png'),
  p('firefox-fresh-desktop-outlined-rest.png'),
  p('webkit-fresh-desktop-outlined-rest.png'),
  p('chromium-fresh-mobile-320-rtl-large.png'),
  p('freshness-control.json'),
  p('freshness-control-20261128.html'),
  p('freshness-control-20261128.tsx'),
  p('freshness-control-run.ts'),
  ...bug.evidence,
];
bug.regressionRecommendations.push('Assert the evaluated fixture source marker/props and actual CSS layout viewport before accepting diagnostic results; Vite ignores module edits under test-results.');
fs.writeFileSync(p('findings.json'), JSON.stringify(findings, null, 2) + '\n');

fs.appendFileSync(p('report.md'), `
## Focused cache-freshness adequacy recheck — appended ${data.finished}

Trigger: another independent component audit found shared Vite7 ignores module-change events under
test-results. This challenges the adequacy of any edited diagnostic harness, rather than establishing
a component defect. The TextField TSX had not been edited after creation; only its HTML viewport meta
had been corrected, and follow-up.json already recorded actual 320px layout. A stronger freshness
control was nevertheless required before publishing the finding.

Retained original inventory, all evidence and initial failures unchanged. No requirement relaxation.
The focused control created NEW immutable freshness-control-20261128.html and
freshness-control-20261128.tsx filenames; neither was edited after first request. Run:
asdf exec node ${p('freshness-control-run.ts')}.

Start ${data.start}; finish ${data.finished}. Source marker ${data.sourceMarker} is independently
recorded from HTML meta, rendered main attribute and evaluated window.auditFreshness. SHA256 hashes:
HTML ${data.sourceHashes['freshness-control-20261128.html']};
module ${data.sourceHashes['freshness-control-20261128.tsx']}.
Actual evaluated DOM records both variants, prefix https://, label Website address, empty values,
280px field widths and 24px SVG controls. No marker/prop/viewport mismatch or pageerror.

Nine contexts: Chromium156.0.8078.4 / Firefox157.0 / WebKit27.2 × desktop1000px / compact320px /
RTL320px with 32px root typography. Chromium/WebKit compact contexts use mobile+touch emulation;
Firefox uses a desktop engine with a constrained viewport (Playwright Firefox has no mobile option).
Every compact context reports innerWidth=clientWidth=scrollWidth=320. Both text-prefix variants
reproduce approximately 19.85px same-line glyph collision at normal type, 75.70px in RTL at 200%;
24px SVG controls have zero horizontal overlap. Viewed screenshots independently show overprinted
glyphs. **TF-F01 remains confirmed FAIL**; original root-cause/expectation unchanged. The cache-control
check itself PASS establishes source freshness only, not component correctness.

New raw evidence: freshness-control.json, .log, immutable .html/.tsx and runner. Fresh screenshots
actually opened with vision tooling (not merely captured):

${freshImages.map((name) => '- ' + name).join('\n')}

Methodology amendment: custom diagnostics under ignored directories must use immutable module/HTML
filenames or another demonstrably fresh server module identity and record evaluated DOM props/source
marker. For mobile, assert the actual layout viewport rather than trusting device configuration alone.
Unrelated full audit checks were not rerun; no product implementation/tests/baselines changed.
`);
console.log(JSON.stringify({ marker: data.sourceMarker, cases: data.cases.length, failures: data.failures, findingsCount: findings.length, addedViewedImages: freshImages.length }));
