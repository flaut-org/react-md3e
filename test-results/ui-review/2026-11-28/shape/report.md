# UI QA report — Shape

Task / original requirements: Independent component audit and backlog only, as retained in [original request](../orchestration/original-user-request.md) and [agent brief](../orchestration/agent-brief.md). No fixes, baselines or GitHub writes.
Component purpose and public contract in scope: Decorative MD3 Expressive silhouettes, named aggregate illustrations, clipped image/SVG children, in-place CSS morphs, native div props/ref, static server-compatible component. Shape only; other composition owners are exercised as integration.
Commit/worktree: 7d51532e4ab8785c9ccca063079a47de7272f435; only unrelated untracked .github/ISSUE_TEMPLATE/ visible. All owned diagnostics remain under this directory. Reviewer: independent /root/qa_shape.

Overall: **FAIL** — one confirmed medium defect (native hidden ignored), one low optional guidance proposal. Zero axe violations is not overall approval.

## UI Invariant Discovery — complete before testing

Immutable v1: [initial-inventory.md](initial-inventory.md), actual save 2026-11-28T21:25:52.795Z; first UI 2026-11-28T21:28:25.482Z. The initial document's handwritten header time21:25:30Z is approximate; filesystem save21:25:52.795Z is retained here. This precedes all UI checks. The report template was copied before testing. No existing component test results, screenshots/traces or implementation source were inspected before discovery. Required public docs included implementer verification claims, explicitly recorded as exposure and not used as oracles.

The retained initial inventory contains the complete six-basis sources/access table, seven-category anatomy/state/input map, all12 invariant entries with scenarios/expectations/exceptions/rationale/method/checklist mappings, counterexamples, tolerances and finite scenario plan. Expectations derive from official AndroidX naming/normalized geometry, the public web contract, decorative/image purpose, child/root/sibling spatial relationships, consumer input ownership and WCAG/HTML contracts. Existing behavior/baselines do not define correctness.

Initial IDs: geometry SH-G1/G2; layout SH-L1; motion SH-M1/M2; visual SH-V1/V2; state SH-S1; interaction SH-I1/I2; integration SH-N1/N2. All categories apply; Shape owns contour motion, while parent overlay trajectories and interactive controls are separately owned.

Predeclared tolerances:0.5 CSS px for sizes/paired root-image/sibling alignment; minimum6 paired samples and maximum50 ms rAF gap, nontruncated. Morph surface/root stays fixed; image covers root. Expressive contour overshoot is permitted; no generic monotonic-polygon rule. Normal motion requires visibly intermediate native poses, not just changing computed clip strings. Static/reduced motion requires no continuing transition. Exact Figma/pinned Android raster parity had no resolved oracle and remains unverified.

### Inventory amendments

| Revision/time | IDs | Timing/trigger | Correction/source | Preserved evidence / rerun |
|---|---|---|---|---|
| A1,21:30Z | SH-G1/V2/N1 | After first observations; source access retry | Direct HTTPS curl accessed exact AndroidX commit89d9aa6 after web-cache misses. Source states normalized RoundedPolygons and confirms catalog. No tolerance changed; no independent raster parity inferred. | raw/MaterialShapes-89d9aa6.kt; provenance accessed, raster claim still unverified. |
| A2,21:32Z | SH-I2 | After WebKit Tab/click focus observation; saved before focused controls | HTML6.6.2 permits platform sequential/click focus policies. External control focus retention is conditional on native-equivalent behavior. Shape must not steal focus. | raw/amendments-pre-controls.md; original webkit.json retained. Native bare controls Tab/click→body; Alt+Tab→next. Harness Alt+Tab→rapid. |
| A3,21:32Z | SH-N1 | Nested overlay focus differs in WebKit | Scope only Shape image/geometry/theme integration; parent focus restoration is separately owned. | WebKit focusAfter nested-trigger vs other engines open-dialog. Routed, unconfirmed, no parent defect asserted. |
| A4,21:34Z | SH-S1 | DOM ARIA snapshot retained inert and nested SVG nodes | Chromium CDP discriminates actual native tree: inert correctly ignored; raw SVG remains unnamed image in named aggregate. Same SVG in bare role=img reproduces; explicit aria-hidden hides it. ARIA1.2 img children presentational. | raw/ax-control.json, svg-ax-control.json; actual AT impact remains unverified; optional proposalSH-F02. No criterion relaxed. |

