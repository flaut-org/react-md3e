import { readFile, writeFile, stat } from 'node:fs/promises';

const root = 'test-results/ui-review/2026-11-28/skeleton';
const audit = JSON.parse(await readFile(`${root}/raw/audit-results.json`, 'utf8'));
const path = (file) => `${root}/${file}`;
const commit = '7d51532e4ab8785c9ccca063079a47de7272f435';
const repository = `https://github.com/flaut-org/react-md3e/blob/${commit}`;
const environment = {
  os: 'macOS arm64', node: '26.13.1', playwright: '1.64.1', commit,
  browsers: audit.browsers.map(({ name, version }) => ({ name, version })),
  viewport: '1000x1000 / 1000x1100 CSS px; corroborated at320x900 RTL/dark/200% text',
  consumer: 'Built public @flaut-travel/react-md3e root/subpath imports through diagnostic Vite6206; built Storybook6106; production Next3100',
};
const commonEvidence = [path('images/cross-browser-defect-contact.png'), path('images/chromium-defect-controls.png'), path('images/firefox-defect-controls.png'), path('images/webkit-defect-controls.png'), path('raw/investigation-v2.json'), path('harness-v2.tsx'), path('initial-inventory.md')];
const findings = [
  {
    id: 'SK-F01', component: 'Skeleton',
    title: 'Skeleton paints plain-text children and fails to reserve their intrinsic height',
    category: 'bug', severity: 'medium', priority: 'P2', confidence: 'confirmed',
    description: 'The decorative placeholder hides element children but leaves direct Text-node children visibly painted. A multiline direct-text child also keeps the default one-em height instead of reserving the intrinsic content height. This violates the documented promise that optional children remain hidden while supplying intrinsic size, and can expose incomplete content and cause a loading-to-content layout jump.',
    steps: [
      'Render <Skeleton animation={false}>Hidden placeholder text</Skeleton> through a built package import without custom Skeleton styling.',
      'Render the same text inside an explicit span child as the control.',
      'At a 180px parent width, compare multiline direct text in a rectangular Skeleton without an explicit height against an equal-text bare block and wrapped-text Skeleton.',
      'Observe the captures and actual rectangles in Chromium, Firefox and WebKit; the owned harness-v2.html reproduces these side by side.',
    ],
    expected: 'All optional children, including text nodes, remain visually concealed; without an explicit height, the placeholder preserves intrinsic multiline content height under the same font/width conditions.',
    actual: 'Direct text is legible on the decorative surface. The 180px multiline rectangular direct-text Skeleton is 16px high, while its bare/wrapped controls are 95px high in all three engines. Wrapped text remains hidden.',
    environment, invariantIds: ['SK-02'],
    sources: [
      { url: `${repository}/docs/components/skeleton.md`, note: 'Accessed local file at audited HEAD; explicit contract: children hidden while supplying intrinsic size; component decorative.' },
      { url: `${repository}/packages/react-md3e/src/components/skeleton/skeleton.types.ts`, note: 'Accessed local public type at audited HEAD; inherited native children permit React text nodes.' },
    ],
    evidence: commonEvidence,
    rootCause: 'skeleton.styles.ts applies visibility:hidden only through & > * and switches blockSize:auto only through :has(> *). Both selectors require element children and omit direct text nodes.',
    suggestedSolution: 'Handle the full supported ReactNode child set, including text nodes, so hidden sizing content is consistently concealed and participates in intrinsic block sizing. Preserve the decorative inert/aria-hidden contract.',
    acceptanceCriteria: [
      'Direct string and number children do not paint readable glyphs in text/rectangular/rounded/circular variants.',
      'Without an explicit height, multiline direct-text children reserve the same block height as an equivalent content reference at the same font and parent width.',
      'Explicit width/height continue to win, element children remain hidden, and descendants cannot gain focus or activate.',
      'Reproduce the retained comparison in Chromium/Firefox/WebKit and recheck normal/reduced motion, RTL and larger text.',
    ],
    regressionRecommendations: [
      'Add direct string/number and fragment cases rather than testing only a button descendant.',
      'Assert actual intrinsic multiline block geometry against a meaningful equal-content control and inspect glyph absence in a browser capture.',
      'Register the new requirement IDs and independently reverify against initial SK-02 after a fix; do not use current screenshots as an oracle.',
    ],
    affectedComponents: ['Skeleton'],
  },
  {
    id: 'SK-F02', component: 'Skeleton',
    title: 'Skeleton default display overrides the native hidden attribute',
    category: 'API inconsistency', severity: 'medium', priority: 'P2', confidence: 'confirmed',
    description: 'Skeleton accepts ordinary native span attributes, but hidden=true leaves its surface visible and occupying layout space. A bare hidden span with equal dimensions has no rendered box. Consumers using the native attribute to stop showing loading placeholders retain stale decoration and a 40px flow gap.',
    steps: [
      'Render <Skeleton hidden variant="rounded" width={160} height={40} animation={false} /> without a custom display style or class.',
      'Add a bare <span hidden style={{width:160,height:40}}> control and a visible following marker.',
      'Inspect actual bounding/client rectangles and the visible image in Chromium, Firefox and WebKit.',
    ],
    expected: 'Ordinary hidden=true prevents the native span from rendering or occupying flow space, matching the bare native control unless the consumer deliberately overrides display.',
    actual: 'Skeleton has hidden=true, display:block and a visible 160x40px box in all three engines; the equal-sized bare span is display:none with zero client rectangles.',
    environment, invariantIds: ['SK-07'],
    sources: [
      { url: `${repository}/docs/components/skeleton.md`, note: 'Accessed local equivalent at audited HEAD; native span attributes supported.' },
      { url: `${repository}/packages/react-md3e/src/components/skeleton/skeleton.types.ts`, note: 'Public props inherit native span attributes including hidden.' },
      { url: 'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute', note: 'Actually accessed2026-11-28, Living Standard updated2026-11-27; hidden-state rendering and author-CSS display override caveat. Default component CSS supplies the override here, not deliberate consumer CSS.' },
    ],
    evidence: commonEvidence,
    rootCause: 'The Skeleton root author stylesheet sets display:block without protecting the native hidden state, overriding the user agent hidden display rule.',
    suggestedSolution: 'Preserve native hidden semantics in the component default display rules, while keeping any deliberate consumer CSS override behavior consistent with the web platform. Coordinate a shared cascade fix only for independently verified affected owners.',
    acceptanceCriteria: [
      'With hidden=true and no explicit consumer display override, Skeleton has no rendered client rectangle or visible placeholder in all three engines.',
      'A following marker occupies the same position as it does beside an equivalent bare hidden span.',
      'hidden=false remains visible with correct explicit and intrinsic sizing; aria-hidden/inert behavior stays decorative.',
      'Reverify no-JS production rendering and browser hydration with hidden states.',
    ],
    regressionRecommendations: [
      'Compare actual hidden/visible geometry and paint with an equal-size bare HTML span; do not assert only attribute forwarding.',
      'Exercise native hidden true/false without consumer display styles in browser and server-rendered output.',
      'Consolidate with a catalog-wide native-hidden cascade issue only when each additional component has independent reproduction evidence.',
    ],
    affectedComponents: ['Skeleton'],
  },
];

