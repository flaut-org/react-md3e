import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root='test-results/ui-review/2026-11-28/navigation-item';
const timing=JSON.parse(await readFile(`${root}/discovery-timing.json`,'utf8'));
const initial=await readFile(`${root}/initial-inventory.md`,'utf8');
const run=JSON.parse(await readFile(`${root}/run-v1-results.json`,'utf8'));
const motion=JSON.parse(await readFile(`${root}/motion-adequacy.json`,'utf8'));
const amendments=JSON.parse(await readFile(`${root}/amendments-v1.json`,'utf8'));
const refs=JSON.parse(await readFile(`${root}/source-access-control.json`,'utf8'));
const recordedAt=new Date().toISOString();
refs.push({name:'Base UI Button',url:'https://base-ui.com/react/components/button',access:'web tool rendered primary docs; installed public dependency 1.9.0',accessedDuringDiscovery:true,note:'Non-native render needs nativeButton=false for semantics; not an oracle for NavigationItem implementation.'},{name:'WCAG focus-visible',url:'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html',revision:'Updated 2026-10-04',access:'web tool rendered primary W3C understanding guidance',accessedDuringDiscovery:true},{name:'Figma kit',url:'https://www.figma.com/community/file/1035203688168086460/material-3-design-kit',access:'not accessed in this audit',note:'Design doc reports prior access denial; not independently retested. No Figma parity claim.'});
await writeFile(`${root}/source-access-control.json`,JSON.stringify(refs,null,2));