## Execution and invariant results

Node26.13.1 / Playwright1.64.1 / macOS arm64. Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox launched with per-agent CFFIXED_USER_HOME only; no launch failure in this run. Main matrix1000×900, normal/reduced motion, material-light and forest-dark RTL. Chromium supplementary320×700 mobile/touch, text200%,1000px resize,17 color pairs,3 brands×2 schemes,forced colors; Next production and built Storybook. All screenshots are current diagnostic captures, not approved baselines.

Commands: asdf exec node audit-v1.ts; supplement-v2.ts; native-review.ts; ax-control.ts; svg-ax-control.ts (paths relative here). All completed exit0; raw logs and JSON retained. Loopback/browser commands were explicitly authorized and escalated as prescribed. Direct curl retrieved the pinned official source. No global build/test/formatter/baseline command executed. Native-review used the installed Playwright ffmpeg decoder to extract actual recorded video frames, not simulated contour drawings. One apply_patch formatting attempt failed before any UI action and was corrected; no product/test failure was discarded. One shell source search glob found no matching path; it was replaced by scoped existing paths.

Harness consumers import the **built public package**, never component source; v1/v2 unique module files and data-harness-version markers verified. The v2 harness adds only a diagnostic color setter. No stale-module failure occurred. Mobile viewport meta and actual innerWidth/clientWidth320 verified.

| ID/v1(+amendments) | Status | Expected vs observed / evidence | Limits |
|---|---|---|---|
| SH-G1 | PASS | All 35 public names,70 morph/static samples; defaults cookie9Sided80,small40,large120 in every engine; rounded-square/distinct silhouettes viewed. raw/{engine}.json and3 catalog images. | Official naming/proportion review, not exact independent raster parity. |
| SH-G2 | PASS | Direct image120×120 covers root with object-fit:cover; paired rect deltas0 during morph. SVG48×48 in120root. Custom24×24/160×80 rendered as declared; clipping viewed. | Direct child only; essential/interactive child content not supported by contract. |
| SH-L1 | PASS | All6 paired rAF recordings0 spatial violations; image/root/sibling fixed during contour transition. Responsive128→180;320page no overflow; intentional96px-parent clipping viewed. | Parent resize changes allowed; no global motion claim outside sampled windows. Hidden failure separately SH-I1. |
| SH-M1 | PASS |32/61/31distinct normal clip poses plus native actual intermediate frames in all 3 engines; stable root/image/sibling; final rapid flower. native-*-contact.png and raw motion. | Circle→heart and rapid final-target scope; not all catalog pair trajectories or velocity preservation. |
| SH-M2 | PASS | Reduced modes2 clip states (before/after),0 running transitions; static mask opt-out0 animations. Reduced screenshots viewed all 3. | No claim about subframe timing beyond recorded/native evidence. |
| SH-V1 | PASS | Theme foreground/fill role samples,3 brands×2 schemes Chromium, forestdarkRTL all 3; forcedcolorsCanvasText/Canvas visible. RTL clip unchanged. | Other forcedcolor/browser combinations unexecuted; no Figma parity. |
| SH-V2 | PASS |35 morph/static silhouette pairs viewed in each engine, larger Storybook/Next catalog viewed; no unexplained missing/blank/spiky endpoint observed. | Full exact AndroidX raster equivalence UNVERIFIED. |
| SH-S1 | UNVERIFIED | Decorative hidden semantics, correct named wrappers, label removal and empty-alt image exclusion work; six axe scans0violations. Raw SVG nested image/nativeAX behavior needs AT confirmation (SH-F02). | Native hidden exposure is confirmed separately SH-F01; full single-image SVG claim not signed off. |
| SH-I1 | FAIL | ref/style/title/data/class/click forwarded; hidden=true remains visible80×80/grid/hit-testable all 3. Bare div hidden none0×0; removing class restores hidden. ChromiumAX exposed hidden image. | SH-F01; inert behavior correct in actual ChromiumAX despite misleading DOMsnapshot. |
| SH-I2(+A2) | PASS | Enter once→heart,consumer counts1; rapid→flower/count2; no Shape focus theft. WebKit native focus policy baseline matches. Touch tap counts/targets correct. | Physical input/AT not tested; overlay restoration not independently owned. |
| SH-N1 | FAIL | BuiltStorybook35 gallery plusMorphing; nestedDialog/Popover shapes visible,named,themed3engines; no harness console/page errors. Native hidden integration fails. | NestedWebKit restoration unresolved/routed; no parent approval inferred. |
| SH-N2 | UNVERIFIED | ProductionNext200,noJS42 Shapes/35 catalog,viewedstyledimage;hydrated42,noconsoleerrors. NodeShape module has jsx-runtime+compiledclass,nohook/clientdirective. | Full streaming/transitivepackagevalidation not executed. |

