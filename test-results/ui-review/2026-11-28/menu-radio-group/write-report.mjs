import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const dir = new URL('./', import.meta.url).pathname;
const prefix = 'test-results/ui-review/2026-11-28/menu-radio-group/';
const timing = JSON.parse(await readFile(`${dir}discovery-timing.json`, 'utf8'));
const first = JSON.parse(await readFile(`${dir}audit-v1.json`, 'utf8'));
const controls = JSON.parse(await readFile(`${dir}controls-v2.json`, 'utf8'));
const amendments = await readFile(`${dir}amendments.md`, 'utf8');
const inventoryHash = createHash('sha256').update(await readFile(`${dir}initial-inventory.md`)).digest('hex');
const savedAt = new Date().toISOString();
const imagesViewed = [
  'images/chromium-storybook-selection.png', 'images/chromium-hidden-vs-native.png',
  'images/chromium-theme-0.png', 'images/chromium-forced-colors-disabled.png',
  'images/chromium-rtl-large-320x480.png', 'images/firefox-storybook-selection.png',
  'images/webkit-storybook-selection.png', 'images/webkit-hidden-vs-native.png',
  'images/chromium-theme-1.png', 'images/chromium-rtl-large-480x320.png',
  'images/chromium-compound-320x240.png',
  ...['chromium', 'firefox', 'webkit'].flatMap((browser) => ['normal', 'reduced'].map((motion) => `images/native-${browser}-${motion}-contact.png`)),
  ...['030', '031', '032', '033'].map((frame) => `native-frames/webkit-normal/frame-${frame}.png`),
  'images/webkit-paint-screenshot-40ms.png', 'images/webkit-paint-screenshot-90ms.png',
  'images/paint-repeat-webkit-contact.png', 'images/paint-repeat-chromium-contact.png',
  'images/hidden-three-engines-contact.png', 'images/chromium-touch.png',
  'images/chromium-constrained.png', 'images/chromium-nested.png', 'images/chromium-touch-hidden.png',
].map((file) => prefix + file);
const findings = [
  {
    id: 'MRG-F01', component: 'MenuRadioGroup', title: 'Default flex styling overrides MenuRadioGroup’s native hidden attribute',
    category: 'bug', severity: 'medium', priority: 'P2', confidence: 'confirmed',
    description: 'The public native div prop hidden is accepted and forwarded, but the default group class sets display:flex and leaves the hidden group painted, accessible and operable. This can expose settings a consumer intentionally hides. Reproduced in all three engines, against an equivalent bare hidden div, and through actual keyboard, mouse and emulated-touch input.',
    steps: [
      'Render a Menu with an ordinary group followed by <MenuRadioGroup hidden label="Hidden setting" defaultValue="secret"><MenuRadioItem value="secret">Private hidden choice</MenuRadioItem></MenuRadioGroup>.',
      'Open the Menu through its button. The retained reproduction uses the built public package in harness.html?case=hidden&stay=1.',
      'Press End and inspect focus and the menu accessibility snapshot.',
      'Click the hidden choice, or tap it in a 390px mobile/touch context with a viewport meta tag; compare with an ordinary <div hidden> control.'
    ],
    expected: 'A group in the native Hidden state has no visible box, is absent from the accessibility tree and menu traversal, and cannot receive ordinary mouse/touch activation; the bare hidden div control behaves that way.',
    actual: 'All three engines retain hidden=true with computed display:flex and an approximately 209×90 CSS px group box. The named hidden group/item appears in the accessibility snapshot; End focuses secret and center hit testing reaches it. Actual emulated touch produces a trusted click with pointerType=touch. The bare hidden div is display:none and 0×0.',
    environment: 'macOS arm64; Node26.13.1/Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0 (isolated CFFIXED_USER_HOME), WebKit27.2; desktop1024×768 and Chromium390×640 coarse touch.',
    invariantIds: ['MRG-09'],
    sources: [
      { url: 'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute', note: 'Living Standard updated27Nov2026, read29Nov2026; Hidden state and the author stylesheet responsibility to preserve it.' },
      { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/menu/menu.types.ts#L91', note: 'MenuRadioGroup inherits native div props through MenuGroupProps.' }
    ],
    evidence: ['images/hidden-three-engines-contact.png', 'images/chromium-touch-hidden.png', 'controls-v2.json', 'audit-v1.json', 'final-controls.json', 'harness-v1.tsx'].map((file) => prefix + file),
    rootCause: 'menu.styles.ts groupStyles sets display:flex without a hidden-state override. MenuRadioGroup applies that class while forwarding hidden; the author rule takes precedence over the browser’s ordinary hidden rendering rule. No consumer display override was applied to the hidden group.',
    suggestedSolution: 'Preserve native hidden rendering in the group’s extracted styles, while keeping ordinary visible groups and grouped surfaces intact. Check shared group-style consumers before consolidating the fix.',
    acceptanceCriteria: ['hidden=true groups have no painted layout box, AX entry or menu focus stop.', 'Mouse and touch cannot activate a child of a hidden group; hidden=false remains visible.', 'Verify both standard/grouped layouts and a runtime hidden toggle in Chromium, Firefox and WebKit.'],
    regressionRecommendations: ['Compare with an equivalent bare div hidden control using actual geometry, AX and End/arrow navigation.', 'Include an actual touch/mouse attempt rather than relying only on attribute presence.', 'Keep tests beside the Menu owner and register a native-visibility requirement.'],
    affectedComponents: ['MenuRadioGroup']
  },
  {
    id: 'MRG-I02', component: 'MenuRadioGroup', title: 'Investigate stretched menu group captions in WebKit native motion recordings',
    category: 'investigation', severity: 'medium', priority: 'P2', confidence: 'investigation',
    description: 'Screenshot-free WebKit normal-motion recordings repeatedly paint tall/narrow captions and option glyphs during opening. Actual DOM line boxes and text Range bounds remain stable, so green geometry assertions do not establish glyph-paint conformance. Separate screenshots show ordinary glyphs but also change the sampled animation pose, leaving browser/compositor/native-video-capture attribution unresolved. This is not reported as a confirmed product defect.',
    steps: ['Run paint-controls.mts against the unmodified v1 harness in WebKit27.2 at640×600 with normal motion and loaded Roboto.', 'Review the two real-input opening cycles in the retained native video, decoded without resizing at25fps.', 'Compare paint-repeat-webkit-contact.png (e.g. f36/f38 and f68) and native-frames/webkit-normal/frame-030.png through frame-033.png with the settled pose.', 'Compare paint-controls.json Range/line-box/transform samples and the separate no-video screenshot controls.'],
    expected: 'Vertical Menu unfolding keeps group-caption glyph dimensions readable and stable, including expressive surface overshoot; actual paint and layout evidence should agree, or a documented recorder limitation should explain the discrepancy.',
    actual: 'Native WebKit video shows elongated caption/item glyphs in multiple opening samples and both repeat cycles. The same text Range remains14.0625px tall and caption line box16px with loaded50012pxRoboto, while inverse transforms and menu scale change. Separate screenshots do not reproduce the elongation and cannot be treated as a clean same-pose control. Chromium/Firefox normal native sheets do not show this distortion. A single narrower first-visible Chromium reduced-motion native image also lacked a matching DOM-width change and was not reproduced in its bounded repeat.',
    environment: 'macOS arm64 WebKit27.2; built public package; real clock; viewport/video/native frame640×600; video25fps; no screenshot activity during native recordings. Chromium reduced-motion control retained separately.',
    invariantIds: ['MRG-07', 'MRG-06'],
    sources: [
      { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/menu.md#expressive-appearance-and-motion', note: 'Public adaptation keeps caption/text dimensions while the surface unfolds vertically; supports the original paint invariant, not a no-overshoot policy.' },
      { url: 'https://m3.material.io/components/menus/guidelines', note: 'Official living menu motion guidance accessed in actual Chromium29Nov2026; no exact Figma/native-video parity is claimed.' }
    ],
    evidence: ['images/paint-repeat-webkit-contact.png', 'images/native-webkit-normal-contact.png', 'native-frames/webkit-normal/frame-031.png', 'images/webkit-paint-screenshot-90ms.png', 'paint-controls.json', 'native-motion-webkit-normal.json', 'paint-controls/webkit/page@82007addd400a434245a6d2348447720.webm', 'paint-native-metadata.json'].map((file) => prefix + file),
    rootCause: 'Unknown: WebKit paint/compositor behavior, inverse-scale custom-property synchronization, or the native video capture path remain competing explanations. DOM rectangle and Range evidence alone cannot decide.',
    suggestedSolution: 'Use a headed browser or independent OS-level recording/display capture for the same real-clock fixture. Establish whether users see the distortion before changing implementation; then isolate the inverse-transform path or document a proven recorder limitation.',
    acceptanceCriteria: ['Establish product-versus-recorder attribution with independent visual evidence.', 'If user-visible, retain a failing native-paint regression and independently reverify caption glyph size through opening/closing after correction.', 'Retain the existing allowed1.05 surface overshoot, paired geometry and normal/reduced contracts; do not substitute endpoint screenshots for intermediate review.'],
    regressionRecommendations: ['Keep actual text Range bounds and native-frame visual review alongside shared rectangle constraints.', 'Separate screenshot and video controls because screenshots changed the sampled WebKit animation pose.', 'Do not claim a motion PASS merely from adequate rAF cadence or a stable line box.'],
    affectedComponents: ['MenuRadioGroup']
  }
];
const checklist = [
  ['Functional correctness','FAIL','MRG-01/02/03 pass nonhidden selection/ownership/cancellation; MRG-09 fails native visibility. controls-v2.json, final-controls.json.'],
  ['Behavioral correctness','FAIL','MRG-04 ordinary focus/exit and rapid interaction pass; hidden group receives End focus and input (MRG-09).'],
  ['Visual correctness','FAIL','Viewed static themes/groups are readable; hidden group is painted. Native WebKit glyph paint remains unverified (MRG-I02). No Figma/baseline signoff.'],
  ['Motion correctness','UNVERIFIED','Actual paired geometry passes normal/reduced across3 engines; native WebKit paint discrepancy and first-visible Chromium reduced capture remain unresolved.'],
  ['Layout stability','FAIL','MRG-07 measured permitted overshoot/alignment/gap pass; hidden group unexpectedly reserves90px (MRG-09); native paint limits retained.'],
  ['Accessibility','FAIL','Axe group scans zero violations across3 engines; names and checked/disabled states pass manually. Hidden group remains in AX and keyboard traversal (MRG-09). Physical AT unverified.'],
  ['Keyboard interaction','FAIL','Fresh pointer/keyboard, Home/End/arrows, Enter, Tab/Shift+Tab and Escape pass for visible groups; End reaches hidden secret.'],
  ['Touch interaction','FAIL','Ordinary coarse390px selection and48px targets pass. Actual trusted touch click activates the visible child of hidden=true group (final-controls.json). Emulation only.'],
  ['Responsive behavior','PASS','Declared nonhidden boundaries: RTL200% typography320×480 to480×320; long caption/scroll reachability; German compound320×240; actual390px mobile viewport. No full viewport/content Cartesian claim.'],
  ['Integration','FAIL','Constrained160px overflow-hidden parent and nested Dialog selection/Escape pass. Native div visibility integration fails against bare control (MRG-09).'],
  ['Theme compatibility','PASS','Declared static Chromium light/dark, material/forest, standard/vibrant and real supported forced-colors control reviewed. Normal/reduced input/geometry run all3 engines. Untested cross-engine brand combinations not claimed.'],
  ['RTL','PASS','Arabic caption/options at200% typography, logical alignment, scrolling and selection verified in Chromium. Cross-engine RTL Cartesian coverage not claimed.'],
  ['SSR and hydration','PASS','Production Next3100/menus HTTP200, no-JS triggers/omitted portal control, actual controlled/uncontrolled group hydration and persistence; zero own console errors.'],
  ['RSC compatibility','UNVERIFIED','Emitted group client directive preserved and actual Next client composition works. Available server-authored route lacks MenuRadioGroup; server-authored/streamed group path not executed.'],
  ['Browser compatibility','FAIL','Actual Chromium156.0.8078.4, Firefox157.0, WebKit27.2: hidden repro in each; WebKit paint claim additionally unverified. macOSarm64, not iOS/LinuxCI.']
].map(([category, status, evidence]) => ({ category, status, evidence }));
const sourceAccess = JSON.parse(await readFile(`${dir}source-access-control.json`, 'utf8'));
sourceAccess.push(
  { url: 'https://www.w3.org/WAI/ARIA/apg/patterns/menubar/', accessDate: '2026-11-29', mechanism: 'web tool readable HTML', note: 'Menu composite, radio checked state, disabled focus and Tab/Escape behavior.' },
  { url: 'https://base-ui.com/react/components/menu', accessDate: '2026-11-29', mechanism: 'web tool readable HTML', revision: '1.9.0', note: 'RadioGroup public anatomy/API consulted; implementation outcomes not an oracle.' },
  { url: 'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute', accessDate: '2026-11-29', mechanism: 'web tool readable HTML', revision: 'Living Standard27Nov2026', note: 'Post-observation source supplement supports predeclared native visibility contract.' },
  { url: 'https://www.w3.org/TR/wai-aria-1.2/#menuitemradio', accessDate: '2026-11-29', mechanism: 'web tool readable HTML', revision: 'Recommendation06Jun2023', note: 'Menu radio semantics; no native form-control requirement inferred.' }
);
await writeFile(`${dir}source-access-control.json`, JSON.stringify(sourceAccess, null, 2));
const summary = {
  component: 'MenuRadioGroup', slug: 'menu-radio-group', overall: 'FAIL', reviewer: '/root/qa_menu_radio_group',
  discoverySavedAt: timing.discoverySavedAt, firstUiCheckAt: timing.firstUiCheckAt, reportSavedAt: savedAt,
  worktree: '/Users/abriginets/react-md3e', commit: '7d51532e4ab8785c9ccca063079a47de7272f435', inventorySha256: inventoryHash,
  browsers: first.environments, checklist, findingsCount: findings.length, confirmedFindingsCount: 1, investigationFindingsCount: 1,
  methodologyGaps: [
    'Stable line boxes/Range bounds and green actual-rectangle constraints do not prove native glyph rasterization conformance.',
    'Separate WebKit screenshot controls changed sampled motion pose; screenshot capture is not an unquestioned intermediate-paint oracle.',
    'Existing family test covers one radio group/persistence and aria-disabled but lacks actual disabled group input, independent groups and native hidden comparison; its slowed5s transform checks do not establish this cross-engine native glyph behavior.',
    'The first ad-hoc diagnostic overasserted same-value callback suppression and attempted actionability-blocked disabled locator.click; failures preserved and bounded actual-input/oracle controls rerun.'
  ],
  unverified: ['MRG-07 WebKit native glyph paint attribution; Chromium reduced first-visible native-width discrepancy not reproduced in bounded repeat.', 'Server-authored/streamed MenuRadioGroup RSC execution (current production specimen places group in client MenuDemo).', 'Physical touch devices, physical keyboard preferences outside host, assistive technology, CI/Linux and Figma/pixel parity.', 'Human visual baseline approval and post-fix independent re-verification; no fixes/baseline updates performed.'],
  imagesViewed, localOnlyDoNotPublish: [prefix + 'source-local/'], publicSafeSourceMetadata: [prefix + 'source-access-control.json'],
  unviewedArtifactLimit: 'Native video was decoded without resizing; listed contact-sheet frames and four full WebKit frames were actually inspected, not every decoded frame. No continuous or sub-frame absence claim.',
  browsersClosed: true, productFilesChanged: false, issuesCreatedByThisAgent: 0
};
const motionRows = first.motion.map((m) => `| ${m.id} | ${m.frames} | ${m.analysis.maxFrameGapMs.toFixed(1)}ms | ${m.analysis.coverage[0].samples} | ${m.intermediateHeights.length} | 0 / false |`).join('\n');
const report = `# UI QA report — MenuRadioGroup

Task / original requirements: Comprehensive independent catalog audit/backlog, assigned only MenuRadioGroup. Original request and execution contract are in orchestration/original-user-request.md and agent-brief.md. No product/test/baseline fixes, Issues, uploads or approvals by this reviewer.
Component purpose/public contract: A named menu setting group with mutually exclusive string selection, independent from neighboring groups; controlled/uncontrolled ownership, disabled propagation and cancelable change callback; native div props/ref. It participates in its parent Menu navigation/layout/portal; it is not a native form radio input.
Commit/worktree: /Users/abriginets/react-md3e at7d51532e4ab8785c9ccca063079a47de7272f435. Own writes only this diagnostic directory. Reviewer: /root/qa_menu_radio_group.

## UI Invariant Discovery — completed before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), v1, saved **${timing.discoverySavedAt}**. SHA256 ${inventoryHash}.
First library UI check: **${timing.firstUiCheckAt}**. Report saved ${savedAt}.
The initial document records all six discovery bases, seven categories, anatomy/state/input map, explicit/derived criteria, legitimate counterexamples, fixed tolerances, spatial envelopes and finite scenarios. No component UI, existing screenshots/traces/outcomes or sibling findings were examined before it was saved. Required design/architecture docs contain implementation descriptions/past verification statements; exposure was disclosed, and those claims were not evidence of present correctness.

Sources actually accessed: official exact Material menu overview/specs/guidelines/accessibility pages rendered HTTP200 in Chromium; living November2025 Expressive update. W3C APG menu pattern and ARIA1.2, Base UI1.9.0 public docs, pinned AndroidX MenuTokens.kt revision33b3d2d28722bf91670634ab0e707192330de497. Public menu types/exports and repository contract/workflow/utilities read. WHATWG hidden standard supplemented MRG-09 after observation. Exact access metadata: [source-access-control.json](source-access-control.json). Wholesale reference material stays in source-local/ and must not be published. No Google Figma node/pixel parity claimed. Grouped surfaces are the explicit repository web adaptation; official M3 recommends web dividers. No exact Android baseline token geometry was imposed on this wrapper.

### Inventory amendments / retained failures

${amendments.replace('# Post-observation amendments and oracle corrections', '').trim()}

- A4 / MRG-07, discovered during native-frame review after the geometry run: WebKit glyph paint disagreed with stable line-box/Range rectangles; Chromium reduced first-visible native image also appeared narrower than later frames without a matching rectangle-width change. The original glyph-dimension and paired-geometry contract is unchanged. Both observations were retained; bounded screenshot-free repeats and separate screenshot controls followed. Native-versus-layout discrepancy remains an open attribution hypothesis, not an exception fitted to green assertions. Details below.

## Execution and invariant results

Commands: asdf exec node read-sources.mjs; node --experimental-strip-types audit-v1.mts, controls-v2.mts and paint-controls.mts; node final-controls.mjs (all full paths under this directory). Browser/HTTP calls used authorized require_escalated. Own services/builds/global tests/cleaners were never started. Firefox uses only spawned browser CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-menu-radio-group, the predeclared host workaround. V1 harness remained immutable and its menu-radio-group-v1 marker and actual DOM props were checked; Vite cache/HMR was not relied on. Mobile meta viewport and actual innerWidth/clientWidth390 verified.

Actual browsers: Chromium156.0.8078.4; Firefox157.0; WebKit27.2; macOSarm64, Node26.13.1 / Playwright1.64.1. All own browsers/contexts closed in finally blocks. Browser warnings/page errors: none in the monitored audit/control runs. Installed public-package imports only for the consumer harness; testing utilities alone import source. Emitted group JS retains use client. No standalone react-server Node oracle used.

Failed attempts retained: audit-v1 has one overstrict repeat-callback assertion and one disabled locator-actionability timeout per engine; corrected cases pass in controls-v2 without changing product behavior or the immutable inventory. Hidden assertion failures remain genuine FAIL, even though later diagnostic confirmation checks use PASS to mean successful reproduction. Initial Python contact helper failed because Pillow is unavailable; retained script, then used installed sharp and Playwright ffmpeg for unaltered native decode/crops. ffmpeg metadata-only invocation exits1 because no output was requested; it was a probe, not a product check.

| Invariant / version | Status | Expected vs observed and scope | Evidence / adequacy |
|---|---|---|---|
| MRG-01 v1+A1 | PASS | Distinct selection exactly one callback; at most one checked child/group; second group unaffected; both values survive reopen. Repeated checked activation reports one same-value callback and leaves state stable; no unsupported suppression promise. | controls-v2.json all3; audit-v1 raw failure retained. |
| MRG-02 v1 | PASS | Frozen owner retains Alpha while reporting requested Beta; owner update switches without new user callback; normal controlled update and missing default value covered. | audit-v1.json all3. |
| MRG-03 v1+A2 | PASS | False/newly preventDefault retain prior value; default item dismissal may still close. Explicit item onClick veto cancels activation/dismissal. Disabled group/item withstand actual mouse coordinates and Enter/Space; independent group works. | audit-v1 cancellation; controls-v2 actual disabled input all3. |
| MRG-04 v1 | PASS for visible groups | Fresh pointer opens parent container, fresh keyboard focuses Alpha; Home/Down crosses into Gamma without change; End/activation, Tab to after input, Shift+Tab to opener and Escape restoration work in all3. Group/caption adds no extra focus stop. Hidden exception is a defect underMRG-09. | audit-v1 focus/event snapshots, real inputs. |
| MRG-05 v1 | PASS for declared nonhidden boundaries | Group captions precede own choices and wrap; 200% Arabic text at320×480 and480×320 remains scroll-reachable/selectable; compound caption320×240 fits the chosen case without horizontal scrollbar. Endpoint grouped gap2px; ordinary geometry stable. Scrolling rows beyond popup viewport is the predeclared exception. | Viewed boundary images; audit-v1/controls-v2 and paired settled boxes. Longer unbroken strings not universally claimed. |
| MRG-06 v1 | PASS for static checked/disabled/themes; transient paint UNVERIFIED | Viewed static captions/selection/checkmarks/focus and actual supported Chromium forced-colors are legible. Native WebKit opening text appearance is unresolved underMRG-07/I02. | Static images and axe all3; native frames/paint-controls. Figma/AT unavailable. |
| MRG-07 v1 | UNVERIFIED overall | Actual rect envelope/alignment/scaled gap/trigger stability and caption line height pass; normal real interpolation and reduced instant endpoints evidenced. WebKit rasterized glyph distortion repeats despite constant Range/line-box bounds; capture/compositor attribution unresolved. | All motion JSON + viewed native contacts; no blanket motion PASS from geometry. |
| MRG-08 v1 | PASS | Selection works beyond160px overflow-hidden parent; nested Dialog stays when Menu escapes, next Escape closes Dialog; resize keeps long choices reachable. Rapid interrupted toggles do not duplicate the distinct accepted change. | audit-v1 + viewed constrained/nested images, Chromium scoped integration. |
| MRG-09 v1+S1 | FAIL | Native id/class/style/title/ref/names work; hidden=true group is ~209×90px/display:flex, AX-visible, focusable and touch-hittable versus bare hidden div0×0. | all3 raw and viewed hidden contact; final-controls trusted touch. MRG-F01. |
| MRG-10 v1 | UNVERIFIED overall | Built Storybook group selection/persistence works all3. Production Next controlled/uncontrolled group works, HTTP200 no-JS triggers/portal omission expected and no hydration console errors. Server-authored/streamed group specimen unavailable. | audit-v1/final-controls; actual client directive preserved. SSR/hydration scoped PASS, RSC group path unexecuted. |

### Spatial and native-motion evidence

Pre-test envelope allowed deliberate1.05 vertical overshoot; the actual peak147px from140px settled group is within that contract. Gap scales0–2.1px, inline edges/width stay coupled, caption line box16px stays within its declared1px tolerance, trigger remains stable. Shared recordMotion armed before real input; analyzeSpatialConstraints and expectSpatialConstraints used actual paired intermediate rectangles. No fake clock, altered duration or animation pause. Zero sampled spatial violations, no truncation or missing pairs in the first-run contracts.

| Run | Frames | Max rAF gap | Paired group samples | Distinct normal interior heights | Violations / truncated |
|---|---:|---:|---:|---:|---|
${motionRows}

Screenshot-free repeat recordings have max gaps47.8/54.5ms Chromium normal/reduced,27/23ms Firefox and30/30ms WebKit; all below100ms predeclared bound, paired geometry adequate. Normal native animation/interior poses exist; reduced motion has no interior-pose obligation. Native videos640×600 were decoded at25fps without resize/interpolation and contact crops retain native pixel scale. Metadata records frame indices; selected contacts and full WebKit frames were actually viewed. This is sampled evidence, not every native/sub-frame absence assurance. Native WebKit paint anomaly means glyph correctness remains UNVERIFIED despite adequate rectangles/cadence.

## Anomalies and investigation beyond assertions

- **A1 / MRG-01 — diagnostic wrong oracle, resolved.** Selected Beta reactivation emitted a third cumulative callback, contradicting the script's stricter assertion. Source/public contract does not promise suppression. The preserved failure is followed by an explicitly documented per-activation control; independent groups/persistence pass all3. No new product defect inferred.
- **A2 / MRG-03 — diagnostic actionability failure, resolved.** locator.click refused aria-disabled, so it did not perform an input. Actual mouse coordinates plus actual Arrow/Enter/Space reproduced blocked selection without callbacks while the enabled neighboring group selected successfully in all3. No product failure hidden.
- **A3 / MRG-09 — confirmed defect MRG-F01.** hidden=true is forwarded yet author flex overrides native hiding. All3 engines, bare-div control, AX/focus/hit checks, actual mouse and trusted touch establish the violation. Shared group-style source explains the mechanism. User consequence: unintentionally exposed/operable settings. Remains FAIL; no fixes/reverification performed.
- **A4 / MRG-07 — unconfirmed paint anomaly MRG-I02.** Initial clean WebKit normal native frames030–032 (25fps sampled times~1.16–1.24s) show tall/narrow captions/glyphs, frame033 ordinary glyphs. A bounded screenshot-free repeat reproduces it in both cycles (viewed contact f36/f38 andf68). Viewport, video and decoded frame are640×600 with unaltered crops; loadedRoboto verified; no simultaneous screenshots. Competing explanations: actual WebKit paint/compositor/inverse-scale synchronization; native video capture/timing artifact; font/raster path. The text Range remains14.0625px and line box16px, so the original green BCR assertion cannot discriminate paint. Separate no-video screenshots at40/90ms display ordinary glyphs, but before/after geometry jumps to a later/full pose during capture, making those captures inadequate to establish same-pose real rendering. Native distortion is reproducible; whether actual display users see it is unresolved. Next discriminating check: headed/native OS display capture or alternative capture backend against this exact fixture; no recursive pipeline audit here. Motion/paint conformance UNVERIFIED, not a confirmed bug.
- **A5 / MRG-07 — retained first-visible Chromium reduced native-width anomaly.** One original native frame appears to paint a narrower first group despite width156.609px in paired layout samples. A separate two-cycle screenshot-free reduced recording does not show the narrower treatment in viewed frames. Could be capture/first-paint artifact; not explained by endpoint correctness. Retain original native contact and repeat; no standalone product bug asserted, first-visible reduced paint claim UNVERIFIED pending independent display capture. This shares the capture-versus-layout investigation limit above.

Observation review included geometry, actual native pixels, caption readability, independent selected state, event counts/types/cancellation, focus, AX names/snapshots, hit testing, console, scroll reachability and nested integration. A green axe/geometry result did not dismiss A3/A4.

## Component checklist

| Category | Status | Evidence / scope / limitation |
|---|---|---|
${checklist.map((row) => `| ${row.category} | ${row.status} | ${row.evidence} |`).join('\n')}

Native form reset/fieldset/submission and polymorphic render/as are NOT APPLICABLE: this menu setting group exposes div attributes and string selection, no native input name/form/reset participation or polymorphic API. No missing reset behavior inferred from defaultValue. Its inherited native hidden attribute remains applicable.

## Findings and handoff

Overall **FAIL**: MRG-F01 confirmed medium/P2; MRG-I02 medium/P2 investigation with affected motion claims UNVERIFIED. Full structured issues: [findings.json](findings.json). No Issues/assets uploaded by this reviewer; orchestrator owns consolidation/publication. MenuGroup shared styling may warrant consolidation only with its owner's actual evidence; this report's affected-component claims remain MenuRadioGroup.

Existing test audit: family menu.browser.spec.ts112–155 checks radio close/persistence and disabled ARIA; it does not independently prove two-group isolation, actual disabled group input, either group-level veto, ref/native visibility or canceled/normal native form reset (the latter inapplicable here). The motion test starting~330 slows the token to5s/seeks transforms; it is not evidence of real-speed cross-engine caption paint. Add native hidden regression with geometry/AX/focus/touch control, and keep glyph native-image review separate from line boxes. No tests or thresholds edited here.

Baseline candidates/human signoff: **UNVERIFIED**, none created or approved. Post-fix independent re-verification pending; same preserved contract must be reused. Physical devices/AT, Figma parity, CI/Linux and server-authored group RSC path unverified; exhaustive parent Menu audit is outside this owner.

Images actually opened with vision tooling (${imagesViewed.length}; a contact's source screenshots are not individually claimed as opened):

${imagesViewed.map((file) => `- [${file.slice(prefix.length)}](${file.slice(prefix.length)})`).join('\n')}
`;
await writeFile(`${dir}report.md`, report);
await writeFile(`${dir}findings.json`, JSON.stringify(findings, null, 2));
await writeFile(`${dir}summary.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify({ savedAt, inventoryHash, findingsCount: findings.length, checklistRows: checklist.length, imagesViewed: imagesViewed.length }));