const imagesViewed=[
 'chromium-polymorphic.png','chromium-expanded.png','chromium-boundary-dark-rtl.png',
 'visual-core-contact.png','visual-boundary-contact.png','visual-integration-contact.png',
 'chromium-expressive-normal-ltr-native-contact.png','firefox-expressive-normal-ltr-native-contact.png','webkit-expressive-normal-ltr-native-contact.png',
 'chromium-standard-normal-ltr-native-contact.png','chromium-expressive-reduced-rtl-native-contact.png','firefox-expressive-reduced-rtl-native-contact.png','webkit-expressive-reduced-rtl-native-contact.png',
 'visual-supplement-contact.png','chromium-poly-disabled-control.png','chromium-corrected-boundary.png','chromium-api-edges.png'
].map(name=>`${root}/artifacts/${name}`);
const sourceCode='https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/navigation-item/';
const findings=[
 {
  id:'NAVITEM-F01',component:'NavigationItem',title:'Custom non-native NavigationItem components lose button and disabled semantics',category:'accessibility',severity:'high',priority:'P1',confidence:'confirmed',
  description:'A ref/DOM-prop-forwarding component that renders a div is accepted by the polymorphic public API but is treated as a native button. Unlike the equivalent intrinsic div, it has no button role and Enter/Space do not activate its destination. With disabled=true it remains a Tab stop, lacks aria-disabled and looks enabled. Pointer activation works when enabled; disabled pointer callbacks are blocked, which does not repair its missing semantics or focus behavior. Reproduced independently in Chromium, Firefox and WebKit.',
  steps:['Open harness-v1.html?mode=poly&family=bar in the diagnostic built-package consumer.','Tab from Before through Intrinsic div, Function div and Function button.','Focus Function div and press Space and Enter; compare with Intrinsic div and Function button.','Inspect Function disabled in the Tab sequence, accessibility tree and visual comparison with Intrinsic disabled.','Click enabled Function div as a pointer control; inspect console and event log.'],
  expected:'Intrinsic and compatible ref/prop-forwarding function components rendering the same div expose role=button and equivalent native/non-native activation. Disabled non-native items expose aria-disabled=true, leave sequential focus and show disabled presentation. Native function-button and router-anchor controls retain their native semantics.',
  actual:'All three engines: intrinsic div role=button, tabIndex=0, Space selects; function div role=null, tabIndex=0, zero changes for Space/Enter, pointer click selects. Disabled function div role=null, aria-disabled=null, tabIndex=0, normal foreground; intrinsic disabled div aria-disabled=true and tabIndex=-1. Function button Space works. Base UI emits a nativeButton mismatch error.',
  environment:'macOS arm64; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2; built public package at HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; 960x720 CSS viewport.',
  invariantIds:['NI-05','NI-03','NI-09','NI-15'],
  sources:[{url:`${sourceCode}navigation-item.types.ts`,note:'Public generic ElementType accepts div and compatible forwarding components.'},{url:`${sourceCode}navigation-item.component.tsx`,note:'nativeButton expression treats every non-string component as native.'},{url:'https://base-ui.com/react/components/button',note:'Primary primitive docs distinguish native buttons from non-native render targets.'},{url:'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html',note:'Keyboard operability requires meaningful visible focus; missing role/activation prevents completing the destination task.'}],
  evidence:[`${root}/artifacts/chromium-polymorphic.png`,`${root}/artifacts/chromium-poly-disabled-control.png`,`${root}/artifacts/visual-core-contact.png`,`${root}/run-v1-results.json`,`${root}/corrected-v1-results.json`,`${root}/harness-v1.tsx`],
  rootCause:'NavigationItem passes nativeButton={!component || component === button || typeof component !== string} to Base UI. Component identity is not the rendered DOM tag. Styling also relies on :disabled or aria-disabled; the incorrectly native div only receives nonfunctional native disabled/data-disabled attributes.',
  suggestedSolution:'Make native/non-native semantics follow the actual supported render contract, or expose an explicit typed nativeButton choice that is honored. Preserve native function-button and href/router-link behavior. Do not infer DOM semantics solely from component identity.',
  acceptanceCriteria:['Equivalent intrinsic and forwarding non-native targets expose button role and keyboard Space/Enter activation exactly once.','Disabled versions expose aria-disabled, leave Tab order, suppress activation and use the same disabled presentation.','Forwarded refs/native data/title/hidden attributes continue to work.','Native forwarding buttons and router anchors retain correct keyboard/form/link behavior.','No Base UI nativeButton mismatch console error remains.'],
  regressionRecommendations:['Add component-family behavior tests with intrinsic div, forwarding div, forwarding button and href/router-anchor controls.','Assert actual Tab order, role/name, Enter/Space callbacks and disabled presentation/activation, rather than DOM attributes alone.','Reverify across all three engines; axe alone missed the unroled div.'],affectedComponents:['NavigationItem']
 },
 {
  id:'NAVITEM-F02',component:'NavigationItem',title:'Expanded rail destination hit areas shrink to the content pill instead of spanning the row',category:'specification deviation',severity:'medium',priority:'P2',confidence:'confirmed',
  description:'Official MD3 rail specs and accessibility guidance require the expanded destination target to span the rail width while its indicator hugs content. The current documented web adaptation deliberately makes the target hug the content too. Actual mouse clicks and emulated taps in unused row space do nothing; the same destination activates from its pill. This is a confirmed specification deviation and documented adaptation, not a surprise regression. Consolidate with the NavigationRail owner finding.',
  steps:['Open harness-v1.html?family=rail&expanded=true and let layout settle.','Measure the Account content target and the rail rectangle.','Click 25px inside the rail logical end at the Account row midpoint, verifying this point is outside its short content target.','Observe current Home remains; click the Account pill and observe Account becomes current.','Repeat with dir=rtl and with a 360px emulated-touch context.'],
  expected:'The row target spans the rail width as specified, so spare row area selects the destination; the visible indicator may remain content-sized. Insets and disabled behavior must be explicitly consistent with the official target contract.',
  actual:'At this constrained intrinsic host, rail is about197.7px wide and Account target116.8px wide with20px start margin. LTR point x196.7,y329 is inside rail, outside target (right160.8), hits DIV and leaves Home selected; Account pill selects. RTL mirror and emulated touch reproduce in all three engines.',
  environment:'Same macOS/browser/package build; desktop960x720 LTR/RTL and emulated touch360x640 with measured innerWidth360.',invariantIds:['NI-11','NI-15'],
  sources:[{url:'https://m3.material.io/components/navigation-rail/specs',note:'Exact official page rendered HTTP200 in Chromium during discovery; States section requires full-width targets independent of content-hugging indicator.'},{url:'https://m3.material.io/components/navigation-rail/accessibility',note:'Exact official page rendered HTTP200; Interaction & style describes the expanded full-width tap target.'},{url:'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/navigation.md',note:'Documents the content-target adaptation; source conflict was declared before observing library UI.'}],
  evidence:[`${root}/artifacts/chromium-hit-area-ltr.png`,`${root}/artifacts/chromium-hit-area-rtl.png`,`${root}/corrected-v1-results.json`,`${root}/supplement-v1-results.json`,`${root}/source-access-control.json`],
  rootCause:'NavigationRail gives the actual NavigationItem target fit-content width and a20px margin; hit target and content pill share the same short footprint. Parent layout owns this policy; NavigationItem participates in its hit anatomy.',
  suggestedSolution:'Decouple the full-row interactive target from the content-hugging surface/indicator, while retaining the intended icon/label insets and current-state presentation.',
  acceptanceCriteria:['Clicks and taps in spare enabled destination row area select that row in LTR and RTL.','Content-hugging indicator remains content-sized, including hover/focus/current states.','Disabled rows never activate; keyboard per-item Tab and arrows remain unchanged.','Retain paired geometry/visual coverage during expansion and under 2x text.'],
  regressionRecommendations:['Replace the existing content-sized-unused-area oracle with a source-traceable full-width target contract when this adaptation is changed.','Use a short label without a wide badge and prove the test coordinate is outside the pill, inside the permitted row bounds.','Keep pointer and touch tests plus LTR/RTL controls.'],affectedComponents:['NavigationItem','NavigationRail']
 }
];
await writeFile(`${root}/findings.json`,JSON.stringify(findings,null,2));

