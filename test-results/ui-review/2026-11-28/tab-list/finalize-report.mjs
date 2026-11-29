import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const dir=path.dirname(new URL(import.meta.url).pathname);
const prefix='test-results/ui-review/2026-11-28/tab-list/';
const read=async file=>JSON.parse(await readFile(path.join(dir,file),'utf8'));
const audit=await read('raw/audit-results.json');
const timestamps=await read('raw/discovery-timestamp.json');
const amendments=await read('raw/post-observation-amendments.json');
const inventoryHash=createHash('sha256').update(await readFile(path.join(dir,'initial-inventory.md'))).digest('hex');
const now=new Date().toISOString();
amendments.amendments.push({revision:'v1.2 withdrawal',recordedAt:now,timing:'after observation; parent corrected its own orchestration assumption',reason:'Parent withdrew stricter50ms request after verifying original TabListv1 and shared utility100ms. Original100ms criterion is retained unchanged. No rerun or threshold relaxation occurred; actual97.8/51.3ms gaps remain disclosed.'});
await writeFile(path.join(dir,'raw/post-observation-amendments.json'),JSON.stringify(amendments,null,2));

const ownImages=[
  'chromium-hidden-native-comparison.png','chromium-forest-dark-secondary-focus.png','chromium-rtl-scroll-end.png','chromium-enlarged-scroll.png',
  'chromium-expressive-no-preference-native-contact.png','firefox-expressive-no-preference-native-contact.png','webkit-expressive-no-preference-native-contact.png',
  ...audit.motion.map(m=>`${m.engine}-${m.scheme}-${m.reducedMotion}-native-coverage-v2.png`),
  'hidden-cross-browser-contact.png','storybook-cross-browser-contact.png','dark-focus-cross-browser-contact.png','production-nojs-tabs.png',
  'chromium-forced-focus.png','firefox-forced-focus.png','webkit-mobile-tap.png','chromium-mobile-new-selection.png',
  'chromium-dialog-integration.png','chromium-compact-fixed.png'
];
const imagesViewed=ownImages.map(f=>prefix+'images/'+f);
imagesViewed.push('test-results/ui-review/2026-11-28/tabs/images/native-control-chromium-secondary-no-preference-contact.png');
const finding={
  id:'TABLIST-001',component:'TabList',title:'TabList ignores the native hidden attribute and remains focusable',category:'bug',severity:'medium',priority:'P2',confidence:'confirmed',
  description:'TabList accepts native div attributes, but hidden=true leaves its entire row rendered, exposed in the accessibility snapshot and interactive. Consumers using native hidden to remove a tab row retain visible choices and unexpected keyboard stops.',
  steps:[
    'Render Tabs with an explicit defaultValue and a named TabList hidden containing three ordinary Tab children; do not apply any display override.',
    'Place a bare div hidden with a native button beside it as the ordinary HTML control.',
    'Observe both elements, then press Tab from a preceding text input (Option+Tab on the host WebKit keyboard preference).',
    'Use ArrowRight and click another tab while hidden=true; inspect selected state, callbacks, hit testing and the accessibility snapshot.'
  ],
  expected:'The hidden TabList row has no rendered box, does not paint or receive hit testing/focus, and is absent from the accessibility tree, matching an equivalent ordinary hidden div. Showing it restores the row.',
  actual:'All three engines retain a 600×48px display:flex row with hidden=true. Keyboard entry focuses tab0, ArrowRight changes the selection, the third tab is hit-testable and clickable, and the named tablist remains in the accessibility snapshot. The bare hidden div has display:none and zero client rectangles. Showing TabList again works.',
  environment:'macOS arm64; built @flaut-travel/react-md3e1.0.0-alpha.3 at7d51532e4ab8785c9ccca063079a47de7272f435; Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0, WebKit27.2; local built public-package consumer on Vite6206.',
  invariantIds:['TL-07'],
  sources:[
    {url:'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute',note:'Hidden state suppresses ordinary rendering; living standard accessed2026-11-29.'},
    {url:'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/tabs.md',note:'All parts accept native attributes and refs to their div/button elements.'},
    {url:'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/tabs/tabs.types.ts',note:'TabListProps extends native div props; hidden is accepted.'}
  ],
  evidence:[prefix+'images/hidden-cross-browser-contact.png',prefix+'images/chromium-hidden-native-comparison.png',prefix+'raw/controls-v2-results.json',prefix+'raw/audit-results.json',prefix+'controls-v2.tsx'],
  rootCause:'The extracted listStyles declares display:flex without a hidden-state override. Its author display rule overrides the user-agent hidden display:none rule; the attribute itself is forwarded correctly.',
  suggestedSolution:'Honor the ordinary native hidden state in TabList presentation, preserving its existing layout when shown.',
  acceptanceCriteria:[
    'hidden=true removes the row from rendering, hit testing, sequential focus and the accessibility tree in Chromium, Firefox and WebKit.',
    'An equivalent unstyled hidden div remains a passing native control.',
    'Removing hidden restores equal/scrollable row geometry, focus policy and selection behavior without duplicate callbacks.',
    'No consumer display override is required and no unrelated baseline is approved automatically.'
  ],
  regressionRecommendations:['Add a public built-package native-hidden comparison covering actual Tab entry, pointer hit testing, accessibility snapshot and hide/show lifecycle; preserve source requirement IDTL-07 when promoting a regression.'],
  affectedComponents:['TabList']
};
await writeFile(path.join(dir,'findings.json'),JSON.stringify([finding],null,2));