### Motion spatial evidence

| Engine/mode | Paired frames | Distinct clip values | Max rAF gap | Spatial violations | Sampling |
|---|---:|---:|---:|---:|---|
| chromium no-preference | 75 | 32 | 17.3ms | 0 | PASS |
| chromium reduce | 75 | 2 | 18.9ms | 0 | PASS |
| firefox no-preference | 146 | 61 | 18.0ms | 0 | PASS |
| firefox reduce | 147 | 2 | 11.0ms | 0 | PASS |
| webkit no-preference | 75 | 31 | 33.0ms | 0 | PASS |
| webkit reduce | 75 | 2 | 35.0ms | 0 | PASS |

All rules had samples for paired root/image/neighbor/parent rectangles, no missing target pairs, no truncation. Width/height120, fixed pre-action x/y, image-relative x/y/width/height0, fixed sibling x/y and containment all satisfied with0.5px predeclared tolerance. No violating frame/interval exists in the retained recordings. Continuous clips supplement geometry; they do not substitute for native visual interpolation.

Native videos retained; all45 extracted frames/engine (first1.8s at25 fps) viewed as3 contacts. Startup blank frames and the later interpolated round→softheart→settledheart are visible. Chromium intermediate frames17–22,Firefox24–28,WebKit28–32 differ from endpoints. Native source frames crop a150×170region around the unchanged120px shape; source WebM and decode logs retained. This is frame-level evidence without subframe certainty; all-scenario/whole-video interpolation is not claimed. Reduced mid images show immediate selected heart with recorder0 runninganimations.

## Anomalies and investigation beyond assertions

**SH-A01 / SH-I1 / confirmed defectSH-F01.** Hidden Shape visibly paints while native control does not. Competing explanations: wrong forwarded prop, consumer display override, user-agent rule, or generated styles. DOM confirms hidden=true and noinline style, threeengines reproduce, same barediv hides, removeonlygeneratedclass restores hiding. Source rule display:inline-grid and matching stylesheet isolate cause. Named hidden image is not ignored in ChromiumAX; hidden barediv is ignored:notRendered. Existingaxe0violations does not detect acceptednativevisibility failure. Affected functional/visual/layout/accessibility/integration/browser claims FAIL. Nofixes performed; re-verification remains pending.

**SH-A02 / SH-I2 / intended platform variation.** WebKit ordinaryTab leaves body and nativebuttonmouseclick does not focus. Barecontrols reproduce; Alt+Tab reaches bare nextbutton and harness rapid. HTML6.6.2 supports thispolicy. Initial evidence retained and A2 recorded before control. Shape keyboard claim passes native-equivalent scope.

**SH-A03 / SH-N1 / unconfirmed external-owner integration observation.** After openingDialog thennestedPopover with mouse, waiting700 ms, Escape,wait500 ms,Escape,wait500 ms, WebKit activeElement nested-trigger; Chromium/Firefox open-dialog. Nativecontrol policy differs; dialogaccepted-close return protocol/composition/timing not isolated here. Shape geometry/name/theme appear correct. Raw focus snapshots/video retained and parent informed. Parentowner restoration claim UNVERIFIED; not aShape bugfinding. Nextcheck belongs dedicatedPopover/Dialog auditors using nativeandaccepted-close controls.

