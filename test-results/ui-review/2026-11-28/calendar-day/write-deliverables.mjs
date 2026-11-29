import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('test-results/ui-review/2026-11-28/calendar-day');const rel='test-results/ui-review/2026-11-28/calendar-day/';
const raw=JSON.parse(await fs.readFile(path.join(root,'raw-results-v1.json')));
const sha='7d51532e4ab8785c9ccca063079a47de7272f435';
const code=`https://github.com/flaut-org/react-md3e/blob/${sha}/packages/react-md3e/src/components/calendar/`;
const doc=`https://github.com/flaut-org/react-md3e/blob/${sha}/docs/components/calendar.md`;
const findings=[
 {
  id:'CD-F01',component:'CalendarDay',title:'Calendar day selection briefly makes the date numeral unreadable during the fill transition',category:'accessibility',severity:'medium',priority:'P2',confidence:'confirmed',
  description:'With normal motion, the selected text changes immediately to onPrimary while ::before animates from transparent to primary over150ms. In the reverse direction the text changes immediately to onSurface while the old primary fill fades. This briefly washes out the enabled date, reproduced through the public CalendarDay and a real Calendar in Chromium, Firefox and WebKit. Native frames show an effectively blank or faint numeral; reduced motion updates both together. This is one shared day-style issue, not separate Calendar/RangeCalendar bugs.',
  steps:['Load the built public-package harness at /test-results/ui-review/2026-11-28/calendar-day/harness.html with normal motion and light theme.','Click Toggle controlled flag or select February25 in Decorated Calendar slot.','Inspect the first native frames, then select another day to inspect deselection.','Repeat under prefers-reduced-motion:reduce as a control.'],
  expected:'The enabled date numeral remains legible while selection changes; any foreground/container interpolation must preserve the readable date. Color/state-layer animation is allowed; there is no generic ban on fades or a new transient-duration threshold.',
  actual:'Real Calendar25 had computed text/background contrast1.0006:1 at2596.2ms, below4.5 through2639.8ms and >=4.5 by the next sample2656.5ms. Native Chromium video frame64/2.560s loses the numeral, frame65/2.600s is faint; the native WebKit14 at0.800s is almost invisible. Reduced control selected contrast is6.0786:1 from its first selected sample. Rectangles do not move.',
  environment:'macOS arm64; Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0 with isolated app-data, WebKit27.2; normal/reduced motion; fixed2024-02 dates; light theme. Real clocks, no slowed/paused/finished animation.',
  invariantIds:['CD-V1','CD-M1','CD-IN1'],sources:[{url:'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',note:'Accessed2026-11-28; readable normal16px date text has the4.5:1 contrast criterion. Derived user-facing coupling expectation recorded before judgment; no universal allowed fade interval invented.'},{url:doc,note:'Material appearance, day targets/date numerals and selected primary/onPrimary state; no exception allowing dates to disappear while selected.'},{url:code+'calendar.styles.ts',note:'Shared dayStyles: foreground color changes instantly; only ::before background/border and ::after opacity transition.'}],
  evidence:['selection-normal-calendar-native-strip.png','selection-reduced-calendar-native-strip.png','selection-normal-webkit-native-strip.png','chromium-normal-investigation-paint.json','chromium-reduced-investigation-paint.json','chromium-normal-investigation.json','native-decoding-v4.json','video/page@d70e804c818458b0bf341df66dd5c375.webm','video/page@55a1c28d94f757d1b4887d881bd8077f.webm'].map(x=>rel+x),
  rootCause:'calendar.styles.ts dayStyles sets selected/unselected foreground directly while ::before background-color alone interpolates over the effects150ms transition.',
  suggestedSolution:'Keep selection text and its backing fill coherent, for example apply that selection paint pair atomically while retaining independent hover/press effects, or use a layered transition that demonstrably preserves date legibility. Do not merely add a foreground transition without checking intermediate contrast.',
  acceptanceCriteria:['Enabled date numerals remain readable during normal select/deselect in CalendarDay, Calendar and RangeCalendar.','Native intermediate frames and real-clock paired geometry/paint samples show coherent text/container presentation; retain normal and reduced controls.','Keep nominal day targets, focus behavior, selected/current semantics and hover/press behavior intact.'],
  regressionRecommendations:['Add a CalendarDay/Calendar real-clock native selection paint regression with both directions and a reduced-motion control.','Include transient foreground plus composited background evidence; endpoint CSS checks/axe alone miss this defect.','Consolidate RangeCalendar endpoint integration evidence under the same shared-style issue.'],affectedComponents:['CalendarDay','Calendar','RangeCalendar']
 },
 {
  id:'CD-F02',component:'CalendarDay',title:'CalendarDay accepts native submit/reset types but silently renders every type as button',category:'API inconsistency',severity:'low',priority:'P3',confidence:'confirmed',
  description:'CalendarDayProps inherits native button type without narrowing it, yet the implementation spreads native props before an unconditional type="button". Explicit submit/reset props are accepted but ignored. The ordinary safe non-submitting default works; the inconsistency is the accepted public type surface.',
  steps:['Render CalendarDay with required state/day props and type="submit" or type="reset" in a form with submit/reset listeners.','Render native submit/reset buttons in that same form as controls.','Activate each button and inspect actual DOM type plus event log.'],
  expected:'The public type and runtime agree. If date semantics intentionally force non-submitting buttons, CalendarDayProps should expose only type="button" (or omit type) and document that restriction. Otherwise an explicitly accepted native type should be honored.',
  actual:'All3engines render default, submit and reset CalendarDay buttons as type="button". Activating submit/reset CalendarDay invokes its click handler but no form submit/reset. Native controls in the same fixture correctly emit submit/reset.',
  environment:'macOS arm64; Chromium156.0.8078.4, Firefox157.0, WebKit27.2; built public package; native form control comparison.',
  invariantIds:['CD-I1'],sources:[{url:code+'calendar.types.ts',note:'CalendarDayProps=Omit<ComponentPropsWithRef<\'button\'>,\'value\'|\'disabled\'>&CalendarDayState; native type is accepted.'},{url:code+'calendar-day/calendar-day.component.tsx',note:'Unconditional type="button" appears after {...props}.'}],
  evidence:['raw-results-v1.json','run-v1.log','harness-v1.tsx','chromium-light-states.png'].map(x=>rel+x),
  rootCause:'Runtime intentionally hardcodes button type, while the public props retain the wider native type union.',
  suggestedSolution:'Prefer preserving safe non-submitting date semantics and narrow/omit the public type prop; explicitly document the restriction. If explicit submit/reset is intended, implement it consciously rather than implying it through inherited types.',
  acceptanceCriteria:['The TypeScript contract rejects unsupported submit/reset values if runtime keeps date buttons non-submitting.','Default CalendarDay activation in a form still does not submit.','Any explicitly supported native type matches actual DOM/form behavior.'],
  regressionRecommendations:['Add a public type case for the intended type restriction.','Retain a native form test proving default date selection does not submit and any accepted explicit type behaves as documented.'],affectedComponents:['CalendarDay']
 }
];
await fs.writeFile(path.join(root,'findings.json'),JSON.stringify(findings,null,2));