const checklist=[
  {category:'Functional correctness',status:'FAIL',evidence:['TL-07','TABLIST-001','raw/controls-v2-results.json'],limits:'Normal fixed/scrollable/auto/loop outcomes pass; hidden row remains active. Custom panel-ID association is a cross-owner defect.'},
  {category:'Behavioral correctness',status:'FAIL',evidence:['TL-04','TL-05','TL-06','TL-07','raw/audit-results.json','raw/controls-v2-results.json'],limits:'Fresh keyboard/pointer entry and repeat/retarget covered; hidden and shared live inherited-direction defects remain.'},
  {category:'Visual correctness',status:'FAIL',evidence:['TL-07','TL-08','TL-09','images/hidden-cross-browser-contact.png','images/storybook-cross-browser-contact.png'],limits:'Hidden row paints; shared secondary indicator escapes row. Accessible references consulted; Figma parity and baseline review unverified.'},
  {category:'Motion correctness',status:'FAIL',evidence:['TL-09','raw/native-coverage-v2-metadata.json','raw/audit-results.json','../tabs/images/native-control-chromium-secondary-no-preference-contact.png'],limits:'Own primary8recordings satisfy original100ms/spatial gate and native intermediate/reduced review. Shared secondary unmasked overshoot corroborated in viewed Chromium native image; no own secondary3engine matrix claim.'},
  {category:'Layout stability',status:'FAIL',evidence:['TL-02','TL-03','TL-06','TL-07','TL-09','raw/controls-v2-results.json'],limits:'Visible row remains48px when native hidden should remove it. Normal primary row/panel geometry stable in sampled frames.'},
  {category:'Accessibility',status:'FAIL',evidence:['TL-01','TL-07','TL-08','raw/ids-v4-results.json','raw/controls-v2-results.json'],limits:'Ordinary omitted-ID and customTab-only controls are axe clean all3. Hidden row stays in AX/focus; customPanel ID breaks association. Screen-reader speech/physical assistive tech unverified.'},
  {category:'Keyboard interaction',status:'FAIL',evidence:['TL-04','TL-05','TL-07','raw/audit-results.json','raw/controls-v2-results.json'],limits:'Manual Enter/Space, Home/End, loop=false/default, disabled focus, fresh entry/exit pass in normal state. Hidden row and mounted inherited-direction change fail.'},
  {category:'Touch interaction',status:'UNVERIFIED',evidence:['TL-03','TL-10','raw/final-controls.json','raw/controls-v2-results.json','raw/audit-results.json'],limits:'Actual Chromium/WebKit tap changes selection at320CSSpx; Chromium native emulated touch drag scrolls row. WebKit mobile wheel unsupported; actual WebKit drag, Firefox touch and physical devices unverified.'},
  {category:'Responsive behavior',status:'UNVERIFIED',evidence:['TL-02','TL-03','TL-10','raw/controls-v2-results.json','images/chromium-enlarged-scroll.png'],limits:'All3 live600→264px resize at320CSSviewport retains equal widths and no document overflow;180px fixed and260px scroll pass. Full manual panning/readability for an enlarged label wider than its row remains unverified.'},
  {category:'Integration',status:'FAIL',evidence:['TL-06','TL-07','TL-10','TL-11','raw/ids-v4-results.json','images/chromium-dialog-integration.png'],limits:'Constrained transformed/hidden parent and nested/dialog pointer composition work in tested scope. Native hidden, shared direction and panel-ID defects remain. Dialog itself not re-audited.'},
  {category:'Theme compatibility',status:'PASS',evidence:['TL-08','TL-09','images/dark-focus-cross-browser-contact.png','raw/final-controls.json'],limits:'Bounded material light/forest dark visuals all3, expressive normal/reduced all3 and standard motion Chromium. Measured enabled text contrast6.07–15.31. WebKit forced-color substitution N/A on this engine; no full palette Cartesian parity claim.'},
  {category:'RTL',status:'FAIL',evidence:['TL-03','TL-05','TL-06','raw/controls-v2-results.json'],limits:'Initial inheritedRTL52px inset/arrows/local reveal pass all3. Mounted inherited ltr→rtl leaves cachedLTR arrows; explicitlive root dir and freshRTL controls pass.'},
  {category:'SSR and hydration',status:'PASS',evidence:['TL-11','raw/production-nojs.html','raw/audit-results.json','images/production-nojs-tabs.png'],limits:'Production Next/tabs Chromium: selected named SSR row/streamed content, hydrated selection, no captured browser console errors. Other-engine production SSR/hydration and hidden SSR scenario unverified.'},
  {category:'RSC compatibility',status:'PASS',evidence:['TL-11','raw/production-rsc.txt','raw/boundary-metadata.json'],limits:'Actual production Next server-authored composition and streamed server child; RSC200 text/x-component contains TabList reference; emitted TabList use-client directive preserved. This establishes client-part composition, not RSC purity or universal framework support.'},
  {category:'Browser compatibility',status:'FAIL',evidence:['TL-01','TL-02','TL-04','TL-05','TL-07','TL-09','raw/audit-results.json','raw/controls-v2-results.json'],limits:'Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2 on macOS arm64; shared native-hidden defect all3. Real Safari/iOS/Android and physical input not claimed.'}
];
const localOnly=['md3-specs.txt','md3-guidelines.txt','md3-accessibility.txt','androidx-Primary.kt','androidx-Secondary.kt'].map(f=>prefix+'source-local/'+f);
const summary={component:'TabList',slug:'tab-list',overallResult:'FAIL',discoverySavedAt:timestamps.savedAt,firstUiCheckAt:timestamps.firstUiCheckAt,inventorySha256:inventoryHash,reportCompletedAt:now,browsers:audit.browsers,os:'macOS arm64',runtime:'Node26.13.1 via asdf; Playwright1.64.1',checklist,findingsCount:1,methodologyGaps:[
  'Existing tabs browser tests use programmatic focus for entry and omit native hidden, live inherited direction, custom panel IDs and indicator actual-rectangle spatial motion.',
  'Diagnostic v2 id={undefined} was not a true omitted-key control; v3 harness plus corrected v4 runner preserves/discriminates it. Original axe convenience-context error retained.',
  'Late native contact sheets contained mostly endpoints; earlier coverage-v2 frames were extracted and actually viewed. Original clips/sheets retained.',
  'Parent temporarily proposed50ms after observation, then withdrew it upon reviewing the100ms initial contract. No threshold changed.',
  'Mobile WebKit wheel capability and forced-color substitution require native controls; neither unsupported capability is a product failure.'
],unverified:[
  'Physical touch, assistive technology speech, actual Safari/iOS/Android and Linux visual-baseline comparisons.',
  'Full Figma parity, human baseline approval and untested palette combinations.',
  'Actual WebKit touch drag and Firefox touch; mobile WebKit mouse.wheel is unsupported.',
  'Full enlarged-label manual panning/readability when the label exceeds its viewport.',
  'Own secondary motion matrix: one parent-owned native Chromium image viewed; root owner retains remaining secondary evidence.',
  'Non-Chromium production Next SSR/hydration, universal RSC frameworks and native hidden SSR lifecycle.'
],imagesViewed,actualImagesViewed:imagesViewed,publicSafeSourceMetadata:[prefix+'source-access-control.json'],localOnlyDoNotPublish:localOnly,relatedFindings:[
  {owner:'Tabs/shared inherited-direction hook',title:'Mounted inherited HTML direction changes leave cached LTR navigation',disposition:'confirmed by own3engine static/live/explicit controls; consolidate with Tabs/root-owned shared finding',evidence:[prefix+'raw/controls-v2-results.json']},
  {owner:'TabPanel composition; dedicated QA pending after discovery',title:'Custom panel IDs break tab aria-controls association',disposition:'confirmed own3engine controls; matches Tab-owner composition control; parent routes after TabPanel initial inventory; no duplicate local finding',evidence:[prefix+'raw/ids-v4-results.json']},
  {owner:'Tabs family indicator clipping',title:'Secondary underline paints outside its owning row during expressive motion',disposition:'confirmed parent-owned finding; own predeclaredTL-09 and actually viewed Chromium native image corroborate; no duplicate local finding',evidence:['test-results/ui-review/2026-11-28/tabs/images/native-control-chromium-secondary-no-preference-contact.png']}
],cleanup:{ownBrowsersClosed:true,ownExecSessionsClosed:true,sharedServicesUntouched:true},fixesOrBaselineChanges:false};
await writeFile(path.join(dir,'summary.json'),JSON.stringify(summary,null,2));