**SH-A04 / SH-S1 / unconfirmed AT outcome, proposalSH-F02.** DOMsnapshot shows inert image and unnamednestedSVG. ChromiumCDP marks inert wrapper ignored:inertElement, matchingbareinertcontrol; DOMsnapshot-only inference closed as artifact. SVG child is actually unnamedimage in ChromiumAX, also bare role=img; explicit aria-hidden on decorativeSVG hideschild. ARIA1.2 recommends presentational descendants. The browser mapping and optionaldocumentedmitigation are evidenced, but audibleduplication/ATuserimpact not established. Full single-image SVG claim remains UNVERIFIED. No automaticchildhiding isrecommended for meaningful/focusablegraphics.

Outside assertions reviewed: all 35pair contours, imagecropedges and directSVGscale, text/control layout at320/200%, theme/forcedcolors, parentclipping, actualrectangles/focus/events/hittesting, six axeoutputs and nativeAX. No other unexplained Shape deviation observed. No performance defect inferred from developmentVite rootimports.

## Component checklist

| Category | Status | Invariants / evidence / limitation |
|---|---|---|
| Functional correctness | FAIL | SH-I1/SH-F01: hidden visibility fails all engines. Catalog/default/sizes, child layout, label updates, ref/title/data/style and click forwarding passed executed cases. |
| Behavioral correctness | PASS | SH-I2, SH-M1/M2: keyboard Enter, mouse, rapid retarget latest value, opt-out/reduced behavior; Shape has no focus or form state. Overlay restoration is separately unresolved under Integration. |
| Visual correctness | FAIL | SH-F01 paints hidden Shape. All 35 morph/static pairs viewed on three engines; native interpolation/imagery/theme/RTL/forced-color images viewed. Exact AndroidX raster/Figma parity unverified. |
| Motion correctness | PASS | SH-M1/M2: actual native intermediate contour poses viewed in three native-video contacts; all6 paired spatial recordings adequate; reduced motion had exactly before/after clips and zero running transitions. Scope circle→heart plus final rapid targets, not all 1190 directed distinct pairs or velocity preservation. |
| Layout stability | FAIL | SH-F01 reserves space despite hidden=true. SH-L1 in-place morph: zero spatial violations, paired image/root/sibling geometry, no truncation. Constrained parent clipping was intentional. |
| Accessibility | FAIL | SH-F01 exposes hidden named illustration in actual Chromium AX tree. Six axe scans zero violations; names/decorative state/inert verified. SH-S1 raw SVG aggregate/AT claim unverified, proposal SH-F02. |
| Keyboard interaction | PASS | Enter activates external change once; focus remains change; Shape absent passive navigation. Chromium/Firefox Tab→rapid. WebKit Alt+Tab→rapid matches native controls; ordinary Tab/click native policy retained. |
| Touch interaction | PASS | Chromium 320×700 isMobile/hasTouch, actual CSS viewport320 verified; taps change/rapid yield counts1/2 and heart/flower. Physical devices unverified. |
| Responsive behavior | PASS | SH-G1/G2/L1: 40/80/120 default sizes,24×24 and160×80 custom, 320px text200% plus resize1000; responsive Shape128px→180px and page scrollWidth320. |
| Integration | FAIL | SH-F01 native hidden integration. Built Storybook, constrained/scrolling/transformed parents, named Shape within nested Dialog/Popover visible in all engines. Overlay final-focus difference in WebKit remains UNVERIFIED and routed to owners. |
| Theme compatibility | PASS | 17 named pairs sampled Chromium; material/forest/expressive light/dark checked there. Material light/forest dark tested all engines; Chromium forced colors CanvasText/Canvas visible. Untested combinations remain outside scope. |
| RTL | PASS | All 3 forest-dark RTL screenshots viewed; Chromium LTR/RTL clip strings identical. Flow reverses through native dir; silhouettes remain unmirrored. |
| SSR and hydration | PASS | Production Next /surfaces HTTP200, noJS42 Shapes/35 static catalog, styled image viewed; hydrated42 Shapes no console/page errors. Chromium only; full streaming not claimed. |
| RSC compatibility | UNVERIFIED | Built node Shape component/style graph inspected: jsx-runtime + class string, no client directive/hooks; production server rendering succeeds. Full streaming and exhaustive transitive artifact validation were not executed. |
| Browser compatibility | FAIL | All finite matrix cases ran Chromium156.0.8078.4/Firefox157.0/WebKit27.2; SH-F01 reproduces in each. This is macOS engine coverage, not physical Safari/iOS or other OS coverage. |