const checklist=[
 ['Functional correctness','FAIL','NI-01/02/03 PASS for native defaults, controls/cancellation/links/forms; NI-05 custom keyboard failure; NI-11 unused row target failure. run-v1, corrected-v1, api-edges-v2, supplement-v1.'],
 ['Behavioral correctness','FAIL','NI-04 fresh pointer/keyboard entry, repeat-current, rapid actions and modal selection persistence PASS; NI-05 custom Space/Enter fails. WebKit focus assumption resolved with native control.'],
 ['Visual correctness','FAIL','NI-09 disabled forwarding div looks enabled. Native selected/hover/press/focus/theme states actually viewed. No baseline/Figma parity approval.'],
 ['Motion correctness','PASS','NI-10/12 sampled selection, expansion and80ms reverse all satisfy declared paired envelopes; normal/reduced three engines and standard Chromium; native contacts viewed; no exact source-video kinetics or subframe claim.'],
 ['Layout stability','UNVERIFIED','NI-07 fixed icons/pills and NI-10/12 paired geometry PASS; expanded2x wrapping/local scroll PASS. Complete extreme long-bar scrolling/reachability belongs to Bar owner and was not fully examined here (NI-08 partial).'],
 ['Accessibility','FAIL','NI-05 role/disabled/focus semantics fail; NI-11 target deviation. Native naming/current/disabled links, manual snapshots and scoped axe light/dark PASS; WebKit forced-color adjustment unavailable; physical AT unverified.'],
 ['Keyboard interaction','FAIL','Native Enter/Space, link Space, Tab/Shift+Tab exits and rail arrows PASS; custom function div Enter/Space and disabled Tab behavior fail. Native WebKit Option+Tab controls retained.'],
 ['Touch interaction','FAIL','Native item emulated taps PASS all engines at measured360px; spare expanded row tap fails all three (NI-11). Physical devices unverified.'],
 ['Responsive behavior','UNVERIFIED','320x480 bar,360x640 touch,960x720 desktop,2x220px expanded rail and resize executed; full extreme bar scroll/reachability not assigned a PASS. No exhaustive viewport/prop Cartesian product.'],
 ['Integration','FAIL','NI-05 compatible custom div mismatch. Native props/refs/hidden/fieldset, local scroll, nested Dialog→Drawer item/persistence, built Storybook/Next PASS. Parent components are separate audits.'],
 ['Theme compatibility','FAIL','Disabled forwarding div fails meaningful disabled presentation in material light. Material light/dark and forest dark RTL native states viewed; standard/expressive motion sampled. WebKit forced-color substitution remains UNVERIFIED (native control unsupported).'],
 ['RTL','FAIL','NI-11 full-row contract fails mirrored RTL hit case; native logical order/labels,2x wrapping and reduced motion geometry otherwise pass within executed scope.'],
 ['SSR and hydration','PASS','Production /navigation raw server HTML, Chromium JavaScript-disabled styled/current item and hydrated three-engine real selection/streamed destination; no Next hydration console error observed.'],
 ['RSC compatibility','PASS','Actual production Next RSC response is200 text/x-component with NavigationItem client references and streamed destination. Emitted item retains use client; interactive item intentionally client. No bare-Node-react-server oracle or full package validation claim.'],
 ['Browser compatibility','FAIL','Executed Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS arm64; same two confirmed findings in each. Other browser/OS/device combinations unverified.']
].map(([category,status,evidence])=>({category,status,evidence}));