const viewed=[
'chromium-light-states.png','chromium-normal-pose-0.png','chromium-reduced-pose-0.png','chromium-range-preview.png','chromium-dark-rtl.png','chromium-narrow-rtl.png','chromium-focus.png','chromium-forced-colors.png','chromium-nested-overlay.png','firefox-light-states.png','webkit-light-states.png','chromium-geometry-original.png','chromium-geometry-borderbox-control.png','chromium-280px-focused.png','production-decorated-day.png','chromium-normal-investigation-controlled-native-sheet.png','chromium-reduced-investigation-controlled-native-sheet.png','firefox-dark-rtl.png','webkit-dark-rtl.png','firefox-normal-pose-0.png','webkit-normal-pose-0.png','firefox-forced-colors.png','webkit-forced-colors.png','chromium-storybook.png','chromium-normal-investigation-calendar-native-v4-sheet.png','firefox-normal-investigation-controlled-native-v4-sheet.png','webkit-normal-investigation-controlled-native-sheet.png','chromium-single-day-rtl.png','webkit-forced-colors-settled.png','firefox-forced-colors-settled.png','chromium-normal-press.png','chromium-reduced-press.png','chromium-reduced-investigation-calendar-native-v4-sheet.png','selection-normal-calendar-native-strip.png','selection-reduced-calendar-native-strip.png','selection-normal-webkit-native-strip.png','chromium-forced-colors-settled.png'
].map(x=>rel+x);
const checklist=[
 ['Functional correctness','FAIL','CD-I1/CD-F02: controlled flags, native activation and validation pass; accepted native type ignored. raw-results-v1.json'],
 ['Behavioral correctness','PASS','CD-S1/CD-IN1: controlled click does not mutate flags; veto/disabled/readOnly correct; slot arrow+selection routing and nested activation pass. Full root behavior delegated.'],
 ['Visual correctness','FAIL','CD-V1/CD-F01: native normal selection frames lose/fade date numeral; settled day states/themes inspected. Official/Figma parity unavailable.'],
 ['Motion correctness','FAIL','CD-M1 geometry passes, paint coupling fails CD-F01. All6v1 records complete/paired; Firefox long-v2 diagnostic truncates and cannot earn long-run motion PASS.'],
 ['Layout stability','PASS','CD-G1/CD-L1/CD-M1: actual target/cell rectangles stationary within0.5px, no sampled spatial violations; normal/reduced hover/press and selected updates. Standalone pseudo reset scope limit retained.'],
 ['Accessibility','FAIL','CD-V1/CD-F01; axe0violations in all3engines; full-date slot labels, current/selected semantics, visible focus, disabled suppression pass. Real AT unverified.'],
 ['Keyboard interaction','PASS','CD-I1/CD-IN1: native Tab, Enter, Space, one roving grid stop, day-arrow skip of disabled16 and selection17. Complete root keyboard matrix outside Day scope.'],
 ['Touch interaction','PASS','CD-I1: real Playwright emulated tap emits exactly1click in all3engines; no physical-device claim.'],
 ['Responsive behavior','PASS','CD-L1: 320x640 viewport,280px Calendar parent, corrected onscreen hit36.58x48 and resize while focused;200%day text fits. Harness nominal state grid itself overflows320 and is not a Calendar defect.'],
 ['Integration','FAIL','CD-IN1..4: built slots/Range/Popover-in-Dialog/production hydration pass narrow smoke; form accepted type inconsistency CD-F02.'],
 ['Theme compatibility','FAIL','CD-V1: light/dark/forced-color settled states viewed; normal light selection defect CD-F01. Custom generated brand/motion schemes unverified.'],
 ['RTL','PASS','CD-IN2: inheritedRTL/Arabicfull-date name, mirrored range row, one-day range cap and actualRTL20selection in all3engines. Full root mirrored navigation delegated.'],
 ['SSR and hydration','PASS','CD-IN4: production Next/calendars200; serverselectedtoday29markup equals hydrated markup; decorated20selects; no hydration/pageerror. Chromium scope.'],
 ['RSC compatibility','UNVERIFIED','CalendarDay is an appropriate client interaction part; emitted use-client retained and productionRSCroute consumes it. Dedicated react-server/streaming package validation not rerun in this scoped audit.'],
 ['Browser compatibility','FAIL','CD-B1: actualChromium156.0.8078.4/Firefox157.0/WebKit27.2, nativeTemporal/Intl supported, same2findings reproduce. No other platforms/AT claim.']
].map(([category,status,evidence])=>({category,status,evidence}));
const unverified=[
'Official Material JavaScript-only page and pinned AndroidX GitHub/raw cache misses prevented independent numeric/token comparison; Figma was not inspected and parity is not claimed.',
'No physical touch device, screen reader/real assistive technology, Windows forced-color environment or browsers beyond the3listed macOS engines.',
'Dedicated react-server import/streaming check, custom brand/motion schemes, container pixel baselines and human baseline review were not executed.',
'Firefox extended-v2 spatial records hit the360frame recorder limit; affected long-run spatial coverage is UNVERIFIED. Complete v1normal/reduced and hover records cover the original local contract.',
'Standalone CalendarDay pseudo-element dimensions depend on the owner reset;40px standalone geometry is not established as a documented promise. Contradictory range flags remain undefined.'
];
const methodologyGaps=[
'Default360frame recordMotion capacity can truncate a short Firefox real-clock sequence on high-cadence displays. Detect capacity before expanding scenarios; split transitions or increase diagnostic capacity before run without relaxing cadence/geometry criteria.',
'Axe/endpoint CSS checks cannot establish transient text/container legibility. Preserve native intermediate paint evidence and coupled color diagnostics.',
'elementFromPoint on an offscreen element yields invalid hit evidence. Ensure onscreen preconditions; original failure retained and corrected in v2.',
'Native-video crop coordinates require anatomy validation. v3calendar crop targeted the wrongcolumn; v4preserves original and corrects to actual25cell. Native25fps frames limit subframe claims.',
'Public composition-part inherited native props can promise unsupported values despite parent behavior tests passing. Audit public types against actual native semantics.'
];
const summary={component:'CalendarDay',slug:'calendar-day',overallResult:'FAIL',discoverySavedAt:raw.discoverySavedAt,firstUiCheckAt:raw.firstUiCheckAt,completedAt:new Date().toISOString(),browsers:Object.fromEntries(['chromium','firefox','webkit'].map(k=>[k,{version:raw[k].version,platform:'macOS arm64',nativeTemporal:raw[k].runtime,firefoxWorkaround:k==='firefox'?'CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-calendar-day':undefined}])),checklist,findingsCount:findings.length,findingsByConfidence:{confirmed:2,proposal:0,investigation:0},methodologyGaps,unverified,imagesViewed:viewed,findings:findings.map(({id,title,severity,category})=>({id,title,severity,category}))};
await fs.writeFile(path.join(root,'summary.json'),JSON.stringify(summary,null,2));