## Findings and handoff

SH-F01 medium/P2 confirmed bug: hiddenvisibility overridden; reproduction/source/control/evidence/acceptance criteria in [findings.json](findings.json). Most useful issue evidence: [native hidden control](images/hidden-native-control.png), full3browsercatalogs and raw/supplement-v2.json + raw/ax-control.json. Root may consolidate this mechanism with independently confirmed components.

SH-F02 low/P3 proposal: contextual guidance for decorativeSVGchildren of namedaggregate; nativebarecomparison and ARIAreference retained. RawAX does not establish anATdefect. No visual screenshot isnecessary for this semanticguidance proposal.

No component, test, threshold, baseline or implementation documentation changes. No fixes or independentfixreverification yet, per originalaudit-only scope. No approvals, candidatebaselinegeneration or GitHubwrites performed. Humanbaselinecomparison/signoff **UNVERIFIED**, no route/identity/reviewURL claimed.

### Existing-test audit / methodology gaps

- Existing Shape motion tests slow CSS to2s and pause/finish transitions. Those checks are useful interpolation probes but do not satisfy the current workflow requirement for unchanged real-clock intermediate/native-frame evidence or shared paired spatial/cadence checks.
- Existing Shape tests do not test ordinary hidden rendering/hit semantics against bare HTML; checking forwarded attribute presence would miss SH-F01.
- Playwright ariaSnapshot included inert nodes that Chromium CDP correctly marks ignored:inertElement. DOM-derived ARIA snapshots alone are not authoritative native accessibility exclusion evidence.
- Named SVG aggregate exposure needs actual AT confirmation; AX descendants alone cannot establish audible duplication.

The examined files were shape.browser.spec.ts,shape-morph.browser.spec.ts,shape.types.tsx plus scopedserver/packagechecks. Their existing outcomes were not run or used as correctnessoracles. UIregistry currently has noShape-specificseedrequirement; SHlocalIDsretain traceability. Futurefixregression should registernativehiddenrequirement and useinvariant-source contract above.

### Images actually opened with vision tooling

- [chromium-no-preference-catalog.png](images/chromium-no-preference-catalog.png)
- [chromium-no-preference-motion-mid.png](images/chromium-no-preference-motion-mid.png)
- [firefox-no-preference-catalog.png](images/firefox-no-preference-catalog.png)
- [webkit-no-preference-catalog.png](images/webkit-no-preference-catalog.png)
- [chromium-no-preference-dark-rtl.png](images/chromium-no-preference-dark-rtl.png)
- [chromium-no-preference-nested.png](images/chromium-no-preference-nested.png)
- [firefox-no-preference-motion-mid.png](images/firefox-no-preference-motion-mid.png)
- [webkit-no-preference-motion-mid.png](images/webkit-no-preference-motion-mid.png)
- [chromium-reduce-motion-mid.png](images/chromium-reduce-motion-mid.png)
- [hidden-native-control.png](images/hidden-native-control.png)
- [chromium-forced-colors.png](images/chromium-forced-colors.png)
- [touch-compact.png](images/touch-compact.png)
- [storybook-gallery.png](images/storybook-gallery.png)
- [storybook-morphing.png](images/storybook-morphing.png)
- [next-nojs-catalog.png](images/next-nojs-catalog.png)
- [compact-large-text.png](images/compact-large-text.png)
- [native-chromium-contact.png](images/native-chromium-contact.png)
- [native-firefox-contact.png](images/native-firefox-contact.png)
- [native-webkit-contact.png](images/native-webkit-contact.png)
- [firefox-reduce-motion-mid.png](images/firefox-reduce-motion-mid.png)
- [webkit-reduce-motion-mid.png](images/webkit-reduce-motion-mid.png)
- [chromium-no-preference-motion-end.png](images/chromium-no-preference-motion-end.png)
- [firefox-no-preference-dark-rtl.png](images/firefox-no-preference-dark-rtl.png)
- [webkit-no-preference-dark-rtl.png](images/webkit-no-preference-dark-rtl.png)
- [firefox-no-preference-nested.png](images/firefox-no-preference-nested.png)
- [webkit-no-preference-nested.png](images/webkit-no-preference-nested.png)

