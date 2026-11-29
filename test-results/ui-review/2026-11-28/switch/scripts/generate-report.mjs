import {readFile,writeFile} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch';
const main=JSON.parse(await readFile(base+'/raw/results.json','utf8'));
const deep=JSON.parse(await readFile(base+'/raw/deep-results.json','utf8'));
const extra=JSON.parse(await readFile(base+'/raw/supplement-results.json','utf8'));
const remaining=JSON.parse(await readFile(base+'/raw/remaining-contracts.json','utf8'));
const discovery=JSON.parse(await readFile(base+'/raw/discovery-saved.json','utf8'));
const first=JSON.parse(await readFile(base+'/raw/run-start.json','utf8'));
const savedAt=new Date().toISOString();
const environment={os:'macOS 27 arm64',node:'26.13.1 (asdf exec)',playwright:'1.64.1',browsers:main.browsers,headless:true,viewports:['1280x1000','760x900','320x800','390x740 (Chromium touch, measured CSS viewport390)'],services:['built Storybook :6106','Vite diagnostic built-public-package consumer :6206','production Next :3100'],worktree:'7d51532e4ab8785c9ccca063079a47de7272f435'};
const sources={
 md3:'https://m3.material.io/components/switch/specs',
 accessibility:'https://m3.material.io/components/switch/accessibility',
 guidelines:'https://m3.material.io/components/switch/guidelines',
 fieldset:'https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element',
 hidden:'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute',
 base:'https://base-ui.com/react/components/switch',
 apg:'https://www.w3.org/WAI/ARIA/apg/patterns/switch/',
};
const findings=[{
 id:'SW-FIND-01',component:'Switch',title:'Switch remains focusable and changes state inside a disabled fieldset',category:'bug',severity:'high',priority:'P1',confidence:'confirmed',
 description:'The native checkbox is effectively disabled by its fieldset and omitted from FormData, but its visible role=switch span remains enabled-looking, tabIndex=0 and aria-enabled. Real coordinate clicks and Space change native checked state, aria-checked and invoke onChange. Reenabling the fieldset preserves the value changed while unavailable. This can execute immediate application setting effects while the form is disabled.',
 steps:['Render <fieldset disabled><legend>Settings</legend><label><Switch name="setting" defaultChecked onChange={log}/>Setting</label></fieldset>.','Inspect inputRef.current.matches(":disabled") and FormData: effective disabled=true and setting omitted.','Use actual mouse coordinates to click the Switch, or Tab to it and press Space. Playwright locator.click may refuse to attempt input due to disabled-fieldset actionability.','Observe checked/aria-checked and callback change. Reenable the fieldset and inspect the retained changed value.','Compare a bare checkbox and controls in the first legend: the bare checkbox stays unchanged; the first-legend exception remains enabled.'],
 expected:'Inherited disabled native form controls must be unavailable consistently: no switch activation/callback, no tab stop, disabled presentation/semantics; preserve the native first-legend exception and normal reenable behavior.',
 actual:'All three engines: underlying input :disabled=true, willValidate=false, omitted FormData; visible span tabIndex=0, aria-disabled absent, pointer toggles true→false with 1 callback, Space toggles back with another callback. Native checkbox stays checked. Tab enters the disabled Switch. Reenable retains the unauthorized value.',
 environment,invariantIds:['SW-08','SW-06','SW-04'],sources:[{url:sources.fieldset,note:'HTML native inherited disabling and first-legend exception; accessed2026-11-28.'},{url:sources.accessibility,note:'Operable meaningful switch states; exact official page renderedHTTPS200.'},{url:'docs/components/switch.md',note:'Public native form participation and disabled contract at audited HEAD.'}],
 evidence:[base+'/images/chromium-fieldset-pointer-mutated.png',base+'/images/integration-contact-sheet.png',base+'/raw/deep-results.json',base+'/raw/final-controls.json',base+'/harness-v1.tsx'],
 rootCause:'The native input inherits :disabled from fieldset, while visible proxy behavior/presentation uses explicit disabled state and does not reflect effective fieldset disabling. Switch drag additionally checks input.disabled rather than effective :disabled; root click/keyboard reproductions do not depend on the drag helper.',
 suggestedSolution:'Synchronize the interaction proxy with the effective disabled state of its form control, including dynamic ancestor fieldset changes and the first-legend exception, while preserving explicit disabled/readOnly behavior.',
 acceptanceCriteria:['Pointer, Space/Enter and drag never commit or invoke onChange inside an effectively disabled fieldset.','Visible disabled semantics, focusability and presentation match the actual native input.','First-legend controls remain enabled; dynamic disable/enable and native FormData/validation remain correct.'],
 regressionRecommendations:['Add cross-engine tests using real coordinate pointer input and actual Tab navigation; locator.isDisabled/click actionability alone is insufficient.','Assert proxy/native checked state, event count, effective :disabled, FormData and dynamic reenable, with equivalent bare checkbox and first-legend controls.'],affectedComponents:['Switch']
},{
 id:'SW-FIND-02',component:'Switch',title:'The native hidden prop leaves Switch visible and keyboard focusable',category:'API inconsistency',severity:'medium',priority:'P2',confidence:'confirmed',
 description:'SwitchProps accepts ordinary span attributes, including hidden, but default component CSS overrides the hidden rendering state. A hidden Switch occupies its normal target and enters sequential focus; equivalent bare hidden span and checkbox controls render no box.',
 steps:['Render <Switch hidden aria-label="Hidden setting"/> with no consumer display override.','Place a regular focusable control before it and Tab forward.','Compare actual rendering and focus with <span hidden> and <input type="checkbox" hidden>.'],
 expected:'The accepted native hidden prop suppresses default rendering and sequential focus unless a consumer deliberately overrides display.',actual:'Chromium, Firefox and WebKit report hidden=true, computed display:inline-flex, one 52x48 rectangle, tabIndex0; actual Tab enters the hidden Switch. Bare hidden span/input display:none and have zero rectangles. The hidden Switch is visibly shown.',
 environment,invariantIds:['SW-09','SW-06'],sources:[{url:sources.hidden,note:'HTML hidden state and CSS override caveat. No consumer override is present in the reproducer.'},{url:'docs/components/switch.md',note:'Public native span props apply to visible role=switch.'}],
 evidence:[base+'/images/chromium-hidden-control.png',base+'/raw/results.json',base+'/raw/final-controls.json',base+'/harness-v1.tsx'],
 rootCause:'The default switchRoot author rule display:inline-flex wins over the browser hidden presentation; no [hidden] override restores the accepted attribute semantics.',suggestedSolution:'Preserve native hidden behavior in the default styling contract or explicitly narrow/document the accepted API; keep intentional consumer display overrides possible.',
 acceptanceCriteria:['With hidden=true and no consumer override, Switch renders no visible target and is absent from sequential focus.','Removing hidden restores the same controlled/uncontrolled state and normal activation.','A meaningful bare native control comparison and actual Tab test pass in all supported engines.'],regressionRecommendations:['Test computed rendering, actual rectangles, hit testing and real Tab entry rather than only hidden attribute presence.','Include dynamic hidden state and ensure CSS-only hiding is preserved in server HTML.'],affectedComponents:['Switch']
},{
 id:'SW-FIND-03',component:'Switch',title:'A drag canceled by blur still toggles Switch on mouse release',category:'bug',severity:'medium',priority:'P2',confidence:'confirmed',
 description:'The documented blur cancellation resets drag geometry, but the generated click after pointer release is not suppressed. A short drag that normally preserves the off value toggles it if focus moves with Tab before releasing the mouse. The setting changes after keyboard focus has already moved elsewhere.',
 steps:['Render an enabled unchecked Switch followed by another focusable control.','Hold the primary mouse button on the Switch and move 4 CSS px horizontally (dragging=true, offset4px, below the midpoint).','While holding the mouse, press Tab: focus moves to the next control and data-dragging clears; the Switch remains off.','Release the mouse while the pointer remains over the Switch.','Control: repeat the same4px drag without Tab; it remains off with no callback.'],
 expected:'Blur cancels the entire active drag: restore the committed value and suppress the trailing click from that canceled gesture; no onChange after releasing it. Later independent activation must still work.',
 actual:'All three engines: the unblurred4px drag remains off with0 callbacks; the Tab-blurred4px drag resets dragging and moves focus, then release turns it on with1 native click callback. +/-12px and programmatic blur reproduce both starting values. Trusted pointer/blur/click traces distinguish this from synthetic event artifacts.',
 environment,invariantIds:['SW-07','SW-05','SW-03'],sources:[{url:'docs/components/switch.md',note:'Explicit contract: pointer cancellation or blur restores current state; completed drags suppress following click.'},{url:sources.guidelines,note:'Immediate binary setting; an unintended late toggle executes its application effect.'}],
 evidence:[base+'/images/blur-proof-1-short-drag.png',base+'/images/blur-proof-2-canceled.png',base+'/images/blur-proof-3-release-toggle.png',base+'/raw/supplement-results.json',base+'/raw/blur-investigation.json',base+'/raw/blur-proof.json'],
 rootCause:'useSwitchDrag uses onBlur:reset, which clears the active gesture before pointerup can set suppressClick. The subsequent trusted browser click reaches Base UI and toggles state.',suggestedSolution:'Retain cancellation/suppression state until the canceled pointer sequence has ended, without suppressing a later independent click, label or keyboard activation.',acceptanceCriteria:['A small/large drag followed by Tab or application focus transfer does not change value or invoke onChange when that pointer is released.','Normal completed drags still commit once, small unblurred drags preserve value, native touchCancel restores state.','Subsequent independent pointer, keyboard and label activation works in LTR/RTL and controlled/veto modes.'],regressionRecommendations:['Add real mouse down→move→Tab→up tests with zero callbacks and native checked/ARIA assertions.','Retain both starting values and a4px no-blur control; synthetic pointercancel followed by a real mouseup is not a native cancellation oracle.'],affectedComponents:['Switch']
}];
await writeFile(base+'/findings.json',JSON.stringify(findings,null,2));
const checklist=[
 ['Functional correctness','FAIL','SW-05 normal boolean/control/veto/forms pass; SW-08/09 confirmed inherited-disabled and hidden violations.'],
 ['Behavioral correctness','FAIL','SW-07 blur-canceled drag commits a late change; SW-08 disabled-fieldset proxy commits changes.'],
 ['Visual correctness','FAIL','SW-01 Material anatomy passes; SW-04/08 disabled-fieldset proxy still appears enabled, SW-09 hidden Switch remains visible.'],
 ['Motion correctness','FAIL','SW-03 normal/reduced geometry passes; SW-07 blur cancellation fails. Native intermediate frame review and paired sample details below.'],
 ['Layout stability','PASS','SW-02 fixed52x48 root and stable neighboring geometry in scroll-controlled all-engine repeated toggles; constrained/large-text images viewed.'],
 ['Accessibility','FAIL','SW-06/08 disabled ancestor leaves focusable aria-enabled proxy; SW-09 hidden target receives Tab. Chromium axe0 violations does not cover these defects.'],
 ['Keyboard interaction','FAIL','SW-06 fresh Space/Enter and exit work, explicit disabled skipped/readOnly retained; SW-08/09 undesired tab stops and SW-07 blur late toggle fail.'],
 ['Touch interaction','PASS','SW-07 Chromium390 CSSpx emulation: tap, horizontal drag, native touchCancel, vertical scroll0→101 with0 scroll-switch changes. Physical devices UNVERIFIED.'],
 ['Responsive behavior','PASS','SW-02 viewport320/390/760/1280,80px available parent and200% consumer text preserve52px target;320 clientWidth=scrollWidth=320. Arbitrary impossible clips excluded.'],
 ['Integration','FAIL','SW-08/09 form/hidden defects; SW-10 nested Dialog/Popover and resize interactions pass in Chromium.'],
 ['Theme compatibility','PASS','SW-04 light/dark/standard/expressive/nested scopes, real forced-colors media true and viewed system-color images in all3; representative finite variants, no Figma parity.'],
 ['RTL','PASS','SW-01/07 mirrored endpoints and actual drag commit in all3; SW-03 both schemes/directions geometry in Chromium; full cross-product motion outside executed scopes UNVERIFIED.'],
 ['SSR and hydration','PASS','SW-11 production Next/switches JS-disabled styled initial states, hydrated click, /streaming checked switch; Chromium, no pageerrors. Other engine hydration UNVERIFIED.'],
 ['RSC compatibility','PASS','SW-11 existing production server parent imports built public package and emits styled Switch client-boundary HTML and streamed control. No fresh full package-boundary/bundler suite claimed.'],
 ['Browser compatibility','FAIL','SW-12 Chromium156.0.8078.4/Firefox157.0/WebKit27.2 all reproduce the3 defects; no console errors in core run.'],
].map(([category,status,note])=>({category,status,note,evidence:[base+'/raw/results.json',base+'/raw/deep-results.json',base+'/raw/supplement-results.json',base+'/raw/final-controls.json',base+'/raw/remaining-contracts.json']}));
const imageNames=['chromium-core-light.png','chromium-hidden-control.png','chromium-320-large.png','video-native-032.png','states-contact-sheet.png','native-video-contact-sheet.png','integration-contact-sheet.png','cross-native-contact-sheet.png','chromium-required-submit-focus.png','chromium-fieldset-pointer-mutated.png','chromium-forced-colors.png','blur-proof-1-short-drag.png','blur-proof-2-canceled.png','blur-proof-3-release-toggle.png','components-switch--playground.png','components-switch--selected-icon.png','components-switch--both-icons.png','firefox-forced-colors-capability.png','webkit-forced-colors-capability.png'];
const imagesViewed=imageNames.map(x=>base+'/images/'+x);
const unverified=['Physical touch devices and screen-reader speech/physical switch devices.','Figma kit was not accessed; Figma parity excluded.','No new full package/build/lint/type/runtime graph/bundler suite or performance budget benchmark was executed.','Hydration/streaming was tested in production Chromium only; Firefox/WebKit hydration remains UNVERIFIED.','Nested-overlay integration was executed in Chromium only; other engines integration remains UNVERIFIED.','Exhaustive theme/direction/variant/gesture cross-product is not claimed. Native videos25fps and rAF samples cannot establish subframe absence of defects.','No fixes or post-fix independent re-verification; all3 findings remain open. Baseline approval and human signoff UNVERIFIED.'];
const gaps=['No Switch-specific registry IDs; localSW IDs preserve audit traceability. Existing Switch tests lack fieldset-effective-disability, hidden rendering/focus, and blur→release lifecycle scenarios.','Playwright disabled-fieldset actionability can prevent the real input needed to expose proxy defects; real coordinate mouse controls are necessary.','Synthetic pointercancel plus a later native mouseup can produce a new trusted click and is not a native cancellation oracle; native CDP touchCancel discriminated it.','Before/after boundingClientRect comparisons must account for Playwright automatic scrolling; rerun with scroll controlled or document coordinates.','Bundled ffmpeg lacks fps filter; individual native-frame seeks worked. PIL was unavailable; browser canvas composition produced unaltered labelled contact sheets.'];
const summary={component:'Switch',slug:'switch',overall:'FAIL',reportedAt:savedAt,discoverySavedAt:discovery.savedAt,firstUiCheckAt:first.firstUiCheckAt,browsers:main.browsers,environment,checklist,findingsCount:findings.length,findingsBySeverity:{high:1,medium:2},methodologyGaps:gaps,unverified,imagesViewed,files:{inventory:base+'/initial-inventory.md',report:base+'/report.md',findings:base+'/findings.json'},dispositions:{confirmedDefects:['SW-FIND-01','SW-FIND-02','SW-FIND-03'],intended:['Expressive handle overshoot remains within track; native system-color palettes and macOS native-button Tab policy differ by engine.','Required off Switch blocks submission and native validation focuses proxy; pointer-origin focus-visible differences follow browser input policy.'],measurementArtifacts:['Locator disabled-fieldset click was refused before input; rerun using real coordinates.','Synthetic mouse pointercancel followed by real mouseup is not actual cancellation; native touchCancel passes.','Apparent constrained-root y shift was automatic page scroll; controlled rerun stable.'],unconfirmedAnomalies:[]}};
await writeFile(base+'/summary.json',JSON.stringify(summary,null,2));
const motionRows=deep.motion.filter(x=>x.name!=='rapid').map(x=>`| ${x.name} | ${x.frames} | ${x.intermediate} | ${x.analysis.maxFrameGapMs.toFixed(2)} | ${x.minCenter.toFixed(3)}..${x.maxCenter.toFixed(3)} | ${x.analysis.violations.length} |`).join('\n');
const crossRows=extra.motion.map(x=>`| ${x.engine}, ${x.reduced?'reduced':'normal'} | ${x.frames} | ${x.intermediate} | ${x.analysis.maxFrameGapMs.toFixed(2)} | ${x.analysis.violations.length} |`).join('\n');
const report=`# UI QA report — Switch

Task / original requirements: comprehensive independent catalog audit and backlog, Switch owner only; see ../orchestration/original-user-request.md and agent-brief.md. No product fixes, tests, thresholds, documentation or baselines changed.
Component purpose/public contract: binary immediate standalone setting, fixed Material track/handle, Base UI state/label/native-form behavior, public controlled/uncontrolled/veto/native props, drag/cancel, themes/RTL/motion. Full public contract and six-source derivation in [initial-inventory.md](initial-inventory.md).
Worktree: HEAD ${environment.worktree}; concurrent untracked issue-template work observed at start; this agent wrote only this diagnostic directory. No shared builds or service/config changes.
Reviewer: independent /root/qa_switch. Report saved mechanically ${savedAt}. Overall **FAIL**:3 confirmed defects (1high,2medium),0 unconfirmed anomalies.

## UI Invariant Discovery — complete before testing

Immutable initial inventory v1 saved ${discovery.savedAt}; first library UI check ${first.firstUiCheckAt}. Dates are mechanical artifacts raw/discovery-saved.json and raw/run-start.json. The public design document's self-reported verification statements were read with its API; no existing component UI/results/tests/code/styles were observed before discovery, and those claims were never an oracle. Component code and existing tests were read only afterward. Post-discovery parent reported fieldset/hidden leads from Checkbox; Switch applicability and independent all-engine results were established here.

All six bases consulted: exact rendered official MD3 overview/specs/guidelines/accessibility (HTTPS200;2026-11-28T22:48:05Z–22:48:28Z), pinned AndroidX Switch token/behavior reference, setting purpose, wrapper public docs/types, track/handle/target spatial relationships, keyboard/pointer/touch journeys, WAI APG and HTML native form/hidden rules, general accessibility/responsive quality. Figma not accessed. Official source exact URLs/access metadata in raw/official-access.json; full local reference downloads are research material, not proposed issue attachments.

All seven categories represented: geometry SW-01/02/03; layout SW-02/10; motion SW-03/04/07; visual SW-01/04/06; state SW-05/07/08; interaction SW-05/06/07/09; integration SW-08/09/10/11/12. No category was waived.

Anatomy/state/input map, core journeys, counterexamples, exceptions, scenarios, tolerances and adequacy criteria are preserved in the initial inventory. Main predeclared numeric contract:0.5CSSpx geometry tolerance, track52x32/target52x48, handle16/24/28, icons16,40px state layer; paired actual rectangles, nontruncated,min3 samples,max50ms rAF gap, actual intermediate normal poses plus native-frame review. Expressive overshoot was explicitly permitted where the full handle remained contained in the track; state layer/focus may extend track. No monotonic trajectory or zero-overshoot oracle was imposed.

### Inventory amendments / post-observation refinements

| Revision/timing | IDs | Trigger and source | Contract effect / retained failure / rerun |
| --- | --- | --- | --- |
| v1 retained; parent lead recorded after discovery | SW-08/09 | Checkbox lead only after parent notification that inventory was saved | No new criterion; both already independently inventoried. No Checkbox results used to declare Switch results. |
| Exploration, deep run ${deep.startedAt} | SW-08 | Locator.click treated fieldset proxy as disabled before trying interaction | Preserve3 timeout logs in raw/results.json. Real coordinate mouse plus actual Space/Tab, native controls/first-legend/dynamic reenable in raw/deep-results.json. No product exception invented. |
| Exploration, supplement ${extra.startedAt} | SW-07 | Blur reset followed by release toggled; doc explicitly promises blur cancellation | No relaxed criterion; add4px no-blur control and real Tab blur (both below midpoint), both initial values and all3 engines; traces in raw/blur-investigation.json, raw/supplement-results.json. |
| Exploration, final control raw/final-controls.json | SW-02 | Initial before/after narrow-root viewport y differed by883/885/884px following locator auto-scroll | Record initial data; corrected coordinate acquisition after scrolling/focusing, then keyboard toggles. All root/label/neighbor rectangles and scrollY identical before/after in all3. This was recorder setup, not movement defect. |
| No invariant amendment | SW-07 | Synthetic dispatched pointercancel followed by real mouseup produced trusted click | Invalid native-cancellation simulation retained in raw/results.json. Actual native CDP touchCancel restores state with0 new callbacks. Blur bug separately confirmed via trusted Tab/focus/click paths. |

No initial criteria were deleted or softened. No unresolved oracle hypotheses were promoted to PASS.

## Execution and invariant results

Browser/OS: Chromium${main.browsers.chromium}, Firefox${main.browsers.firefox}, WebKit${main.browsers.webkit}, macOS27arm64; Node26.13.1 via asdf, Playwright1.64.1. Headless real browsers. Firefox used isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-switch per documented host workaround; no user HOME/browser data changed. Local HTTP/browser execution was authorized with sandbox escalation.
Built Storybook :6106, immutable harness-v1.tsx built public package import via :6206, production Next :3100. data-harness-version=switch-v1 was verified each load; no module was edited after loading. Touch viewport meta + measured inner/clientWidth390. Themes were generated once in this diagnostic directory via public /theme in Node, never in UI runtime.

Commands (repository cwd): asdf exec node test-results/ui-review/2026-11-28/switch/scripts/<script>.mjs, with script names read-sources, audit, deep-audit, investigate-blur, supplement, final-controls, remaining-contracts, blur-proof, contact-sheets and cross-sheet. Individual ffmpeg native-frame seeks are retained in raw/video-extraction.log and raw/cross-video-extraction.json. First fps-filter extraction failed because bundled ffmpeg lacks that filter; single-frame seeks succeeded. PIL contact-sheet attempt failed because PIL is absent; browser canvas reproduced labelled unaltered crops. These are tooling artifacts, not Switch failures.

| Invariant / v1 | Status | Observed tested scope and evidence / adequacy |
| --- | --- | --- |
| SW-01 | PASS | All3 engines exact52x48 root,52x32 track/2px border,16/24 handles,24 icon handle/16 icon, centers16/36 mirrored. Press28 and direct movement measured; images viewed. raw/results.json initial-geometry; raw/deep-results.json finite-motion. |
| SW-02 | PASS | Fixed target with80px parent, wrapping long label/200% text;320/390/760/1280 widths. Corrected all-engine root/label/neighbor/scroll before=after under repeated input. raw/final-controls.json; images/chromium-320-large.png and viewed integration sheet. Initial auto-scroll artifact retained. |
| SW-03 | PASS for spatial/finite interpolation |8 both-scheme/both-direction normal recordings plus rapid reversal, all3 representative normal/reduced and short drag recordings: actual paired rectangles, no violations, no truncation, actual normal intermediate poses; viewed native video frames. Full trajectory cross-product in every browser not claimed. Cancellation outcome separately FAIL SW-07. |
| SW-04 | FAIL in inherited-disabled scope; otherwise PASS narrow | Enabled/disabled-prop/readOnly/icon/focus/noRipple appearance, light/dark/nested themes and all3 actual forced-color media/images acceptable in reviewed scopes; reduced geometry immediate/no ripple. Fieldset-inherited disabled proxy remains visually enabled (SW-FIND-01). No Figma/pixel-parity claim. |
| SW-05 | PASS for explicit state API; FAIL cancellation integration | All3 uncontrolled click/Space/Enter, controlled updating/frozen/code update, pointer/keyboard/label/native-input veto and direct native readOnly/disabled activation behave correctly. Native Event+next boolean, exact event logs. Blur canceled drag late event violates SW-07. raw/results.json; raw/remaining-contracts.json. |
| SW-06 | FAIL | Core labels (wrap/sibling/ARIA), stable role/name, described/invalid props, root span/input checkbox refs, fresh keyboard entry/exit pass. Explicit disabled skipped/readOnly retained. Hidden and inherited disabled controls get actual Tab focus. Chromium axe WCAG2A/AA/2.1A/AA0 violations is limited static evidence. |
| SW-07 | FAIL | All3 normal drag commits once, small drag retains state, RTL mirrors, veto works. Native Chromium tap/drag/touchCancel/pan-y pass. Short4px real Tab-blurred drag later toggles on release in all3; normals0callbacks versus blurred1. Trusted traces, proof images. |
| SW-08 | FAIL | All3 actual required submission blocked0submit when off/focus proxy; on yields1submit and correct custom/default/readonly/external data, omission rules and explicit app reset/remount work. Inherited fieldset disables native input/data/validation but proxy still commits/focuses. First-legend and native controls support diagnosis. |
| SW-09 | FAIL | All3 hidden Switch computed inline-flex/52x48 and actual Tab target while bare hidden span/input display:none/zero boxes. No consumer display override. raw/results.json and raw/final-controls.json; viewed hidden image. |
| SW-10 | PASS tested scope | Inherited RTL all3, nested dark standard theme; Chromium nested Dialog+Popover switches click and remain usable after1280→390resize. No console errors or Switch focus interference observed. Other-engine nested overlay integration UNVERIFIED. |
| SW-11 | PASS tested scope | Production Chromium JS-disabled /switches returnsHTTP200/styled explicit named states,52px root/16–24handle; hydrated server control toggles and /streaming checked Switch appears;0pageerrors. Existing server page imports built public barrel. Other-engine hydration UNVERIFIED. |
| SW-12 | FAIL | Core three-engine matrix completed and no core console warnings/errors; all3 share3defects. No perpetual finite animation found in settled geometry records. Performance benchmarking, full distribution graph and new global suites UNVERIFIED. |

### Spatial / native motion evidence

| Chromium normal scenario | Frames | Actual intermediate centers | Max rAF gap ms | Thumb center x relative to root | Violations |
| --- | --- | --- | --- | --- | --- |
${motionRows}

Rapid reversal:6real Space presses45ms apart, finaloff and6callbacks; root/track and containment pass, nontruncated, maxgap${deep.motion.find(x=>x.name==='rapid').analysis.maxFrameGapMs.toFixed(2)}ms. Representative actual expressive center excursion14.141..37.859px is intended elastic motion inside track, not a defect; off-handle size can briefly undershoot16px consistently with allowed spatial spring. No global overshoot prohibition.

| Cross-engine representative motion | Frames | Intermediate centers | Max gap ms | Violations |
| --- | --- | --- | --- | --- |
${crossRows}

All coverage rows have actual geometry pairs/min3 samples and no truncation. Small-drag recordings52–106samples/maxgap11–38ms, no spatial violations. Normal has5–11actual intermediate centers; reduced has0 as expected. Native videos25fps were decoded into viewed contact sheets (Chromium native-video-contact-sheet.png; Firefox/WebKit cross-native-contact-sheet.png); navigation blank frames are explicit in the latter, not inferred animation states. Native images show slide/size/state-layer coupling. rAF/native25fps cannot establish subframe certainty or full coverage of unexecuted scenario combinations.

## Anomalies and investigation beyond assertions

- **SW-A01 → SW-FIND-01, confirmed defect:** visible fieldset proxy enabled despite input:disabled. Potential immediate setting side effects and invalid accessibility state. Initial actionability refusal was a competing explanation; native coordinate input, Space, actual Tab, FormData, input willValidate, first legend and bare-checkbox controls established product violation in all3. raw/deep-results.json, viewed images/chromium-fieldset-pointer-mutated.png. FAIL.
- **SW-A02 → SW-FIND-02, confirmed defect:** hidden accepted attribute renders52x48 and receives actual Tab. Competing HTML/CSS override explanation resolved by no consumer display rule and native controls. Default component author CSS overrides hidden. All3. raw/final-controls.json. FAIL.
- **SW-A03 → SW-FIND-03, confirmed defect:** onBlur clears drag then trusted mouseup/click toggles while focus is elsewhere. Initial12px control could legitimately commit, so4px below-midpoint normal/no-blur control was added. Normal remains off/0events; Tab blur toggleson/1event all3. Both initial values, programmatic focus and release-outside controls retained. Native touchCancel works. Raw trusted event trace and3viewed proof images support failure independently of geometry-green recordings. FAIL.
- **SW-A04, tooling artifact:** synthetic dispatched mouse pointercancel followed by native mouseup did not cancel native browser pointer sequence. Do not claim a pointercancel defect from raw/results.json. Native touchCancel instead passes; blur defect has separate trusted input reproduction. CLOSED as invalid simulation.
- **SW-A05, tooling artifact:** narrow-root y changed after locator automatic scroll. Original observation retained; all-engine scroll-controlled rerun gives identical root/label/neighbor geometry and scrollY. CLOSED, corrected layout scope PASS.
- **SW-A06, source-supported intended variation:** expressive center/size overshoot inside track, browser system-color palettes, macOS native button Tab policy and pointer-origin focus-visible variation. No generic no-overshoot/all-native-controls-identical oracle. Native form invalid feedback focuses the Switch proxy in all3; screenshots/native validation show expected pointer-origin behavior. No new defect inferred.

No unconfirmed anomaly remains. Limits below remain UNVERIFIED; green axe/spatial results do not clear the3state/integration defects.

## Component checklist

| Category | Status | Invariant/evidence/scope |
| --- | --- | --- |
${checklist.map(x=>`| ${x.category} | ${x.status} | ${x.note} |`).join('\n')}

## Images actually opened with vision tooling

${imagesViewed.map(x=>`- ${x}`).join('\n')}

Contact sheets contain unaltered labelled source-image scaling/crops; directly viewed individual proof/hidden/form/system images supply readable detail. Screenshots merely captured but absent from this list are not individually visually signed off. Native frame sheets count as review of the displayed frames, not every retained video frame.

## Findings and handoff

1. **High/P1 SW-FIND-01 (SW-08/06/04):** disabled-fieldset proxy remains operable. Native effective disability/data omission and visible state disagree; all3. Shared architectural consolidation candidate, independently evidenced for Switch only.
2. **Medium/P2 SW-FIND-02 (SW-09/06):** native hidden prop leaves visible focusable Switch; all3. Shared default-style consolidation candidate.
3. **Medium/P2 SW-FIND-03 (SW-07/05/03):** drag canceled by blur still toggles on release; all3. Switch-specific gesture lifecycle fix candidate.

Detailed English issue-ready descriptions, repro/expected/actual, source URLs, root cause, solution, acceptance and regression recommendations are in findings.json. No Issues were posted and no evidence uploaded by this component agent. Parent owns consolidation/GitHub publication. No fixes were made; post-fix independent re-verification is pending, against preserved v1 inventory and these reproduction controls.

### Existing tests / methodology gaps

${gaps.map(x=>`- ${x}`).join('\n')}

Existing tests were inspected after discovery; they cover basic labels/state/forms/drag/touchCancel/styles/SSR/system colors but lack the3new independent defect oracles. Add regressions without weakening existing thresholds. A geometry-green suite would miss late state callbacks, and static axe does not detect this inherited native/proxy mismatch.

### Unverified scope and signoff

${unverified.map(x=>`- ${x}`).join('\n')}

No baseline candidate was generated or approved. Human image/diff review/signoff identity/reviewURL/head match: UNVERIFIED, no claim. No unavailable Figma parity or unexecuted full-engine combination PASS is asserted.
`;
const polishedReport = report.replaceAll('all3', 'all 3').replaceAll('All3', 'All 3').replaceAll('3defects', '3 defects').replaceAll('1high', '1 high').replaceAll('2medium', '2 medium').replaceAll('| PASS for spatial/finite interpolation |', '| PASS |').replaceAll('| FAIL in inherited-disabled scope; otherwise PASS narrow |', '| FAIL |').replaceAll('| PASS for explicit state API; FAIL cancellation integration |', '| FAIL |').replaceAll('| PASS tested scope |', '| PASS |').replaceAll('0pageerrors', '0 page errors').replaceAll('0callbacks', '0 callbacks').replaceAll('1event', '1 event').replaceAll('0events', '0 events').replaceAll('0submit', '0 submit events').replaceAll('1submit', '1 submit event').replaceAll('3viewed', '3 viewed').replaceAll('with0', 'with 0').replaceAll('with1', 'with 1').replaceAll('6real', '6 real').replaceAll('6callbacks', '6 callbacks');
await writeFile(base+'/report.md',polishedReport);
console.log(JSON.stringify({reportedAt:savedAt,overall:summary.overall,findings:findings.map(x=>({id:x.id,title:x.title,severity:x.severity})),imagesViewed:imagesViewed.length,checklistRows:checklist.length},null,2));
