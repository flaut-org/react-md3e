import { readFile, writeFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const dir = new URL('../', import.meta.url).pathname;
const prefix = 'test-results/ui-review/2026-11-28/chip/';
const evidence = (...paths) => paths.map(path => prefix + path);
const browsers = [
  { name: 'Chromium', version: '156.0.8078.4' },
  { name: 'Firefox', version: '157.0', workaround: 'CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-chip' },
  { name: 'WebKit', version: '27.2' },
];
const environment = { os: 'macOS arm64', browsers, node: '26.13.1', playwright: '1.64.1', head: '7d51532e4ab8785c9ccca063079a47de7272f435', consumer: 'built package; Storybook6106 / diagnostic Vite6206 / production Next3100' };
const findings = [
  {
    id: 'CH-QA-001', component: 'Chip', title: 'Chip overrides the native hidden attribute and leaves hidden actions visible and operable',
    category: 'bug', severity: 'medium', priority: 'P2', confidence: 'confirmed',
    description: 'Chip accepts native div attributes, but both interactive and passive hidden roots retain display:flex and 32px layout height without any consumer display override. The interactive hidden chip remains in the accessibility tree and is reached by actual Tab, mouse and Space in Chromium, Firefox and WebKit. An equivalent hidden native div remains absent.',
    steps: ['Render <Chip kind="assist" label="Hidden chip" hidden onClick={handler} /> and a passive hidden input chip under ThemeProvider.', 'Render an equivalent native <div hidden><button>Hidden native button</button></div>.', 'Observe both Chip labels, inspect AX, Tab from the preceding control, click the hidden chip and press Space.'],
    expected: 'The accepted hidden root is absent from rendering, layout, accessibility and ordinary keyboard/pointer activation unless the consumer deliberately overrides visibility.',
    actual: 'Both Chip roots render at 32px height. Hidden chip has AX button name, is the next Tab target, and fires the handler on real mouse/Space; native hidden div renders no box.',
    environment, invariantIds: ['C10'],
    sources: [
      { url: 'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute', note: 'Living Standard last updated27 November2026, accessed29 November2026. Authors must preserve expected hidden styling even though author CSS can override UA rules.' },
      { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/chip.md', note: 'Public native div-attribute contract read locally at audit HEAD; remote page availability is not asserted.' },
    ],
    evidence: evidence('images/firefox-hidden-proof-v2.png', 'images/chromium-overview.png', 'raw/investigation-v2-results.json', 'raw/final-support-v2-results.json', 'raw/chromium-initial-ax.json'),
    rootCause: 'Extracted Chip root styling sets display:inline-flex without preserving native [hidden] display behavior; computed display is flex inside the diagnostic flex row. Native prop forwarding retains hidden but styling overrides its UA presentation.',
    suggestedSolution: 'Preserve hidden behavior in the default root styling for passive and interactive paths, retaining intentional consumer style overrides where appropriate.',
    acceptanceCriteria: ['Active and passive Chip hidden roots have no rendered box or AX exposure in all three engines.', 'Actual Tab and mouse/Space cannot activate hidden Chip controls.', 'Visible Chip geometry and intentional consumer visibility overrides retain their documented behavior.'],
    regressionRecommendations: ['Register a hidden/native-attribute requirement and add active/passive controls against an equivalent native hidden div.', 'Check layout, AX/name presence, actual sequential focus and callback outcomes instead of attribute presence alone.'],
    affectedComponents: ['Chip'],
  },
  {
    id: 'CH-QA-002', component: 'Chip', title: 'Default compact Chip actions do not meet the official independent 48 by 48 target guidance',
    category: 'specification deviation', severity: 'medium', priority: 'P2', confidence: 'confirmed',
    description: 'The documented compact remove adaptation provides about33–34px horizontal effective coverage and48px vertical coverage, on short, long and remove-only inputs. A short compound chip also has a24px primary region. Root-specific hit-test grids and real mouse/touch probes confirm separate small action regions. Official MD3 Chip guidance calls for independent48×48 secondary targets and advises against reducing default density. This is a known documented design adaptation/fidelity backlog, not a newly discovered regression or a claim that33px fails WCAG24px minimum.',
    steps: ['Render a default input Chip label="A" with both onClick and onDelete, a long compound input, and an onDelete-only input.', 'Measure effective same-owner hit regions through elementFromPoint at0.5px intervals across the center and the vertical extensions.', 'Use real mouse input2px before/inside the delete boundary and touch the right edge/vertical extension, inspecting independent callback logs.'],
    expected: 'Default independent action hit regions meet the official48×48 guidance while remaining separately operable. The24px painted remove circle and32px visual chip may remain compact.',
    actual: 'Remove domains measure33–34px horizontally and48px vertically in all three engines regardless of longer label width. Short primary domain measures24px horizontally. Real boundary events distinguish the independent regions; larger overall pill width does not enlarge the remove target.',
    environment, invariantIds: ['C04'],
    sources: [
      { url: 'https://m3.material.io/components/chips/guidelines', note: 'Exact page loaded Chromium HTTP200; independent48×48 secondary targets and88px chip/42px text guidance. The88px value is a suggested means, not a separately asserted universal CSS width.' },
      { url: 'https://m3.material.io/components/chips/specs', note: 'Exact page loaded HTTP200; input close icon minimum48dp target,32dp surface and18dp icon.' },
      { url: 'https://m3.material.io/components/chips/accessibility', note: 'Exact page loaded HTTP200; default48×48 CSS-pixel best practice. Density reduction should be a user choice. Complete Figma parity not claimed.' },
      { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/chip.md', note: 'Locally accessed public docs intentionally describe24px painted circle and48px vertical extension, but no default-density opt-in exception satisfying the independent horizontal guidance.' },
    ],
    evidence: evidence('images/chromium-remove-hover-v2.png', 'raw/investigation-v2-results.json', 'raw/browser-results.json', 'source-access-control.json'),
    rootCause: 'Default remove control has fixed33px inline size and only vertical pseudo-element extension. Compound primary area receives the remaining label width without an independent48px minimum.',
    suggestedSolution: 'Revisit the compact target adaptation: reserve independent effective48px target widths, or provide an explicit accessible default/density contract. Keep painted circle geometry separate from invisible hit geometry.',
    acceptanceCriteria: ['Short/long/remove-only default input targets meet the independently documented48×48 requirement with separate primary and remove routing.', 'Targets remain distinct in RTL, wrapped rows, constrained layouts and emulated touch.', 'Retain32px visual height,24px circular painted removal face,18px icon and documented focus geometry.', 'Any deliberate density exception is explicit, sourced and does not silently apply by default.'],
    regressionRecommendations: ['Add same-owner hit-domain and actual boundary mouse/touch regressions for independent horizontal and vertical target bounds.', 'Keep both short and long-label controls; do not substitute whole-pill width or another neighboring action for delete-target width.', 'Retain the existing vertical target assertion and add source-backed horizontal coverage without weakening it.'],
    affectedComponents: ['Chip'],
  },
  {
    id: 'CH-QA-003', component: 'Chip', title: 'Clarify and validate the full delete-slot interaction responsibility',
    category: 'improvement', severity: 'low', priority: 'P3', confidence: 'proposal',
    description: 'slots.deleteButton accepts unrestricted ElementType and replaces the interaction primitive. A native button slot preserves activation; intrinsic/function spans that only forward props have no button role/tab stop or Enter/Space adaptation, and forwarding disabled onto a span does not block onDelete. Docs describe a removal primitive, so this audit does not classify arbitrary spans as supported semantic controls. Clarifying the full replacement responsibilities, or defensive validation/normalization, would prevent an easy accessibility and disabled-state mistake.',
    steps: ['Compare slots.deleteButton="button" with slots.deleteButton="span" and a ref/DOM-prop-forwarding function returning span.', 'Inspect role/tabIndex/disabled props and real mouse/Enter/Space outcomes, including disabled.', 'Compare the replacement behavior with the default native remove control.'],
    expected: 'The public API clearly specifies whether a slot must supply complete button semantics, disabled handling and keyboard/focus integration. Unsupported replacements are constrained or diagnosed; supported non-native adaptation has an explicit contract.',
    actual: 'ElementType permits all three replacements without an explicit public native/non-native mode. Native button works; spans receive native button attributes but no semantic adaptation and disabled spans still call onDelete on actual mouse input. Source confirms full primitive replacement is intentional.',
    environment, invariantIds: ['C10'],
    sources: [
      { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/chip.md', note: 'Locally read public composition contract refers to a removal primitive through slots.deleteButton; caller responsibility should be made explicit. Not a confirmed supported-span violation.' },
      { url: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/', note: 'Button naming, role, Enter/Space and unavailable-state obligations used to explain the responsibility gap.' },
    ],
    evidence: evidence('raw/browser-results.json', 'raw/chromium-initial-ax.json', 'images/chromium-remove-hover-v2.png', 'harness-v1.tsx'),
    rootCause: 'ChipControl renders an explicit supplied Control directly with attributes and bypasses the Base UI Button/Toggle path. The custom control therefore owns native/non-native semantics.',
    suggestedSolution: 'Document the slot as a full interaction-primitive replacement with button/ref/disabled/event requirements; consider narrower typing, development diagnostics or a separate supported polymorphic adapter if non-native rendering is intended.',
    acceptanceCriteria: ['Documented examples specify native semantic and disabled ownership for the replacement slot.', 'Native-button and proper primitive replacement controls continue to work.', 'The supported boundary for simple non-native forwarding controls is explicit and verified; do not imply arbitrary ElementType values automatically inherit Base UI behavior.'],
    regressionRecommendations: ['Keep native intrinsic and forwarding function controls as a contract test pair.', 'When non-native adaptation is intentionally supported, verify role, keyboard, real disabled activation and focus; otherwise test the documented rejection/diagnostic boundary.'],
    affectedComponents: ['Chip'],
  },
];
const checklist = [
  ['Functional correctness','FAIL','C06 native selection/actions/cancellation pass; C10 hidden actions remain operable (CH-QA-001).'],
  ['Behavioral correctness','FAIL','Ordinary focus/removal pass; actual Tab reaches hidden action.'],
  ['Visual correctness','FAIL','Viewed source-based anatomy; hidden tokens still visible. No baseline/Figma signoff.'],
  ['Motion correctness','UNVERIFIED','36 real-clock paired/native-video controls;34 meet cadence,2 exceed50ms; no sampled spatial violations.'],
  ['Layout stability','FAIL','Hidden roots occupy32px layout; recorded motion geometry stable within tested adequate scopes.'],
  ['Accessibility','FAIL','Hidden AX exposure and official48px target deviation; default native-control axe zero, custom replacements separately owned.'],
  ['Keyboard interaction','FAIL','Ordinary keyboard/removal works; hidden action remains actual Tab stop in all engines.'],
  ['Touch interaction','FAIL','Emulated taps route correctly but independent horizontal targets are33–34px; physical touch unverified.'],
  ['Responsive behavior','PASS','320/1280px resize,160px constrained token, viewed RTL/ellipsis and usable action coverage. Full browser text zoom not claimed.'],
  ['Integration','FAIL','Forms/fieldset/overlay/constrained hosts work; native hidden root contract fails.'],
  ['Theme compatibility','UNVERIFIED','Light/dark/forest viewed; Chromium/Firefox settled forced colors checked; WebKit unsupported adjustment and complete contrast sweep unverified.'],
  ['RTL','PASS','Logical geometry/Arabic names and actual delete routing checked; ChipSet-owned navigation not separately claimed.'],
  ['SSR and hydration','PASS','Production JS-disabled CSS/HTML and hydrated single transition without console errors in all3 engines.'],
  ['RSC compatibility','PASS','Real passive-page Flight lacks Chip client references; dispatcher/content emitted boundaries preserved.'],
  ['Browser compatibility','FAIL','Shared confirmed findings reproduced in Chromium156,Firefox157,WebKit27.2; scoped ordinary behavior works.'],
].map(([category,status,note])=>({category,status,evidence:evidence('report.md','raw/browser-results.json','raw/investigation-v2-results.json','raw/motion-control-summary.json','raw/production-results.json','raw/final-support-v2-results.json'),limits:note}));
const imagesViewed = evidence(
  'images/chromium-storybook.png','images/chromium-overview.png','images/firefox-overview.png',
  'images/chromium-narrow-rtl.png','images/webkit-narrow-rtl.png','images/chromium-large-text.png',
  'images/webkit-dark-brand.png','images/chromium-forced-colors.png','images/chromium-nested-overlay.png',
  'images/chromium-remove-hover-v2.png','images/chromium-remove-focus-v2.png','images/firefox-hidden-proof-v2.png',
  'images/chromium-production.png','images/native-probe.png',
  ...['chromium','firefox','webkit'].flatMap(engine=>['expressive-no-preference','standard-no-preference','expressive-reduce'].map(mode=>`images/control-${engine}-${mode}-native-contact.png`)),
);
const initial = await readFile(dir+'initial-inventory.md');
const first = JSON.parse(await readFile(dir+'raw/first-ui-check.json','utf8'));
const summary = {
  component:'Chip',slug:'chip',result:'FAIL',discoverySavedAt:'2026-11-29T21:30:09.497Z',firstUiCheckAt:first.firstUiCheckAt,
  completedAt:new Date().toISOString(),initialInventorySha256:createHash('sha256').update(initial).digest('hex'),
  initialInventoryMtime:(await stat(dir+'initial-inventory.md')).mtime.toISOString(),environment,browsers,checklist,
  findingsCount:findings.length,confirmedFindingsCount:2,proposedFindingsCount:1,
  methodologyGaps:[
    'Required public design docs exposed implementer verification claims before discovery; explicitly recorded, not used as outcomes.',
    'Original broad C05 input non-color cue was an unsupported overgeneralization; retained and corrected after observation with affected rerun.',
    'Diagnostic operational PASS labels for measurement/axe collection are not product verdicts; report independently examines arrays and deviations.',
    'First target-grid summary merged neighboring owners; original preserved and root-specific grid/control rerun.',
    'Stable-waiting locator interruption was not meaningful rapid input and caused automation scroll; direct mouse control discriminated in the same fixture and compact native recorder.',
    'Two setup errors (motion import path, Axe implicit context) retained and corrected in fresh diagnostic script versions.',
    'Native25fps frame timestamps do not guarantee exact document-clock alignment or sub-frame coverage; gap limits retained.',
  ],
  unverified:[
    'Chromium standard normal entry53ms and expressive reduced entry53.2ms rAF gaps exceed initial50ms limit.',
    'WebKit real forced-color-adjust behavior unsupported despite media match; full all-state contrast sweep not measured.',
    'Original mandatory non-color input-selection cue oracle lacks source support; revised pressed-state input contract verified.',
    'Figma parity, human baseline signoff, real assistive technologies, physical touch devices, native Linux visual baselines, full browser text-only zoom, production performance/tree-shaking budgets, and velocity-preserving motion.',
    'Audit-only scope contains no implementation fix or independent fix re-verification.',
  ],
  imagesViewed,localOnlyDoNotPublish:[prefix+'source-local/'],publicSafeSourceMetadata:[prefix+'source-access-control.json'],
  nativeEvidence:{recordings:36,totalFrames:2206,adequateSamplingRecords:34,maxFrameGapMs:53.2,pairedSamplesMinimum:42,truncatedRecords:0,sampledSpatialViolations:0,videoFps:25,contactSheetsActuallyViewed:9},
  closure:'All own browser contexts/browsers and bounded commands have completed. No shared service was stopped; no product/test/baseline files edited, no Issues/uploads or human signoff.',
};
await writeFile(dir+'findings.json',JSON.stringify(findings,null,2)+'\n');
await writeFile(dir+'summary.json',JSON.stringify(summary,null,2)+'\n');
const sources=JSON.parse(await readFile(dir+'source-access-control.json','utf8'));
sources.push(
  {url:'https://www.w3.org/WAI/ARIA/apg/patterns/button/',accessedAt:'2026-11-29',access:'web tool full readable content',revision:'accessed current APG',note:'Button role/name/pressed/keyboard; no wholesale body retained.'},
  {url:'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute',accessedAt:'2026-11-29',access:'web tool full readable content',revision:'Living Standard27November2026',note:'Native hidden semantics and author CSS caution; no wholesale body retained.'},
  {url:'https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element',accessedAt:'2026-11-29',access:'web tool full readable content',revision:'Living Standard27November2026',note:'Native button/form semantics; no wholesale body retained.'},
);
await writeFile(dir+'source-access-control.json',JSON.stringify(sources,null,2)+'\n');
for(const path of imagesViewed){await stat(new URL('../../../../../'+path,import.meta.url));}
console.log(JSON.stringify({component:summary.component,result:summary.result,findingsCount:summary.findingsCount,checklistRows:checklist.length,imagesViewed:imagesViewed.length,hash:summary.initialInventorySha256}));