All other captures and individual extracted PNGs remain raw artifacts; only the listedimages/contactsheettiles are claimed visuallyreviewed.

### Accessible references

- [AndroidMaterialShapes reference](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes), accessed2026-11-28; officialcatalog names.
- [PinnedAndroidXMaterialShapes source](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt), retrieveddirectHTTPS; normalizedcontours. Localfullsource isresearchonly, notissueattachment.
- [CSSShapes interpolation](https://drafts.csswg.org/css-shapes-1/#interpolation-of-basic-shapes), editor'sdraft2026-11-16; compatiblepolygon interpolation.
- [WCAG2.2non-text content](https://www.w3.org/TR/WCAG22/#non-text-content), recommendation2024-12-12; meaningful/decorative imagepurpose.
- [HTMLhidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute) and [focus](https://html.spec.whatwg.org/multipage/interaction.html#focus), standard2026-11-27; nativevisibility/focuspolicies.
- [ARIA1.2img](https://www.w3.org/TR/wai-aria-1.2/#img), recommendation2023-06-06; namedaggregate/presentationalchildren.
- Publicdocs/types/catalog at reviewedHEAD, AGENTS/README/architecture and UIworkflow/template/customagent/sharedmotion/spatialutilities read.

Remaining unverified: Exact independent AndroidX raster/curve parity and unavailable Figma parity. Pinned source definitions were accessed, but not recompiled/rasterized independently. Raw decorative SVG child retains an unnamed Chromium AX image node, also in bare control; actual AT announcement impact unresolved (SH-F02). WebKit nested overlay final-focus observation retained/routed to parent; not attributed to Shape. Full streaming, exhaustive server graph/package validation and production bundle/tree-shaking performance. Physical touch/assistive technology, non-macOS platforms, every directed catalog morph pair, velocity-preserving retargeting, forced colors outside Chromium, and unexecuted theme/browser combinations. Official overview image was still showing a blurred lazy-loading preview in the section capture, and some overview video requests were aborted; no exact official media-frame parity is claimed. Official article text and the rendered morph-guidance phone illustration were accessible and inspected.


## Final source-access amendment A5 — 2026-11-28T21:38:28.844Z

The exact official [Shape overview](https://m3.material.io/styles/shape/overview-principles) and [Shape morph](https://m3.material.io/styles/shape/shape-morph) pages rendered successfully in Chromium, both HTTP 200. Visible article text was5,715 and1,943 characters respectively; it was read and the rendered sections were actually viewed. The earlier JavaScript-only web-extractor response was a tool limitation, not evidence that these official articles were unavailable. Initial discovery remains unchanged and retained.

The overview confirms35 decorative silhouettes and supports imagery cropping and noninteractive visual use. Its restraint/clarity guidance agrees with the initial decorative-purpose and no-essential-text constraints. Morph guidance describes compatible shape transitions with expressive motion as the default and standard motion as an option; this agrees with the chosen native contour checks and allowed expressive movement. It currently offers no official web implementation, so this React/CSS component remains an explicitly independent web adaptation. No new dimension, forbidden trajectory or conflicting criterion was found; the retained product checks therefore did not need a criterion-driven rerun. Exact curve/frame parity remains unverified.

Access evidence: raw/official-browser-access.json, raw/official-scroll.json and their scripts/logs. The initial header screenshots do not show article details because Material uses an internal scroll container; the subsequent section screenshots correct that evidence gap. Some overview video requests were aborted and the library grid remained a blurred lazy-loading preview in its capture, so no full official media comparison is claimed. The morph-guidance phone illustration is visible. Full third-party article text is retained for local research only and should not be uploaded as issue evidence.

Additional images actually viewed:

- [Official overview header](images/official-overview.png)
- [Official morph header](images/official-morph.png)
- [Official Shape library section](images/official-overview-library.png)
- [Official morph guidance section](images/official-morph-guidance.png)

Methodology correction: a JavaScript shell returned by text extraction requires a real-browser source-access control before declaring a source unavailable. Findings and finite-matrix statuses are unchanged by this amendment.