const checklist = [
  ['Functional correctness', 'FAIL', 'SK-02/SK-07: child hiding/intrinsic size and native hidden violated.', ['raw/investigation-v2.json', 'images/cross-browser-defect-contact.png']],
  ['Behavioral correctness', 'PASS', 'SK-03/SK-10: bounded repeat/load/input stress, no hidden events or focus.', ['raw/native-input-stress.json', 'raw/investigation-v2.json']],
  ['Visual correctness', 'FAIL', 'SK-A01/A02: actual viewed all-engine defect comparison.', ['images/cross-browser-defect-contact.png']],
  ['Motion correctness', 'PASS', 'SK-04/05: complete paired real-clock geometry, viewed intermediate native paint; no finite transition.', ['raw/audit-results.json', 'images/motion-contact.png']],
  ['Layout stability', 'FAIL', 'SK-02/SK-07 intrinsic text height/hidden flow; matched-size motion loops pass separately.', ['raw/investigation-v2.json', 'raw/audit-results.json']],
  ['Accessibility', 'PASS', 'Three-engine axe0/manual inert/ARIA/focus scope; physical AT unverified.', ['raw/audit-results.json', 'raw/investigation-v2.json']],
  ['Keyboard interaction', 'PASS', 'Tab/Shift+Tab native input controls and WebKit Alt+Tab discriminate native policy; Enter app control.', ['raw/investigation-v2.json', 'raw/native-input-stress.json']],
  ['Touch interaction', 'PASS', 'Chromium emulated390px touch only; child suppressed, external button fires. Physical/iOS unverified.', ['raw/chromium-results.json', 'images/touch.png']],
  ['Responsive behavior', 'PASS', '320px RTL/200% text and1200px resize without horizontal overflow; known-size percent/calc bounds.', ['raw/audit-results.json', 'images/chromium-narrow-rtl-dark-large.png']],
  ['Integration', 'FAIL', 'Intrinsic child/native hidden contracts fail; theme/modal/matched-size replacement pass in tested scope.', ['raw/investigation-v2.json', 'images/native-modal-integration.png']],
  ['Theme compatibility', 'PASS', 'Light/dark/nested and forced-color media boundaries viewed; exact token/Figma parity unverified.', ['images/chromium-initial.png', 'images/chromium-forced.png', 'images/firefox-forced.png', 'images/webkit-forced.png']],
  ['RTL', 'PASS', 'Static geometry/logical placement at 320px RTL/large text; no direction-specific widget behavior.', ['raw/audit-results.json', 'images/chromium-narrow-rtl-dark-large.png']],
  ['SSR and hydration', 'PASS', 'Four styled Skeletons before JS and after production hydration, no errors.', ['raw/audit-results.json', 'raw/essentials-server.html', 'images/production-nojs.png']],
  ['RSC compatibility', 'PASS', 'Actual react-server subpath import, passive module graph, production server route; streaming fixture unexecuted.', ['raw/artifact-check.json', 'raw/react-server-import.json']],
  ['Browser compatibility', 'FAIL', 'Both confirmed defects in Chromium156/Firefox157/WebKit27.2; no clean cross-browser signoff.', ['raw/audit-results.json', 'raw/investigation-v2.json']],
].map(([category, status, limits, evidence]) => ({ category, status, evidence: evidence.map(path), limits }));