const report=`# UI QA report — CalendarDay

Task / original requirements: independent catalog audit and actionable backlog; see ../orchestration/original-user-request.md. Audit only, no fixes/Issues/baseline changes.
Component purpose and public contract: public native date-button composition part; Calendar/RangeCalendar own date selection, validation, locale, roving focus and range row geometry. This audit independently checks the Day part and uses roots only as integration.
Commit/worktree: main, ${sha}; no product changes; unrelated .github/ISSUE_TEMPLATE/ existed on entry.
Reviewer: independent /root/qa_calendar_day.

## UI Invariant Discovery — completed before testing

Initial inventory: [initial-inventory.md](initial-inventory.md), v1 saved ${raw.discoverySavedAt}. First UI check ${raw.firstUiCheckAt}. The immutable inventory contains the six discovery bases, anatomy/state/input map, eleven invariants, all seven categories, legitimate counterexamples, predeclared0.5px geometry/100ms cadence tolerances, motion envelopes and finite planned scenarios.

Exposure: required public calendar design document's verification claims were encountered; no tests/results/images read before initial save. After save the parent routed a possible selection-paint observation. Its screenshot was not opened; this audit generated independent evidence before disposition. Parent root focus-loss finding was explicitly excluded from this scope.

Sources actually accessed: AGENTS.md; README.md; docs/architecture.md; docs/testing/ui-quality.md; report template; .codex/agents/ui-qa.toml; docs/components/calendar.md; public CalendarDay types/exports; shared motion.ts/spatial.ts. Official readable [Android guide](https://developer.android.com/develop/ui/compose/components/datepickers), [APG grid example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/), [WCAG target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) and [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), accessed2026-11-28. [Material specs](https://m3.material.io/components/date-pickers/specs) returned a JavaScript requirement; pinned AndroidX GitHub/raw token URLs returned cache miss. No Figma inspection or parity claim.

| Invariant category | Initial contract IDs |
| --- | --- |
| geometry | CD-G1 nominal48px target/40px circle, centering, actual hit bounds |
| layout | CD-L1 stable/readable adjacent dates, constraints and enlarged text |
| motion | CD-M1 local target remains anchored; paint interpolation allowed; parent page-slide excluded |
| visual | CD-V1 perceivable date/selection/today/focus and theme states |
| state | CD-S1 supplied flags own rendering; activation does not mutate controlled flags |
| interaction | CD-I1 native props/ref/events/children/disabled/keyboard/form contract |
| integration | CD-IN1..4 slots/ranges/overlays/SSR; CD-B1 real engines/runtime prerequisite |

Amendments: [amendments.md](amendments.md) retains A1range painting owner, A2coupled legibility investigation, A3standalone reset observation and A4offscreen hit-test artifact. Additional amendments after observation:

| Revision/time | IDs | Trigger/source/rationale | Preserved failure and disposition |
| --- | --- | --- | --- |
| A5 /20:49Z | CD-M1 | Extended Firefoxv2reached360frames before sequence end; original native25fps video and unlimited paint log continue | Long Firefox spatial analysis remains UNVERIFIED; complete v1normal/reduced and bounded hover recordings independently cover local target contract. No threshold changed. |
| A6 /20:50Z | CD-V1 | Early forced-color images were taken during the existing150ms color transition | Settled400ms controls rerun all3engines; mediaquery active and system Highlight/HighlightText resolved. Palette-specific system colors are user-agent controls, not token parity. Original images retained; no new resting contrast defect inferred. |
| A7 /20:50Z | CD-IN2 | Native decoder v3calendar crop used wrong column | Retain v3artifacts; v4corrects x24for actual25cell and redecodes same source video. No component judgment from wrongcrop. |
| A8 /20:51Z | CD-G1 | Public docs limit CalendarDay purpose to day-slot composition;40px geometry promised in calendar owner | Standalone42px ring/content-box vs Calendar40px/border-box is evidenced but not a confirmed supported-slot defect. Original broader standalone expectation is not satisfied; its promise remains UNVERIFIED. No geometry criterion silently widened. |

## Execution and invariant results

Environment: macOS arm64; Node26.13.1/npm11.20.0 via asdf exec; Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox uses the parent-verified isolated app-data CFFIXED_USER_HOME workaround. Native Temporal and Temporal-aware Intl work in all3engines. Real clocks; fixed2024-02-29 today and explicit calendar dates; no animation pausing/time alteration. Viewports1280x1000,820x1000,320x640,390x844 touch; light/dark,RTL/Arabic, forced colors, normal/reduced.

Commands: asdf exec node run-v1.mjs; investigate-v2.mjs; decode-native-v3.mjs; decode-native-v4.mjs; finish-v4.mjs; make-strips-v5.mjs, each in this directory with retained logs. Initial sandboxcurl loopback failed exit7; authorized escalated browser/loopback access succeeded. No global builds, test cleaners or baselines ran. Harnessv1imports built public package; v2uses immutable new module+HTML and explicit version marker to avoid Vite test-results watcher cache.

| Invariant | Status | Expected vs observed / actual evidence / limits |
| --- | --- | --- |
| CD-G1 | PASS inside Calendar; UNVERIFIED standalone40px promise | Targets48x48 nominal; parent visual40px border-box; standalone today42px content-box and1px offset, owner reset control explains. raw-results-v1, investigation-results-v2, geometry original/control viewed. |
| CD-L1 | PASS scoped | Targets/numerals readable at280px parent and200%text. Corrected onscreen36.58x48 target remains hit/focus after resize. The explicit336px nominal standalone diagnostic grid overflows320px itself; isolated Calendar remains within parent. |
| CD-V1 | FAIL | Resting selected/today/outside/disabled/custom states and light/dark/focus/forced-color images reviewed; normal selection paint fails legibility CD-F01. No Figma/token parity. |
| CD-S1 | PASS | Controlled Day stays unselected after click; updates only after parent toggle; disabled emits0clicks. Native disabled/readOnly parent and veto tests preserve state. |
| CD-I1 | FAIL | Ref identity/native id/class/style/ARIA/tabIndex/children forward; click+Enter+Space exactly3ordinary clicks, disabled0; explicit submit/reset ignored CD-F02. |
| CD-IN1 | PASS scoped | Decorated slot gets normalized date/state, full-date name/current semantics,1roving tabstop; veto15emits no change, validation16stays disabled despite slot disabled:false; right-arrow skips16and selects17. Root complete keyboard/focus behavior outside scope. |
| CD-IN2 | PASS scoped | Real fractional RangeCalendar has40px band and continuous viewed preview; RTLlogical state and Arabicnames retained; real start=end14has bothflags and band display:none. No second full range/drag audit. |
| CD-M1 | FAIL paint; PASS narrow geometry | All6v1normal/reduced recordings have paired cell/day samples, no violations/truncation, maxgaps18.30/28.30ms Chromium,18/15ms Firefox,29/31ms WebKit; hover/press geometry also passes. Normal native intermediate poses expose CD-F01; reduced does not. Extended Firefoxv2is truncated and cannot support long-run PASS. |
| CD-IN3 | FAIL form public type; PASS scoped overlay/scroll/theme smoke | Day activates once and is hit in Popover inside Dialog; transformed scroller and enlarged text inspected; no pageerrors; default form safe but accepted type mismatch. Nested overlay focus/trapping owned elsewhere. |
| CD-IN4 | PASS SSR/hydration; UNVERIFIED dedicated RSCvalidation | Production/calendars200, serverselectedtoday29equals hydratedHTML, decorated20selects, console empty. Emitted use-client retained. Dedicated react-server/streaming package validation unexecuted. |
| CD-B1 | FAIL known findings; PASS engine prerequisite/activation scope | Same public behavior and2knownfindings reproduce in all3actual engines; axe0violations each. Does not establish real devices/AT/otherOS correctness. |

Spatial evidence: recordMotion/analyzeSpatialConstraints use actual paired rectangles with predeclared tolerance0.5px, minSamples2, maxFrameGap100ms. v1framecounts50/50 Chromium,85/86 Firefox,47/48 WebKit, no missingpairs/truncation. Extendedv2records are retained; only Firefox hits capacity. Native source videos were decoded with requestVideoFrameCallback; v4native framecounts107/117,125/121,114/123 respectively, encoded cadence40ms. These frames prove visible interpolation and allow no subframe certainty. No fixture clock discrepancy occurred.

Images actually opened with vision tooling: all paths in [summary.json](summary.json) imagesViewed (37files), including all3light/dark state images, focus/forced-color controls, range/one-dayRTL, nested overlay, constrained target, normal/reduced press, production decorated day, normal/reduced native contact sheets and3compact native strips. Images not in that list are captured evidence only and were not visually signed off.

## Anomalies and investigation beyond assertions

- **A-CD1 /CD-V1,CD-M1 / confirmed defect CD-F01.** Parent-routed observation then independently reproduced through public standalone Day and real Calendar, bothdirections,3engines. Competing explanations were an intended fade, native capture timing, fixture clock, or uncoupled paint. CSSsource plus real-clockrAF/nativeframes distinguish uncoupled paint. Interpolation itself is allowed; disappearance/faint date is the violation. Chromium Calendar25ratio1.0006at2596.2ms, below4.5through2639.8ms,next2656.5; reducedfirst6.0786. Native strip includes effectivelyblank25at2.560s. Severitymedium/P2. Screenshot-free paint logs retain timing; full exact continuous interval not claimed.
- **A-CD2 /CD-I1 / confirmed API inconsistency CD-F02.** Intentional non-submitting date semantics are legitimate; public native-type acceptance is inconsistent. Runtimebutton +clickonly in all3engines vs native submit/reset controls discriminate fixture wiring. Severitylow/P3. Prefer narrowing acceptedtype; do not automatically force unsafe form submission.
- **A-CD3 /CD-G1 / unsupported-scope observation, no backlog defect.** Standalone today/selectedtoday42px ring vs Calendar40px. Computedcontentbox border adds2px; diagnosticborderboxcontrol removes it. Supportedslot under owner meets40px. Docs say CalendarDay is for day-slot composition; broader standalone40px promise remainsUNVERIFIED. No threshold adjusted and original evidence retained.
- **A-CD4 /CD-L1 / fixture measurement artifact closed.** v1narrow hitfalse measured offscreeny850; v2scrollIntoViewthenhittrue/focusretained. Document horizontaloverflow352belongs to explicit336px diagnostic nominal grid, not280px Calendar. Original rawfailure retained.
- **A-CD5 /CD-M1 / recorder limit.** Firefoxlongv2truncated at360frames; cannot claim that fullspatialrunPASS. Nativecompletevideo and unlimitedpaint log remain adequate for observed paintviolation; v1all6complete covers narrow geometry.
- **A-CD6 /CD-V1 / media-transition timing.** Early forced-color screenshots show previouspalette while foreground alreadychanges; settled400ms control resolves to systemcolors in all3engines. No extra restingpalette defect inferred. This supports the same paintcoupling mechanism only.
- **A-CD7 /CD-IN2 / decoder crop artifact closed.** v3wrongcolumn didnot support a25claim; v4samevideo corrected fromactualDOMcoordinate and viewed.

Console/event/focus/hit observations: no harnesswarning/pageerror in all3engines and no productionhydrationerror; events/nativeformcounts,selected/current attributes, refidentity, keyboardfocus and pointerhit were inspected outside assertions. Axe scans had0violations but do not refute transientvisualfailure. No performance regression was inferred from developmentVite imports or videoencoding overhead.

## Component checklist

| Category | Status | Evidence / limitation |
| --- | --- | --- |
${checklist.map(x=>`| ${x.category} | ${x.status} | ${x.evidence} |`).join('\n')}

Continuous/loading animation is NOT APPLICABLE: CalendarDay owns only local button state effects. Full rootpaging, range dragging, picker modechanges and overlay focusmanagement are separate owners; their omission here is scope, not a pass.

## Findings and handoff

Overall **FAIL**: CD-F01mediumaccessibility and CD-F02lowAPI inconsistency, detailed in [findings.json](findings.json) with reproduction/sources/evidence/acceptance. Consolidate CD-F01with RangeCalendar's directendpointintegration evidence as one sharedstyle issue. No fixes were authorized/performed; independent re-verification after a future fix remainsUNVERIFIED. No proposals/investigationissues requested from this finitepartaudit.

Existing-test audit: calendar.types.tsx checks slots/dateinputs but has no nativeDaytype restriction; calendar.browser.spec.ts checks semanticselection,slotveto,rootrefs,forcedcolors and calendarpaging. No dedicated directCalendarDayformtype case or normal foreground/fill intermediate legibility assertion was found. EndpointselectedCSS/axe can pass while CD-F01occurs. Add meaningful regressions matching retained contract; no tests/registry/thresholds were modified here. Existing tests were read only after initialdiscovery; no existing outcome used as oracle.

Methodology gaps: ${methodologyGaps.join(' ')}

Remaining unverified: ${unverified.join(' ')}

Baseline candidates/human image-diff review: **UNVERIFIED**; no candidates generated or approved; no human signoff route claimed. Report does not approve release or mergeresolution. Local artifacts remain for parent consolidation and permanent GitHub-hosted evidence publication.
`;
await fs.writeFile(path.join(root,'report.md'),report);
console.log({findings:findings.length,imagesViewed:viewed.length,summary:path.join(root,'summary.json')});