const unverified=[
 'Figma nodes/parity and exact official native-video motion kinetics not assessed; not required by original task.',
 'Physical devices/keyboards and assistive-technology announcement output; touch was emulated.',
 'Real forced-color substitution in WebKit on this host (CSS.supports false and native auto/none control colors unchanged).',
 'Complete extreme long-bar scrolling/reachability and full parent modal/swipe catalog are owned by their independent parent auditors; this report does not approve them.',
 'Standard-motion full cross-browser matrix; standard was exercised in Chromium, expressive normal/reduced in all three.',
 'Subframe violations, exact video/event timestamp alignment and Figma/pixel parity; native extraction offsets are approximate.',
 'Global package/build/root suites, production tree-shaking/performance benchmarks and baseline comparisons/signoff not executed by this component agent.'
];
const summary={component:'NavigationItem',slug:'navigation-item',overallResult:'FAIL',reportedAt:recordedAt,commit:'7d51532e4ab8785c9ccca063079a47de7272f435',discoverySavedAt:timing.discoverySavedAt,firstUiCheckAt:timing.firstUiCheckAt,initialInventorySha256:createHash('sha256').update(initial).digest('hex'),browsers:run.browsers,checklist,findingsCount:findings.length,methodologyGaps:[
 'Existing rail test explicitly asserts unused row space must not activate; it encodes the documented adaptation and conflicts with current accessible official full-width target guidance.',
 'Existing custom-component coverage centers on native Next router anchors; non-native forwarding components and disabled semantics need a native/intrinsic/function control matrix. Scoped axe returned zero violations even when the custom div had no role.',
 'Initial boundary expanded precondition was invalid and one hit coordinate landed inside a wide badge pill. Original outcomes were retained; predeclared requirements were not relaxed.',
 'Mouse focus and Tab platform assumptions require actual native controls; WebKit keyboard-first control corrected the fixture attribution.',
 'One motion summary counted intermediate widths against220 rather than actual endpoints; corrected adequacy statistics preserve original raw samples and unchanged spatial rules.'
],unverified,imagesViewed,localOnlyDoNotPublish:[`${root}/source-local/`],publicSafeSourceMetadata:[`${root}/source-access-control.json`],commands:['source-access.mjs','save-inventory.mjs','run-v1.mjs','corrected-v1.mjs','motion-v1.mjs','native-frames-v1.mjs','supplement-v1.mjs','webkit-focus-control-v1.mjs','api-edges-v2.mjs'].map(name=>`asdf exec node ${root}/${name}`),sourceAccess:'Official exact component pages rendered via Chromium and pinned AndroidX fetched via direct HTTPS before library UI observation; primary W3C and Base UI docs accessed by web tool.',deduplication:['NAVITEM-F02 should consolidate with NavigationRail full-row target finding.','NAVITEM-F01 shares the native-component-identity assumption reported by parent in Button; this report proves NavigationItem only.'],browserCleanup:'All agent-created browser contexts/processes were closed by finally paths; shared services were not changed.',baselineSignoff:'UNVERIFIED; no baseline candidate generated or approved.'};
await writeFile(`${root}/summary.json`,JSON.stringify(summary,null,2));