const report=`# UI QA report — TabList

**Result: FAIL. One local actionable finding: TABLIST-001 (medium/P2), native hidden is ignored.** Shared direction, secondary underline clipping and neighboring panel-ID findings are routed to the parent for consolidation and are not duplicate entries in findings.json.

Original task: comprehensive independent catalog audit/backlog, assigned public TabList only. No component/test/baseline/documentation edits, Issues, uploads or approvals. Reviewer: /root/qa_tab_list. Worktree: /Users/abriginets/react-md3e, HEAD7d51532e4ab8785c9ccca063079a47de7272f435, tracked files clean at discovery. Public purpose: a named horizontal row with fixed/scrollable presentation and list focus policy under Tabs; neighboring public parts have separate owners.

## UI Invariant Discovery — completed before testing

Immutable [initial-inventory.md](initial-inventory.md), v1, saved **${timestamps.savedAt}**; first library UI check **${timestamps.firstUiCheckAt}** (raw/discovery-timestamp.json). SHA256: ${inventoryHash}.
The initial inventory contains all six discovery bases, seven categories, anatomy/state/input map, counterexamples,11 falsifiable invariants, predeclared0.5px geometry/100ms cadence tolerances and finite scenarios. No original invariant was rewritten. Exposure: original requirements, public contract/design docs and environment controls; a broad filename search disclosed sibling artifact filenames only. No prior library UI/results/images/source conclusions were examined before save. Parent direction/secondary leads arrived after discovery and are recorded below.

Actually consulted sources: AGENTS.md; README.md; docs/architecture.md; docs/components/tabs.md; docs/motion.md; workflow/report template/custom agent; public TabListProps and exports; shared motion.ts/spatial.ts. MD3 exact specs/guidelines/accessibility pages rendered in real Chromium, HTTPS200,2026-11-29T20:34:15–22Z; living sources have no immutable revision. AndroidX tokens pinned009564af4f3f92df06e213711cb5327ceabc4e47/v0_162 downloaded successfully. APG, Base UI1.9.0, HTML hidden and WCAG2.2 contrast/reflow were consulted. All exact public URLs/access metadata are in source-access-control.json and the immutable inventory. Figma nodes were not accessed; no Figma parity claim.

| Amendment | Timing/source and reason | Consequence; retained evidence |
| --- | --- | --- |
| v1.1 | raw/direction-amendment.json ${ (await read('raw/direction-amendment.json')).recordedAt }; after discovery, before component UI; parent shared another component's direction-cache lead | One constant-label static/live/explicit direction control added. Expected logical arrow direction follows rendered inherited HTML direction. No assumed TabList failure. |
| v1.2; withdrawn | Parent mistakenly requested50ms after observations, then withdrew it after reading immutable v1/shared100ms default | Original100ms criterion stays unchanged. Actual97.8/51.3ms gaps disclosed. No rerun or relaxed threshold. History in raw/post-observation-amendments.json. |
| v1.3 | After axe anomaly: v2 id={undefined} does not truly omit the key; v3 omits key entirely | v1/v2 failures retained. First v3 runner failed because axe needs explicit browser.newContext; corrected v4 repeats only ID cases, not criteria. No default-ID defect inferred from invalid control. |
| v1.4 | After viewing late/end-biased native sheets | Retain late sheets; extract earlier0.55–1.65s frames from same untouched videos in coverage-v2. Actual normal intermediate poses and reduced instant poses are visible. |

Forms/reset/fieldset participation and polymorphic render controls are NOT APPLICABLE: TabList's public API is a native div and exposes no value/default reset or render/as API. Vertical tabs/panel swipe/pagination are documented unsupported adaptations; actual native horizontal row scrolling remains applicable.

## Execution and invariant results

Environment: macOS arm64; Node26.13.1/npm11.20.0 via asdf; Playwright1.64.1; Chromium${audit.browsers.chromium}, Firefox${audit.browsers.firefox}, WebKit${audit.browsers.webkit}. Firefox used isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-tab-list; no real browser profile changed. Built Storybook6106 primary story ran all3; scroll boundaries used own6206 built-public-package consumer. Fresh module markers v1/v2/v3 were checked. Viewports1000×800,900×500 motion,320CSSpx mobile/responsive. Material light, forest dark, primary/secondary static, expressive normal/reduced all3, standard motion Chromium. Real keyboard/mouse/touch inputs; no clock fixture or global suite/build.

Commands: source-probe.mjs; run-audit.mjs; run-controls-v2.mjs; run-ids-v3.mjs (retained invalid axe context failure), run-ids-v4.mjs; native-contact-sheets.mjs and native-coverage-v2.mjs; final-controls.mjs. All invoked with asdf exec node; browser/local HTTP authorized via require_escalated. Outputs/logs remain under raw/. Main run produced161 recorded checks, including module checks; no catalog coverage percentage is inferred. All own browsers/exec sessions closed. Shared services untouched.

| Invariant | Result | Expected vs observed / evidence and limits |
| --- | --- | --- |
| TL-01 | FAIL in affected composition | Named horizontal row and one normal roving stop pass all3. True omitted-ID and customTab-only controls axe clean; customPanel ID leaves aria-controls pointing to absent generated ID all3. Neighbor-owner defect, raw/ids-v4-results.json. |
| TL-02 | PASS, bounded | All3 fixed widths equal within0.5px; text48px/stacked64px;180px parent keeps3×60px targets. Live600→264px resize at320px viewport retains equal widths/no document overflow. Documented fixed ellipsis viewed. |
| TL-03 | UNVERIFIED for widest enlarged labels | All3 intrinsic widths>=90px,52px logical inset,260px parent, LTR/RTL end reveal pass. Chromium28px font applied and End reached last focus. Full manual panning/readability when a label itself exceeds row width remains unverified; do not infer from focus. |
| TL-04 | PASS, normal state | Fresh keyboard-first and pointer-first entry/Tab/Shift+Tab exit, arrows without manual selection, Enter/Space once and disabled-focus-without-activation pass all3. Native preference controls/Option+Tab used on WebKit. Hidden is separate failingTL-07. |
| TL-05 +v1.1 | FAIL, shared | Automatic focus activation, Home/End, default wrap, loop=false and initialRTL pass. Live inherited ltr→rtl +ArrowLeft focuses/selects index2 (cachedLTR wrap), while freshRTL and explicitlive root dir select index1. Own all3 controls; root hook owns cause. |
| TL-06 | PASS, bounded | 260px LTR/RTL row reveals last target within0.5px all3, no page/outer ancestor scroll; constrained transformed/hidden parent remains usable. raw/audit-results.json. |
| TL-07 | FAIL | hidden=true row remains flex600×48px, painted/AX-exposed/focusable/hit-testable/clickable; bare div hidden is none/0rect all3. Hide/show restores ordinary operation but does not fix hidden phase. TABLIST-001. Ref/consumer div attributes forwarded. |
| TL-08 | PASS, bounded | Actually viewed material light, forest dark and focus/disabled states all3. Chromium measured ordinary enabled text contrast6.07–6.08 light and8.39–15.31 dark. Forced colors Chrome/Firefox visibly retain focus/selection. WebKit substitution N/A: CSS.supports=false, native auto/none controls unchanged. Figma/baselines not claimed. |
| TL-09 | FAIL, shared secondary paint; own primary bounded PASS | Primary own8recordings: row stationary, indicator contained/bottom attached/positive width and no panel overlap, no truncation,85–171paired samples/rule,10–97.8ms maxgaps under predeclared100ms; normal29–98distinct intermediate poses, reduced0. Early native frames viewed all cases. Secondary parent-owned Chromium native1.05s visibly paints past row divider, contrary to predeclared containment; expressive endpoint overshoot inside row remains allowed. No own secondary3engine matrix claim. |
| TL-10 | PASS for exercised composition; broader claims UNVERIFIED | Chromium nested selection independence, actual dialog-row click and constrained-parent integration work; dialog image viewed. Parent Dialog itself, form ownership and a full nested keyboard matrix are not re-audited. No claim for unexecuted combinations. |
| TL-11 | PASS, production Chromium scope | Next/tabs200text/html,15SSR lists, named selected Travel row and streamed server child with JS disabled; hydrated Hotels click works; no captured browser warning/error. RSC200text/x-component23024bytes includes TabList reference; emitted TabList use-client preserved. This proves server-authored client-part composition, not RSC purity/universal frameworks. |

Motion adequacy: native clips are25fps, not subframe proof. Late contact sheets were inadequate for normal interpolation on their own; coverage-v2 clearly shows intermediate underline positions in Chrome/Firefox/WebKit and standard Chromium, plus return/retarget phases. No rAF gap exceeds original100ms, but the97.8ms standard gap limits fine temporal certainty. All sampled spatial violations in own primary recordings:0. Rectangle checks do not establish rounded-mask/shadow correctness; viewed frames and hit tests supplement them. The parent-owned secondary Chromium image independently corroborates the declared envelope violation, rather than deriving an oracle from a spring/baseline.

## Anomalies and investigation beyond assertions

| ID / invariants | Observation, competing explanation and discriminating control | Disposition / effect |
| --- | --- | --- |
| A1 /TL-07 | Native hidden attribute is present, row still visible. Consumer CSS/intentional widget visibility vs author display override. Equivalent bare hidden div, actual focus/arrow/click/hit/AX,3engines and show lifecycle discriminate. No consumer display override. | Confirmed local defect TABLIST-001 medium/P2;FAIL. Extracted list display:flex has no hidden override. |
| A2 /TL-01 | Axe invalid aria-controls after consumer IDs. CustomTab vs customPanel vs both vs truly omitted keys; v2 undefined-key artifact and v3 axe context error retained. v4 none/customTab pass; customPanel/both fail all3. | Confirmed neighboring panel-ID integration defect; route to parent/TabPanel after its initial discovery, not a second local finding. Dedicated TabPanel QA not claimed completed. |
| A3 /TL-05/06/10 | Parent lead after discovery; own constant-label live inherited dir differs from static/explicit control after500ms settle all3. Source hook reads inherited dir once in a mount-only effect. | Confirmed shared root cache defect; route/consolidate with Tabs/shared hook. No duplicate local finding. |
| A4 /TL-09 | Parent supplied secondary trajectory result after discovery; own viewed native Chromium1.05s clearly extends past row end, while own primary remains inside. Endpoint expressive overshoot is permitted, unmasked outside-row paint violates predeclared row relationship. | Confirmed shared visual defect owned by Tabs family;FAIL for affected integration, no duplicate local finding/secondary matrixPASS. |
| A5 /TL-08 | WebKit forced-colors media matches but no substitution; CSS.supports=false and native auto/none remain red/yellow. Chrome/Firefox controls substitute. | Platform capability limit; N/A for WebKit actual forced-color substitution, not product defect. Initial capability-check failure retained. |
| A6 /TL-03/10 | Mobile WebKit mouse.wheel unsupported. Main attempt errored; no synthetic scroll substituted. Bounded real tap subsequently selects new tab at actual320px; Chromium actual touch drag scrolls. | Recorder/input capability artifact; touch dragWebKit remainsUNVERIFIED. Main initial Chromium tap already-selected tab alone did not prove change; final actual tap changes0→2 once. |
| A7 /TL-09 | Initial native-sheet time selection was late/settled. Early extraction from untouched clips shows actual intermediate poses; real-clock native/rAF align. | Recorder presentation gap corrected; preserve originals and native timing limits. No component defect inferred. |
| A8 /TL-11 | Combined curl initially404; fresh exact Next route repeatedly200, actual server/RSC payloads work, no server restart. | Transient/diagnostic attempt, product attribution unconfirmed and not counted; production checks rerun successfully. |
| A9 /TL-09 | Parent's post-observation50ms request contradicted own immutable100ms declaration; parent withdrew after inspecting sources. | Orchestration correction retained. Original contract unchanged; actual gaps remain visible. |

Viewed hidden/dialog screenshots were captured during native selection transitions: a moving underline may lag newly active panel text, as allowed by the declared indicator motion contract; resting/normal trajectories and state logs distinguish this from an extra state defect. No unexplained console messages were captured. No additional confirmed TabList-owned issue was established from incidental geometry or appearance.

## Component checklist

| Category | Status | Evidence / limits |
| --- | --- | --- |
${checklist.map(c=>`| ${c.category} | ${c.status} | ${c.limits} |`).join('\n')}

## Findings and handoff

**TABLIST-001: TabList ignores the native hidden attribute and remains focusable — medium/P2, confirmed,TL-07.** Reproduce with ordinary public hidden=true and a preceding input; row remains visible and operable while bare hidden div vanishes. Root cause: author display:flex overrides native hidden without a corresponding state rule. Full steps, expected/actual, accessible references, acceptance criteria and regression recommendations are in findings.json. Useful public-safe figure: images/hidden-cross-browser-contact.png; raw/controls-v2-results.json includes rectangles, callbacks, hit result and AX snapshots for all3.

Existing tests audited after discovery: tabs/tests/tabs.browser.spec.ts and tabs-focus.browser.spec.ts. They cover normal selection, default geometry and focus pulse but use programmatic focus for composite entry, do not compare ordinary native hidden or live inherited direction, and lack consumer-panel-ID controls and actual indicator trajectory constraints. No tests/thresholds were edited. Proposed regressions accompany the routed findings; no fixes or independent fix re-verification occurred in this audit.

Remaining limits: physical touch/assistive technologies, actual Safari/iOS/Android/Linux pixels; full Figma parity/human baselines; full enlarged-label manual pan; own secondary motion matrix and non-Chromium production Next. Built Storybook primary is the actual story executed all3; overflow boundaries are own public-package consumers rather than a claim that every Storybook variant ran. No universal performance/tree-shaking claim comes from diagnostic Vite. All own commands/browsers closed; shared services untouched. Baseline candidates/human signoff:UNVERIFIED, none generated/approved.

Images actually opened with vision tooling (${imagesViewed.length}, including one parent-owned corroborating reference):

${imagesViewed.map(p=>`- ${p}`).join('\n')}

Accessible official references:

- https://m3.material.io/components/tabs/specs
- https://m3.material.io/components/tabs/guidelines
- https://m3.material.io/components/tabs/accessibility
- https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/PrimaryNavigationTabTokens.kt
- https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SecondaryNavigationTabTokens.kt
- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- https://base-ui.com/react/components/tabs
- https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html

Full external source payloads under source-local/ are localOnlyDoNotPublish in summary.json; source-access-control.json contains sanitized public-safe metadata only. Report completed ${now}.
`;
await writeFile(path.join(dir,'report.md'),report);
console.log(JSON.stringify({component:summary.component,result:summary.overallResult,findingsCount:summary.findingsCount,checklist:summary.checklist.length,imagesViewed:imagesViewed.length,inventoryHash},null,2));
