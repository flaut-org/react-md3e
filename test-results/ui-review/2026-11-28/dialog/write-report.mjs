import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const dir = 'test-results/ui-review/2026-11-28/dialog';
const head = '7d51532e4ab8785c9ccca063079a47de7272f435';
const source = `https://github.com/flaut-org/react-md3e/blob/${head}/docs/components/dialog.md`;
const raw = JSON.parse(await readFile(`${dir}/rerun/raw-results.json`, 'utf8'));
const environment = 'macOS arm64; Node 26.13.1; Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2; public built package at '+head+'. Core 1000x720 light LTR normal/reduced motion; compact 320x480 dark RTL; resize/short 320x220, emulated touch 390x700. Firefox isolated CFFIXED_USER_HOME workaround (Playwright #42768); no physical iOS or assistive technology testing.';
const findings = [
  {
    id: 'DLG-F01', component: 'Dialog', title: 'Keep focus inside a controlled Dialog when backdrop dismissal is vetoed', category: 'accessibility', severity: 'medium', priority: 'P2', confidence: 'confirmed',
    description: 'A controlled modal remains visibly open when its consumer ignores onClose, as documented, but a backdrop click leaves keyboard focus on document.body outside the active modal. This persists after 200ms in all three engines and both motion preferences. Subsequent typing no longer reaches the field under edit; the next Tab recovers into the dialog at the confirming action rather than preserving the editing location. This is distinct from temporary focus-guard handoff during Tab wrapping.',
    steps: ['Serve the provided public-package harness (large-harness.html?veto=true) or compose <Dialog open={open} onClose={() => {}}> with a labeled input and normal cancel/confirm buttons.', 'Open using the visible opener, wait for native entry to settle, and focus/type into Collection name.', 'Click the actual backdrop at viewport coordinate (5,5), outside the centered popup.', 'Wait 200ms; inspect document.activeElement and type Z. Then press Tab to observe recovery.'],
    expected: 'Ignoring the close request retains the modal and its focus containment; restore/retain an element inside the still-open modal. A temporary internal focus sentinel is permitted, but settled focus must not be BODY outside it.',
    actual: 'open remains true and exactly one native backdropClick request fires. activeElement is BODY after settlement. The input remains "Collection under edit" after typing Z. The next Tab focuses confirm. Reproduced in Chromium, Firefox and WebKit normal/reduced motion.', environment,
    invariantIds: ['DLG-01', 'DLG-02'],
    sources: [{ url: source+'#focus-dismissal-scrolling-and-motion', note: 'Public controlled veto and focus-containment contract; consumer need not supply a special trigger prop.' }, { url: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/', note: 'Modal focus is contained and background is inert.' }],
    evidence: [`${dir}/veto-before-outside-click.png`, `${dir}/veto-after-outside-click.png`, `${dir}/veto-impact.json`, `${dir}/focus-investigation.json`, `${dir}/veto-evidence.mjs`, `${dir}/harness-v2.tsx`],
    rootCause: 'Unknown at the wrapper/Base UI event integration boundary. Dialog forwards outside-press to onClose without cancelling or restoring focus when open remains true; persistent BODY focus is observed. Attribution to a primitive defect vs wrapper adaptation needs implementation work.',
    suggestedSolution: 'Preserve focus containment for a rejected outside-close request, coordinating native outside-press/default focus and controlled open ownership without changing callback count or forcing the consumer state closed.',
    acceptanceCriteria: ['A non-updating controlled consumer stays open and receives exactly one backdropClick request.', 'After rejected outside press, settled focus is inside the active modal and no background control can activate.', 'Typing/Tab recovery follows the documented editing/focus policy; ordinary accepted dismissal and nested restoration remain correct.'],
    regressionRecommendations: ['Add a real-pointer backdrop-veto regression with activeElement/event logs after native settlement and native typing.', 'Cover normal/reduced motion and Chromium/Firefox/WebKit; distinguish internal sentinels from persistent focus escape.', 'Retain default, explicit initial/final focus, accepted outside-close and nested-dialog controls.'], affectedComponents: ['Dialog']
  },
  {
    id: 'DLG-F02', component: 'Dialog', title: 'Provide a scroll fallback when enlarged Dialog chrome exceeds a short viewport', category: 'visual defect', severity: 'medium', priority: 'P2', confidence: 'confirmed',
    description: 'With ordinary paper-mode content and doubled theme typography in a 320x220 viewport, the fixed title/actions exceed the popup height. Initial input focus scrolls the overflow:hidden popup, hiding most of the title and the Cancel action. Real wheel input cannot reveal that clipped chrome. Keyboard Tab can recover the Cancel button by scrolling the hidden popup, so the defect is loss of readable context and pointer reachability rather than a universal keyboard trap.',
    steps: ['Load large-harness.html?long=true&large=true using the provided built-package consumer.', 'Use a 320x220 CSS-pixel viewport. The fixture overrides supported typography size/line-height CSS variables to 200%: headlineSmall 48/64px, bodyMedium and labelLarge 28/40px.', 'Open Dialog and wait for opacity 1 and completion of native finite transitions.', 'Observe title/Cancel clipping; wheel upward over the title and downward over actions, and inspect actual title/action rectangles and popup scroll position.', 'Compare the default-token 320x220 and enlarged 320x480 controls in the attached contact sheet.'],
    expected: 'When pinned title/action chrome cannot fit, ordinary prose/title and the dismissive control remain readable/reachable through an accessible layout or outer-scroll fallback. Content may scroll; essential chrome must not be clipped behind an overflow:hidden surface with no pointer scrolling route.',
    actual: 'Popup y=24..196, height 172, scrollHeight 402 and scrollTop 163; title y=-139 with height 232; Cancel y=199..239, clipped below popup and viewport. Wheel up/down does not change popup or viewport scroll. Same geometry and hit-test failure in all three engines. Larger 480px height and scroll=body controls preserve a route through content.', environment,
    invariantIds: ['DLG-04', 'DLG-03', 'DLG-05'],
    sources: [{ url: source+'#focus-dismissal-scrolling-and-motion', note: 'Paper mode promises internally scrolling body with available title/actions; viewport margins/width are web adaptations.' }, { url: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html', note: 'No loss of ordinary content/function in constrained reflow; enlarged-theme/short-height combination is a derived stress invariant, not an assertion that this exact pair alone is the normative WCAG procedure.' }],
    evidence: [`${dir}/enlarged-dialog-comparison.png`, `${dir}/extra-v2/chromium-enlarged-220-paper.png`, `${dir}/extra-v2/firefox-enlarged-220-paper.png`, `${dir}/extra-v2/webkit-enlarged-220-paper.png`, `${dir}/enlarged-short-after-real-wheel.png`, `${dir}/extra-v2/extra-results.json`, `${dir}/final-probes.json`, `${dir}/harness-v2.tsx`],
    rootCause: 'The root surface combines max-block-size:100% and overflow:hidden with nonshrinking title/actions. When their combined height exceeds available space, initial focus scrolls the hidden popup instead of creating a user-scrollable outer fallback. Actual popup.scrollTop and child rectangles confirm the clipping mechanism.',
    suggestedSolution: 'Introduce an accessible whole-surface/viewport scroll fallback when pinned chrome exceeds available height, while retaining normal paper-mode pinned title/actions when they fit. Avoid making content or dismissive actions disappear behind hidden overflow.',
    acceptanceCriteria: ['At the evidenced 320x220/200% theme condition the complete task title and Cancel are reachable by pointer/keyboard without programmatic test scrolling.', 'Normal paper mode retains pinned title/actions when they fit; body and full-screen modes continue to work.', 'Initial focus must not silently hide essential task context with no user scroll route.'],
    regressionRecommendations: ['Add short-height/enlarged-typography tests that assert actual computed font sizes, hit tests and child-vs-popup rectangles.', 'Use real wheel/keyboard input rather than treating locator.scrollIntoViewIfNeeded as proof of user reachability.', 'Cover body/paper/full-screen, both motion preferences, long localized title/actions, and all browser engines.'], affectedComponents: ['Dialog']
  },
  {
    id: 'DLG-F03', component: 'Dialog', title: 'Investigate unnamed WebKit focus-guard commands without breaking VoiceOver containment', category: 'investigation', severity: 'medium', priority: 'P2', confidence: 'investigation',
    description: 'Settled WebKit Dialogs expose two anonymous button nodes before/after the named modal in Playwright ARIA snapshots, and unfiltered axe reports aria-command-name for the guards. Base UI 1.9.0 deliberately gives these guards role=button and removes aria-hidden on WebKit/VoiceOver to trap virtual-cursor movement. The DOM/axe discrepancy is reproducible, but actual VoiceOver announcement and user impact have not been exercised; retain an investigation rather than claiming a confirmed screen-reader defect.',
    steps: ['Open the provided normal-size named Dialog in Playwright WebKit 27.2 on macOS.', 'Wait for native entry completion and obtain a body ARIA snapshot and unfiltered axe scan.', 'Inspect the two data-base-ui-focus-guard spans with role=button, no accessible name and no aria-hidden.', 'Repeat normal/reduced motion and compare Chromium/Firefox. Follow up with actual VoiceOver on macOS Safari/WebKit, not just another DOM-only probe.'],
    expected: 'Resolve whether the intentional virtual-cursor guards are exposed/announced as unnamed actionable commands to actual VoiceOver, then preserve modal containment while providing appropriate semantics. WCAG 4.1.2 is the proposed criterion; upstream compatibility rationale must be assessed.',
    actual: 'Both WebKit preference modes show leading/trailing "- button" entries and axe aria-command-name on two visually hidden guards. Chromium/Firefox scans show no violations. Base UI FocusGuard source contains the explicit VoiceOver trapping rationale. Actual VoiceOver behavior UNVERIFIED.', environment,
    invariantIds: ['DLG-13', 'DLG-11'],
    sources: [{ url: 'https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html', note: 'Programmatically determinable names/roles for interface controls; source accessed independently after discovery amendment.' }, { url: 'https://base-ui.com/react/components/dialog', note: 'Underlying primitive accessibility contract. Installed @base-ui/react 1.9.0 utils/FocusGuard.mjs contains the intentional WebKit role-button workaround.' }],
    evidence: [`${dir}/webkit-no-preference-focus-investigation.png`, `${dir}/focus-investigation.json`, `${dir}/webkit-no-preference-investigation-axe.json`, `${dir}/webkit-reduce-investigation-axe.json`, `${dir}/investigate-focus.mjs`],
    rootCause: 'Established DOM mechanism: installed Base UI 1.9.0 FocusGuard assigns role=button and omits aria-hidden for its WebKit/VoiceOver platform branch. Whether this is an intentional necessary accessibility exception or a user-facing unnamed-control defect remains unresolved without AT verification.',
    suggestedSolution: 'Run an actual VoiceOver/Safari investigation and coordinate any fix with Base UI; verify virtual-cursor containment before changing guard semantics. Do not hide the observations by disabling axe rules.',
    acceptanceCriteria: ['Document actual VoiceOver announcement and navigation through both boundaries, including nested modals.', 'Resolve anonymous-command exposure with a source-supported compatibility decision or upstream fix while preserving focus trapping.', 'Retain normal/reduced WebKit axe/ARIA snapshots and keyboard controls as regression evidence.'],
    regressionRecommendations: ['Keep unfiltered axe and ARIA snapshot coverage on WebKit, plus actual VoiceOver verification for any guard change.', 'Check other overlay consumers of the same upstream focus primitive before expanding affected-component claims.'], affectedComponents: ['Dialog']
  },
  {
    id: 'DLG-F04', component: 'Dialog', title: 'Make Dialog maxWidth documentation consistent with the supported public API', category: 'API inconsistency', severity: 'low', priority: 'P3', confidence: 'confirmed',
    description: 'The Dialog guide states there are no MUI maxWidth breakpoint aliases and its API table omits maxWidth, while the same guide later documents maxWidth xs/sm/md/lg/xl/false. The public type and real-browser named-width checks confirm support. This contradictory contract can lead consumers to unnecessary CSS workarounds.',
    steps: ['Read docs/components/dialog.md: compare the paragraph after action-order guidance and the API table with the later Width caps section.', 'Compare DialogProps.maxWidth and the default/xs/sm/md/false real-browser width-cap results.'],
    expected: 'One consistent API reference lists supported maxWidth values/defaults and clearly distinguishes the default MD3 cap from named web/MUI compatibility caps.', actual: 'The same guide both denies and documents breakpoint maxWidth values; the main API table omits this property despite public type and implementation support.', environment: `Documentation and public types at commit ${head}; browser controls in rerun/raw-results.json.`,
    invariantIds: ['DLG-03'], sources: [{ url: source, note: 'Contradiction between API/action-order paragraph and Width caps section.' }, { url: `https://github.com/flaut-org/react-md3e/blob/${head}/packages/react-md3e/src/components/dialog/dialog.types.ts`, note: 'Public maxWidth?: Breakpoint | false.' }],
    evidence: [`${dir}/rerun/raw-results.json`], rootCause: 'Stale introductory exclusion/API table remained when the Width caps documentation and API were added.', suggestedSolution: 'Update the guide API table and exclusion paragraph to reflect the supported maxWidth contract; retain explicit MD3-versus-web-compatibility provenance.',
    acceptanceCriteria: ['API table includes maxWidth values and default behavior.', 'No guide paragraph contradicts the Width caps contract.', 'Examples and public type values agree.'], regressionRecommendations: ['Documentation review against the public prop type and existing named-cap browser controls; no new screenshot baseline required.'], affectedComponents: ['Dialog']
  }
];

const checklist = {
  'Functional correctness': { status: 'PASS', evidence: 'Controlled ownership/event counts, form submit, keepMounted, refs and width-cap controls in rerun/raw-results.json; disabled Escape final-probes.json. Scoped to exercised props.' },
  'Behavioral correctness': { status: 'FAIL', evidence: 'DLG-F01 persistent focus outside modal after veto; nested/accepted dismissal controls pass.' },
  'Visual correctness': { status: 'FAIL', evidence: 'DLG-F02 viewed enlarged-dialog-comparison.png; normal/dark RTL/full-screen/forced-colors images viewed. Exact MD3/Figma parity UNVERIFIED.' },
  'Motion correctness': { status: 'PASS', evidence: 'DLG-06 entry/exit actual geometry, 12 nontruncated recordings, paired samples and max gap <=27ms in corrected run; normal entry has 31/50/32 poses in Chromium/Firefox/WebKit; reduced has no finite transition requirement. Viewed intermediate native screenshots and decoded Chromium video frames. Full-screen intermediate envelope, standard scheme and velocity preservation UNVERIFIED.' },
  'Layout stability': { status: 'FAIL', evidence: 'DLG-F02 short enlarged chrome clips despite static endpoint; ordinary full-screen resize, paper/body and sampled basic motion bounds pass in covered scopes.' },
  'Accessibility': { status: 'FAIL', evidence: 'DLG-F01 modal focus contract violation; DLG-F03 WebKit anonymous guard investigation remains UNVERIFIED. Chromium/Firefox unfiltered axe clean; manual modal/name/inert checks exercised.' },
  'Keyboard interaction': { status: 'FAIL', evidence: 'Veto loses editing focus/typing; ordinary 14-step Tab/Shift+Tab and 24 close-restoration combinations pass after native settlement.' },
  'Touch interaction': { status: 'PASS', evidence: 'Chromium emulated touch 390x700 open/cancel actual taps; physical touch/iOS, virtual keyboard and OS back gesture UNVERIFIED.' },
  'Responsive behavior': { status: 'FAIL', evidence: 'DLG-F02 at 320x220 with 200% theme; compact 320x480 and full-screen landscape resize controls pass.' },
  'Integration': { status: 'FAIL', evidence: 'Enlarged-theme integration DLG-F02; ordinary constrained ancestor, nested Dialog and native form pass. Explicit custom-container/Popover/transformed-host combinations UNVERIFIED.' },
  'Theme compatibility': { status: 'FAIL', evidence: '200% theme DLG-F02; light/dark token inheritance and forced colors inspected. Other brands/custom motion standard scheme UNVERIFIED.' },
  'RTL': { status: 'PASS', evidence: 'All 3 engines x normal/reduced at 320x480 dark RTL constrained parent; inherited dir and real Cancel work. Extended localization matrix UNVERIFIED.' },
  'SSR and hydration': { status: 'PASS', evidence: 'Production /dialog server HTML anchors/no popup plus actual RSC-authored content after hydration and close restoration all 3 engines, no observed pageerrors; extra-v2/extra-results.json. Broader streaming variants UNVERIFIED.' },
  'RSC compatibility': { status: 'UNVERIFIED', evidence: 'Parent orchestration/package-check-recheck.log passes packed ESM/theme imports/client boundaries; http-tests.log 14/14. Production Dialog composition exercised. Did not independently exercise every streaming/dynamic direct-import boundary.' },
  'Browser compatibility': { status: 'FAIL', evidence: 'Actual Chromium 156.0.8078.4/Firefox157/WebKit27.2; DLG-F01/02 reproduced all, WebKit guard investigation. Actual branded Safari/physical iOS/Windows/Linux UNVERIFIED.' }
};

const imagesViewed = [
  'chromium-no-preference-basic.png','chromium-no-preference-dark-rtl-320.png','chromium-long-paper-220-before.png','chromium-large-short-paper.png','chromium-full-screen-320.png',
  'rerun/chromium-no-preference-entry-0.png','rerun/chromium-no-preference-entry-2.png','rerun/firefox-no-preference-entry-1.png','rerun/webkit-no-preference-entry-1.png','rerun/chromium-no-preference-dark-rtl-320.png','rerun/chromium-long-paper-220-before.png','extra-v2/chromium-enlarged-220-paper.png','extra-v2/firefox-enlarged-220-paper.png','extra-v2/webkit-enlarged-220-paper.png','webkit-no-preference-focus-investigation.png','rerun/chromium-full-screen-landscape.png','native-frames/frame-06.png','native-frames/frame-12.png','native-frames/chromium-entry-01.png','native-frames/chromium-entry-10.png','native-frames/chromium-entry-20.png','veto-before-outside-click.png','veto-after-outside-click.png','enlarged-dialog-comparison.png','enlarged-short-after-real-wheel.png','chromium-forced-colors.png'
].map((name) => `${dir}/${name}`);
const methodologyGaps = [
  'QA readiness must prove entry has started/settled; no-running-animation alone can pass before animation registration and produce transparent endpoint evidence. Existing waitForOverlayEntry correctly addresses this.',
  'Shared Vite serves stale transforms for modified diagnostic modules under ignored test-results; fresh module filenames and computed prop/style verification were required.',
  'Immediate activeElement assertions misclassify rAF focus-guard handoff; retain event/frame timing and verify actual background escape rather than blanket popup.contains at every transient.',
  'Large-text fixtures must assert actual computed enlargement; non-existent token names and stale transforms otherwise produce false PASS.',
  'locator.scrollIntoViewIfNeeded can programmatically scroll overflow:hidden and conceal pointer reachability failures; test actual wheel/hit geometry.',
  'The seed requirement inventory has Dialog integration references, not comprehensive Dialog-specific invariants; existing Dialog.browser tests do not cover genuine enlarged short chrome, persistent veto focus, or WebKit guard AT semantics.',
  'Native video may contain blank short auxiliary pages created by axe; selecting earliest artifact by mtime did not select the main-page recording. Video-to-page/scenario mapping should be explicit.',
  'Unfiltered WebKit axe findings may intersect deliberate upstream AT workarounds; real assistive technology verification is necessary to resolve the competing rationale without suppressing rules.'
];
const unverified = ['Full Figma or exact MD3 JS-only token parity; pinned AndroidX raw fetch unavailable.', 'Actual VoiceOver/NVDA/JAWS, physical touch/virtual keyboard and real iOS/Safari.', 'Canonical Linux visual baseline comparison/human baseline approval, Windows browsers.', 'Every custom-container/Popover/transformed portal stress combination, every standard-motion/full-screen intermediate envelope, all brand/localization combinations.', 'Full performance benchmarks, velocity-preserving retargeting, exhaustive streaming/RSC boundary matrix.'];
const summary = { component: 'Dialog', slug: 'dialog', discoverySavedAt: '2026-11-28T19:27:36.853Z', firstUiCheckAt: '2026-11-28T19:30:47.048Z', browsers: raw.browsers, checklist, findingsCount: findings.length, confirmedDefects: 2, confirmedDocumentationInconsistencies: 1, investigations: 1, overall: 'FAIL', methodologyGaps, unverified, imagesViewed };
await writeFile(`${dir}/findings.json`, JSON.stringify(findings, null, 2));
await writeFile(`${dir}/summary.json`, JSON.stringify(summary, null, 2));

const report = `# Dialog independent UI QA report

Original task: comprehensive independent whole-library QA/backlog; this agent owns Dialog root only,
with named parts exercised as integration. No implementation/tests/baselines modified, no Issues created.
Reviewer /root/qa_dialog. Audited HEAD ${head}; initial clean tree; only parent Issue Template and
ignored independent artifacts added during audit. Overall: FAIL (two demonstrated UI defects,
one confirmed documentation contradiction, one explicitly unresolved accessibility investigation).

## UI Invariant Discovery

Immutable initial inventory: initial-inventory.md, actual save 2026-11-28T19:27:36.853Z; the manually
written header 19:27:00Z was minute-level draft time, filesystem time is the exact save evidence.
First actual UI check 2026-11-28T19:30:47.048Z. All six bases/seven categories, source gaps,
anatomy/state/input map, exceptions/counterexamples, numeric tolerances and spatial envelope are there.
Public documentation verification claims were exposed but not accepted as results; no screenshots,
test outcomes or implementation results observed before saving the inventory. Later parent Button
focus observation and post-observation oracle/fixture amendments are preserved in amendments.md.

Accessible sources: Android Developers Dialog (updated 2026-11-10), WAI APG modal dialog, WCAG reflow,
WCAG name/role/value, Base UI Dialog 1.9.0 documentation. MD3 specs returned a JS-required shell;
pinned AndroidX raw request cache-missed. No Figma access/parity claim.

## Execution and invariant results

${environment}

Commands: run-audit.mjs first run (raw-results.json/run.log) retained all failures; corrected readiness
run uses the same script with output rerun/. investigate-focus.mjs performs delayed key/ARIA/axe
controls. extra-checks.mjs initially demonstrated stale-fixture/default font; extra-v2-checks.mjs
loads fresh harness-v2.tsx through large-harness.html and proves computed 48/28px text across engines.
veto-evidence.mjs captures typing/Tab consequences. final-probes.mjs checks real wheel/disabled
Escape/forced colors. All actual browser commands ran with the authorized sandbox escalation.
Scripts, raw JSON, unfiltered axe JSON, screenshots and video are retained. Corrected main run:
56 checks; 48 PASS, six veto-focus failures and two WebKit axe failures preserved, with scopes below.
Auxiliary enlarged/focus/production matrix: 45 observations in extra-v2/extra-results.json.

| Invariant | Result / evidence / limits |
| --- | --- |
| DLG-01 | FAIL: controlled visibility and callback counts correct, but settled backdrop-veto focus outside modal, F01. |
| DLG-02 | FAIL for veto editing focus; ordinary keyboard trap, nesting and 24 accepted-close restoration controls PASS. First immediate-guard failures are disproven recorder/oracle timing artifacts, retained. |
| DLG-03 | PASS tested default/named/false/fullWidth cap endpoints and compact normal-size viewport; no MD3 pixel parity claim. |
| DLG-04 | FAIL: 200% theme/320x220 paper chrome clipped with no real wheel recovery, F02. Body/full-screen controls and ordinary prose pass exercised conditions. |
| DLG-05 | FAIL enlarged short layout readability; viewed basic/dark RTL/full-screen/forced-colors normal-size states otherwise readable. |
| DLG-06 | PASS scoped basic entry/exit viewport envelope and scrim coverage across all 3 engines/preferences. All 12 corrected recordings nontruncated, adequate paired samples, worst gap 27ms; normal entry 31/50/32 observed poses. Native animation screenshots and decoded video frames actually viewed. Standard scheme/full-screen envelope not fully tested. |
| DLG-07 | PASS tested keepMounted hidden/inert-to-Tab and typed-value persistence; 24 closure controls include kept/unkept. |
| DLG-08 | PASS ordinary hidden/constrained ancestor and nested Dialog behavior across core matrix; explicit custom-host/Popover/transformed-clipping combinations UNVERIFIED. |
| DLG-09 | PASS inside-to-outside drag, accepted outside press and repeated open/close in tested Chromium scopes; persistent veto focus separately FAIL. |
| DLG-10 | PASS native Enter submit exactly once and accepted-close root scrolling recovered; nested modal scroll ownership not exhaustively remeasured. |
| DLG-11 | PASS named root/modal/inert ancestry in exercised fixtures; related unnamed WebKit guards UNVERIFIED under DLG-13. |
| DLG-12 | FAIL enlarged-theme integration; normal dark RTL/compact all engine/preference combinations, portrait-landscape full-screen resize and production Next controls pass tested scopes. |
| DLG-13 | UNVERIFIED actual VoiceOver impact: repeated WebKit axe + ARIA unnamed button nodes versus intentional upstream workaround; F03 investigation. |

Spatial data: rerun/*-entry-motion.json and *-exit-motion.json, geometry in rerun/raw-results.json.
spatial-summary.json rechecks all four scrim attachments (top/left/right/bottom) plus popup containment
against the original recorded frames; all six entry contexts have adequate paired samples and zero violations.
Permitted overshoot was not globally prohibited; basic surfaces had ample final gutters and merely
had to stay within viewport while mounted. Hidden/missing frames are handled by utility coverage;
no truncation/large gaps in corrected recording. Reduced-motion exit may be instant, so full
normal interpolation is not required there. Native decoded main-page frames viewed after an initial
incorrect blank auxiliary-page selection; that initial failure is retained under native-frames/.

## Anomaly investigation

- A01: Tab wrap immediately showed a non-popup focus guard, not a background control. 150ms and
  eventual assertions show every step returns inside across all engines/preferences. Source-supported
  asynchronous guard handoff; initial assertion was too early, corrected with preserved failure.
- A02: full-screen x=6.4 and blank endpoint screenshots came from pre-entry transform/opacity.
  Existing shared waitForOverlayEntry made settled x/y=0 and correct full viewport geometry. No
  product defect; initial results remain available and cannot count as endpoint verification.
- A03: rejected backdrop dismissal leaves BODY focused even after 200ms, consistent all engines.
  Native typing is lost and next Tab reaches confirm; F01 confirmed, no timing exception applies.
- A04: WebKit anonymous guards are deliberate Base UI VoiceOver workaround but axe/ARIA discrepancy
  remains. Actual AT unavailable => F03 investigation/UNVERIFIED, no rules disabled or exemptions invented.
- A05: larger-text fixture initially had wrong token names, then stale Vite transform. Computed style
  checks and new module filename resolved fixture issue; no ThemeProvider bug inferred. Fresh doubled
  sizes expose F02. Real wheel cannot reveal title/Cancel; Tab can recover Cancel, explicitly limiting impact.
- A06: relayed Button close-focus observation not reproduced in settled 24-combination independent
  matrix or production Next. Keep reviewer-specific condition UNVERIFIED rather than claim a general
  Dialog restoration defect. Explicit focus refs also pass.
- A07: documentation denies breakpoint maxWidth despite later section/type/runtime support: F04.

## Component checklist

| Category | Status | Evidence / limits |
| --- | --- | --- |
${Object.entries(checklist).map(([name, row]) => `| ${name} | ${row.status} | ${row.evidence} |`).join('\n')}

PASS values apply only to expressly tested scopes. Confirmed failures dominate affected rows;
unexecuted variants/platforms in those rows remain UNVERIFIED, never implicit PASS.

## Findings and handoff

${findings.map((f) => `- ${f.id}: ${f.title} — ${f.confidence}, ${f.severity}/${f.priority}; ${f.invariantIds.join(', ')}. Full reproducible description, sources, proposed acceptance/regressions and evidence in findings.json.`).join('\n')}

No fixes or independent fix re-verification in scope. Baseline candidates/signoff: UNVERIFIED/not
requested; no baseline updates or approval submitted. Parent creates/deduplicates Issues and hosts
relevant images. New local invariants, not fabricated seed-registry mappings; the parent can promote
requirements in future implementation work. Methodology gaps: ${methodologyGaps.map((g) => '\n- '+g).join('')}

## Images actually opened with vision tooling

${imagesViewed.map((path) => '- '+path).join('\n')}

All other generated images/videos were captured, not automatically visually approved. Full native
video playback/all frames were not viewed; selected decoded native frames and listed intermediate
screenshots were inspected. Screen-reader semantics never inferred from screenshots alone.

## Unverified scenarios and limitations

${unverified.map((g) => '- '+g).join('\n')}

Parent package-check-recheck.log passed 1715 packed files and ESM/theme/client boundaries; parent
http-tests.log passed 14/14 after fresh build. This supports the stated production/boundary evidence
but is not complete Dialog streaming/AT or MD3 visual conformance. Runtime performance benchmarking
was not executed and is UNVERIFIED; no performance defect invented from source style choices.
`;
await writeFile(`${dir}/report.md`, report);
console.log(JSON.stringify({ files: ['report.md', 'findings.json', 'summary.json'], findingCount: findings.length, mainChecks: raw.checks.length, mainFailures: raw.checks.filter((c) => c.status === 'FAIL').length }, null, 2));