const report=`# UI QA report — NavigationItem

Task / original requirements: independent full-catalog audit and backlog only. Original request and execution brief are in ../orchestration/. This agent owns NavigationItem and this directory only. No implementation, tests, thresholds or baselines were changed; no Issues/uploads/signoff were performed.

Component purpose and public contract: primary destination button/link shared by bar, rail and drawer; root value/defaultValue selection or router-owned item selected; native attributes/refs, disabled/cancelled input, label/icon/badge slots and per-item keyboard operation. Parent components have independent owners.

Commit/worktree: /Users/abriginets/react-md3e at 7d51532e4ab8785c9ccca063079a47de7272f435. Diagnostics coexist with other agents' work; their files were not edited. Reviewer: independent navigation-item subagent.

## UI Invariant Discovery — complete before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), mechanically saved **${timing.discoverySavedAt}**. First library UI check **${timing.firstUiCheckAt}**. SHA256 ${summary.initialInventorySha256}. It was saved before library observation and immediately reported to parent. The initial file remains unchanged/read-only. Its source-backed seven-category inventory and finite matrix are the contract used here.

Exposure: required navigation design document includes implementer verification/motion claims, encountered before discovery; explicitly recorded in initial inventory, never treated as an oracle. No existing UI outcomes/screenshots/traces or sibling reports were examined before discovery. Parent later disclosed the related Rail target and Bar overflow observations, after the inventory already contained NI-11; coordination timing is retained in amendments-v1.json. Component implementation and existing tests were read only after discovery for attribution/test-oracle audit.

| Discovery basis | Consulted source / derived contract / limitation |
|---|---|
| Official specification | Exact MD3 navigation-bar specs/guidelines, rail specs/accessibility, drawer specs rendered HTTP200 in Chromium before observation. AndroidX NavigationItem and vertical/drawer tokens at 0fb269260ea4c1e7b27b58500699ab07cefdca83 fetched HTTP200. Full-width expanded target vs content-hugging public adaptation conflict retained. No Figma access/parity. |
| Component purpose | Recognize current destination, activate an available destination once, preserve native links and keep labels understandable. Focus alone does not select. |
| Public contract | docs/components/navigation.md and public NavigationItem/family/types/exports at HEAD. Native button/link semantics; arbitrary compatible forwarding component; controlled/uncontrolled/router selection; cancellation; decorative icons/one semantic name; badge status; disableRipple/native props/refs. |
| Spatial relationships | Fixed24px glyphs inside targets;56x32 stacked pills and336x56 drawer pills at default width; indicators may elastically grow within targets; rail expansion must preserve parent/child containment and identity. Long text may wrap or intentionally scroll. |
| Expected interactions | Actual pointer/keyboard/tap, fresh entry, Tab exits, rail arrows, disabled/native-fieldset controls, native links/modifiers/downloads, repeated/cancelled/rapid input, nested modal composition. |
| General UI quality | Primary W3C focus-visible and Base UI non-native Button guidance; official rail2x text guidance. Accessible naming/current state, visible focus/readability, themes/RTL and no hydration errors. |

Exact official URLs/revision/access metadata are in [source-access-control.json](source-access-control.json). Wholesale third-party source text is retained **local-only** under source-local/; do not publish that directory. The six bases, anatomy/state/input map, counterexamples, per-ID sources/exceptions/evidence criteria and planned scenarios are all preserved in initial-inventory.md. All seven categories apply: geometry NI-07/11; layout NI-08; motion NI-10/12; visual NI-06/09; state NI-01; interaction NI-02–05; integration NI-13–15.

Predeclared numeric tolerances:0.5 CSSpx for numerical rounding of dimensions/containment, not for visible content loss. Paired actual rectangles,≥2 samples per rule, no truncation, monotonic timestamps and≤100ms rAF gap. Normal motion additionally requires real intermediate poses/native frames; reduced motion need not interpolate. No global overshoot prohibition: indicator may overshoot inside target; rail's free edge may overshoot while its item/icon remain inside the parent. Exact source kinetics/Figma/pixel parity are outside these claims.

## Inventory amendments (initial version preserved)

${amendments.map((a,i)=>`${i+1}. **${a.recordedAt}, ${a.ids.join('/')}**, ${a.timing}. ${a.trigger} ${a.correction} ${a.rationale} Affected rerun: ${a.rerun}`).join('\n\n')}

## Execution and invariant results

Actual engines on macOS arm64: Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox used isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-navigation-item for its spawned app-data lookup. Browsers/loopback ran with authorized escalation. Node26.13.1 through asdf exec. Built Storybook6106, built-public-package Vite consumer6206, production Next3100/navigation. No global build/test/clean command was run.

Main scenarios used immutable harness-v1 with verified navigation-item-v1 marker, measured viewport and no Vite error overlay; API edge harness-v2 has a distinct verified marker. CSS viewport sizes960x720,320x480,360x640 touch,640x560 motion. Themes: material light/dark and forest dark RTL; expressive normal/reduced in all engines, standard normal in Chromium. Inputs were real Playwright keyboard/mouse/emulated touchscreen. Native controls compared hidden, native button/fieldset/legend, links/Space, forced-color substitution and WebKit focus behavior.

Commands/raw outcomes: [run-v1-results.json](run-v1-results.json) retains150 rows, including3 confirmed function-div failures and3 invalid expanded-fixture failures. [corrected-v1-results.json](corrected-v1-results.json) retains corrected boundary PASS and desktop target/disabled semantics failures. [supplement-v1-results.json](supplement-v1-results.json) retains touch target failures and the original WebKit focus-assumption failure. [webkit-focus-control-v1-results.json](webkit-focus-control-v1-results.json) resolves that assumption using actual keyboard entry/native pointer controls. [api-edges-v2-results.json](api-edges-v2-results.json) passes named icon-only, empty initial selection, disabled-link real input and router-selected ownership in all three engines. No failed attempt was deleted or reclassified without source/control evidence.

| Invariant / version | Status | Expected vs actual / scope and evidence | Adequacy / anomaly |
|---|---|---|---|
| NI-01 v1 | PASS | New selection once, repeat-current no repeat event, selectedIcon follows, frozen controlled value unchanged, router selected stays consumer-owned and empty initial selection respected. run-v1/API-v2. | Selection root's exhaustive lifecycle audited by parent owners. |
| NI-02 v1 | PASS | Item preventDefault, root false/native prevent cancel both link route and selection; normal Enter/router links, target blank, modified click and downloads preserve native behavior and original-page current. run-v1/corrected-v1. | Physical keyboard modifier variants beyond executed Meta not claimed. |
| NI-03 v1 | FAIL | Native default type=button/no submit, disabled fieldset/legend comparison and disabled link click/Enter/Tab pass. Custom disabled forwarding div stays Tab-focusable and lacks disabled semantics. | NAVITEM-F01; raw fieldset/native controls retained. |
| NI-04 v1 | PASS | Fresh pointer-first and keyboard-first rails: arrows skip disabled/wrap, Home/End focus without selection, Shift+Tab exits; each native enabled item is a Tab stop. | WebKit Option+Tab/platform controls retained; custom component failure tracked NI-05. |
| NI-05 v1 | FAIL | Intrinsic div keyboard/role works; function div has no role and0 key changes, pointer works. Disabled function remains tabIndex0/no aria-disabled/normal color. Ref/title/data/hidden native controls work. | Confirmed NAVITEM-F01 across all engines; axe alone reports0. |
| NI-06 v1 | PASS | Label overrides children, one semantic name, decorative SVG ignored, badge adds7 unread, named icon-only and aria-current semantics verified. | Consumer-authored arbitrary interactive slots excluded by contract. |
| NI-07 v1 | PASS | Actual native icon24x24, stacked pill56x32, drawer pill336x56; shared geometry summary and selection samples. | geometry-summary.json, run-v1 and motion actual bounds; authored custom SVG sizes excluded. |
| NI-08 v1 + precondition correction | UNVERIFIED | Expanded220px rail at2x labelLarge28px wraps without local text clipping; real scrolling reaches localized final destination in all engines. Long320px bar image/geometry collected. | Extreme bar scrolling/reachability not fully examined by Item owner; Bar owner has separate layout audit. No claim of complete bar boundary usability. |
| NI-09 v1 | FAIL | Native hover.08/held disableRipple press.10 and persistent focus visible; material/forest dark RTL viewed; disabled custom forwarding div appears enabled. | NAVITEM-F01. Chromium/Firefox forced-color native substitution verified; WebKit unsupported, UNVERIFIED. |
| NI-10 v1 | PASS | Selection actual target fixed within.5px, glyph24px, elastic indicator contained; sampled normal/reduced states and native frames reviewed. | motion-v1-results/motion-adequacy; no exact focus-pulse/source-video/subframe parity claim. |
| NI-11 v1 + discriminating point | FAIL | Short Account target116.8px leaves inactive spare row in about197.7px intrinsic host; point25px from logical end is outside target, hits DIV, Home unchanged; pill selects. LTR/RTL desktop and touch controls. | Confirmed documented specification deviation NAVITEM-F02; consolidate with Rail. |
| NI-12 v1 | PASS | Expansion/reverse preserves item/icon containment,24px icons, DOM identity/current; normal intermediate widths observed; reduced exactly2 distinct poses. Keyboard-acquired focus persists. | All paired spatial assertions adequate, WebKit control corrected invalid pointer-focus assumption. |
| NI-13 v1 | PASS | Short hidden/scroll parent arrows scroll nav only; nested Dialog→Drawer item hit/selection works, current survives unmount/reopen. | Parent modal/swipe exhaustive audit not repeated. |
| NI-14 v1 | PASS | Built Storybook input and production Next server composition/streamed item hydrate/respond in3 engines; no Next console errors. NoJS SSR geometry/current,200 text/x-component client references/streamed marker and emitted use client verified. | Actual Next boundary evidence; no standalone mixed-barrel react-server or general bundler inference. |
| NI-15 v1 | FAIL | Same declared native contracts, correct touch viewport/marker and relevant visuals exercised in all3 engines; same two confirmed findings recur. | Other platforms/physical devices and unexecuted combinations remain unverified. |

### Motion spatial evidence

[motion-v1-results.json](motion-v1-results.json), [motion-adequacy.json](motion-adequacy.json) and21 raw phase recordings under artifacts/ retain actual paired rectangles. Every selection/expansion/80ms reverse recording is nontruncated; every rule has paired coverage; no sampled violations. Max observed rAF gap48.8ms, below the predeclared100ms limit. Per-record counts and intermediate poses:

| Case | Selection frames / distinct widths / strictly intermediate samples | Expansion frames / distinct widths / intermediate samples | Max phase gap |
|---|---|---|---|
${motion.map(c=>`| ${c.slug} | ${c.phases.selection.frames} / ${c.phases.selection.distinctWidthPoses} / ${c.phases.selection.strictBetweenEndpointSamples} | ${c.phases.expansion.frames} / ${c.phases.expansion.distinctWidthPoses} / ${c.phases.expansion.strictBetweenEndpointSamples} | ${Math.max(...Object.values(c.phases).map(p=>p.maxFrameGapMs)).toFixed(1)}ms |`).join('\n')}

Normal native contacts show actual changing indicator widths and parent item/label positions with unscaled glyphs. Reduced sampled poses change immediately; no interpolation requirement imposed. Native contact extraction uses approximate wall-time offsets, and first-frame recording onset differs between engines; these are visual sequence checks, not event-synchronized trajectory comparisons. No clock fixture was used. No gaps require a missing-sample qualification. Raw videos are retained under artifacts/videos/. No subframe certainty or every-pixel clipping claim is made from rectangles alone; native frames/hit tests and images were inspected too.

## Anomalies and investigation beyond assertions

- **A1 / NI-05/03/09 — confirmed defect NAVITEM-F01.** Correctly forwarding div vs intrinsic div/native forwarding button controls isolate component identity inference. Actual role/tab/key/event/pointer/disabled/color logs and Base UI mismatch warnings agree in all3 engines. Competing consumer-ref omission explanation is rejected by actual refs=DIV and native props forwarding. Axe0 did not catch missing role. No fix performed; independent re-verification required.
- **A2 / NI-11 — confirmed documented specification deviation NAVITEM-F02.** Accessible official full-row guidance conflicts with content-hugging public adaptation. Initial wide-badge coordinate was not discriminating; retained, followed by short Account point proven outside target and inside rail interior. Mouse/touch, LTR/RTL, pill control isolate hit anatomy. This is not attributed to an accidental regression. Parent will consolidate with Rail.
- **A3 / NI-08 — closed fixture artifact.** The first boundary helper overwrote expanded=true with false; actual96px rail and hidden inline label falsified the fixture precondition. Explicit expanded URL plus220px/28px verification reran all engines. Text now wraps locally, and actual scrolling activates the final destination. Original failure/image remain.
- **A4 / NI-10/09 — intended transition, source-supported.** Early screenshots showed an outgoing Home indicator alongside the new current route and a hover pill. Motion contract explicitly permits indicator opacity fade/state layers. Native sequences plus settled650ms sample show exactly one opacity1 current indicator in all engines. No persistent second current route was observed.
- **A5 / NI-12 — closed summary-metadata artifact.** Reduced expansion originally reported many “intermediate” samples because a summary used220px rather than constrained host endpoint197.7px. Raw paired samples show exactly2 distinct reduced poses; endpoint-aware motion-adequacy preserves raw data/unchanged spatial rules. Normal still has26–60 distinct parent width poses. No reduced-animation defect.
- **A6 / NI-12 — closed platform/fixture focus artifact.** WebKit pointer toggle did not establish keyboard focus; equivalent bare native button also leaves BODY focused. Keyboard sequence home→saved→account→expand, Space, Option+Shift+Tab yields Account before and after expansion. Retained original failure; no product attribution.
- **A7 / NI-09 — environment verification limit.** WebKit forced-colors media matches but CSS.supports forced-color-adjust is false and native auto/none colors both remain authored red/green. Chromium/Firefox substitute native auto colors. WebKit real high-contrast adjustment remains UNVERIFIED; matching media is not treated as proof.

Outside assertions, reviewed native glyph/text readability, current/disabled layers, large-text wrapping, badge/icon/label alignment, focus and AX snapshots, mouse hit targets, scroll offsets, nested modal layering, source/static CSS/module boundaries and console. No additional unexplained deviation is silently treated as PASS. The observed extreme Bar overflow is retained as parent-owner scope/verification limit rather than a duplicate Item defect.

## Component checklist

| Category | Status | Evidence / rationale / limits |
|---|---|---|
${checklist.map(c=>`| ${c.category} | ${c.status} | ${c.evidence} |`).join('\n')}

Native form reset/cancelled-reset is NOT APPLICABLE: NavigationItem is a type=button/link destination, without native form value/defaultValue participation. Navigation root's defaultValue describes destination selection, not an HTML form-control default. Native fieldset/type/legend interoperation was still executed. No baseline candidate was generated or approved; baseline human review/signoff is UNVERIFIED and outside this audit. No Figma parity claim.

## Findings and handoff

Overall **FAIL**. Numeric findingsCount **2**: NAVITEM-F01 high/P1 accessibility; NAVITEM-F02 medium/P2 specification deviation. Complete reproduction/expected/actual/environment/root cause/evidence/source/acceptance/regression fields are in [findings.json](findings.json). Parent should merge F02 with Rail and assess the reported Button component-identity mechanism for deduplication; this agent independently proves NavigationItem only. No product fixes or post-fix QA occurred; affected checks require independent rerun against the retained contract after fixes.

Test audit: existing rail browser test “content-sized targets ignore the unused row space” explicitly enforces the adaptation and does not prove official conformance. Existing navigation tests cover native Next/router anchors but omit intrinsic/function non-native equivalence and disabled semantics; actual keyboard/AX controls are necessary. Assertions that merely focus an item cannot establish fresh pointer-first entry. No product tests/requirements registry were edited.

Images actually opened through vision tooling (contact sheets include scaled originals; raw source images remain available):

${imagesViewed.map(p=>`- ${p}`).join('\n')}

Remaining UNVERIFIED checks: ${unverified.join(' ')} All agent-created browsers/commands were closed; shared services, tests, baselines and sibling directories were not modified.
`;
await writeFile(`${root}/report.md`,report);
console.log(JSON.stringify({writtenAt:recordedAt,findingsCount:findings.length,checklistRows:checklist.length,imagesViewed:imagesViewed.length,discoveryBeforeUi:timing.discoverySavedAt<timing.firstUiCheckAt}));