const imagesViewed = ['chromium-initial.png', 'firefox-initial.png', 'webkit-initial.png', 'chromium-normal-native-0.png', 'chromium-normal-native-1.png', 'chromium-normal-native-2.png', 'motion-contact.png', 'cross-browser-defect-contact.png', 'chromium-forced.png', 'firefox-forced.png', 'webkit-forced.png', 'chromium-narrow-rtl-dark-large.png', 'firefox-narrow-rtl-dark-large.png', 'webkit-narrow-rtl-dark-large.png', 'touch.png', 'native-modal-integration.png', 'production-nojs.png', 'story-wave.png', 'story-text.png', 'official-md3-catalog.png', 'official-md3-loading-catalog.png', 'official-md3-loading-catalog-settled.png'].map((file) => path(`images/${file}`));
const summary = {
  component: 'Skeleton', slug: 'skeleton', overallResult: 'FAIL',
  discoverySavedAt: (await stat(`${root}/initial-inventory.md`)).mtime.toISOString(),
  firstUiCheckAt: audit.firstUiCheckAt,
  browsers: environment.browsers,
  checklist, findingsCount: findings.length,
  methodologyGaps: [
    'Existing Skeleton tests omit direct Text-node hiding/intrinsic multiline size and actual native hidden behavior.',
    'Computed dimensions, inert presence and a green axe scan do not establish invisible child paint.',
    'Native button/input controls are needed to distinguish platform Tab/focus policy from component faults.',
    'Immutable harness revisions and explicit DOM version checks were used to prevent the known Vite diagnostic watcher cache artifact.',
  ],
  unverified: ['Exact MD3/Figma Skeleton token/pixel parity', 'Physical assistive technologies and touch/iOS devices', 'Canonical Linux baseline parity and human baseline signoff', 'Streaming-specific fixture', 'Production tree-shaking/performance benchmarks', 'Retained Chromium video was not played; actual native PNG poses were viewed'],
  imagesViewed,
  nativeFramesReviewedViaContact: path('images/motion-contact.png'),
  accessibleReferences: [
    { url: 'https://m3.material.io/components', access: 'Chromium rendered200 at2026-11-28T21:37:55Z,4221visible chars, no Skeleton entry; screenshot viewed.' },
    { url: 'https://m3.material.io/components/progress-indicators/guidelines', access: 'Chromium rendered200 at2026-11-28T21:37:58Z,8139visible chars; no Skeleton prescription, no invariant conflict.' },
    { url: 'https://html.spec.whatwg.org/multipage/interaction.html', access: 'Web tool rendered HTML/inert/hidden text; updated2026-11-27.' },
    { url: 'https://www.w3.org/TR/wai-aria-1.2/#aria-hidden', access: 'Web tool accessible; REC2023-06-06.' },
    { url: 'https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion', access: 'Web tool accessible; WD2026-02-19.' },
  ],
  findings: findings.map(({ id, title, severity, priority }) => ({ id, title, severity, priority })),
  report: path('report.md'),
};

await writeFile(`${root}/findings.json`, JSON.stringify(findings, null, 2));
await writeFile(`${root}/summary.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify({ findings: findings.length, checklistRows: checklist.length, savedAt: summary.discoverySavedAt, firstUi: summary.firstUiCheckAt, viewed: imagesViewed.length }));
