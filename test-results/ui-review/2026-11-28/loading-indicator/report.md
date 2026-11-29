# LoadingIndicator independent UI QA report

**Result: FAIL — three confirmed findings.** Native hidden does not hide the component; percentage sizes distort the contained surface; documented color variables are ignored for secondary/tertiary variants. No product, test, baseline, implementation-documentation or shared-service changes were made.

Task / original requirements: comprehensive independent catalog audit and backlog only, from ../orchestration/original-user-request.md and agent-brief.md. This reviewer owns only LoadingIndicator. Button/Dialog/Popover are bounded integration controls.

Component purpose/public contract: passive short-operation progress presentation; seven-shape indeterminate loop, optional circular container, numeric circle-to-soft-burst morph, named progressbar or decorative aria-hidden presentation, public span attributes/events/ref, CSS width size and theme variables; CSS-only SSR/RSC/streaming.

Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Concurrent agents write other diagnostic directories. This reviewer writes only this directory. Reviewer: independent /root/qa_loading_indicator. Actual review date 2026-11-29 UTC; directory date follows parent audit convention.

## UI Invariant Discovery — complete before testing

Initial inventory v1: [initial-inventory.md](initial-inventory.md), mechanically saved **2026-11-29T19:22:38.994Z**, preserved unchanged. First library UI check: **2026-11-29T19:25:33.636Z**, built Storybook first (execution-start.json).

Prior exposure: the required public design document includes calibration/test claims; these were read as contract exposure, not accepted as test outcomes. No component implementation, existing tests/results/screenshots/traces or live library UI were examined before saving discovery. Official images were reference consultation. Full anatomy/state/input map, legitimate counterexamples, category coverage, ten initial invariants, tolerances, spatial envelopes and finite matrix are retained in v1.

| Discovery basis | Actual sources / expectations / gaps |
|---|---|
| Official specification | Exact MD3 overview/specs/guidelines/accessibility opened in Chromium HTTPS200; May2025 Expressive update. Pinned AndroidX 009564af4f3f92df06e213711cb5327ceabc4e47 code/tokens v0_7_0 directly downloaded/read. Circular container,48/38 anatomy,seven shapes,proportional flexible sizing,label/progressbar,3:1 contrast. Official web implementation unavailable; no Figma access. |
| Component purpose | Communicate ongoing short activity without taking interaction/focus; consumer owns activity duration/completion/placement. Two-cycle diagnostics deliberately outlast recommended application wait. |
| Public contract | docs/components/loading-indicator.md, public loading-indicator.types.ts, indicator.types.ts and root/subpath exports at HEAD. CSS width size,finite range/clamp/rejection,span forwarding,RSC,reduced freeze,component overrides. Fixed web choreography independently confirmed in pinned m3e reference. |
| Spatial relationships | Square frame/centered silhouette; no loop-induced neighbor movement; paint inside frame. Transparent rotated DOM corners may exceed painted extents. Explicit undersized-parent clipping is not automatically a defect. |
| Expected interactions | No default Tab stop or progress editing; native pointer/touch events once; updates preserve external focus. Native hidden compared against bare span. No form/reset/uncontrolled widget or polymorphic render API. |
| General UI quality | WAI-ARIA1.2 progressbar,MD3 contrast/name guidance; project architecture/workflow/template and shared motion/spatial utilities. Physical AT,Figma/video-fit parity and canonical baselines unavailable/unverified. |

All seven discovery categories apply: geometry LI-03/04/11; layout LI-04/09/11; motion LI-05/06; visual LI-03/07/11/12; state LI-01/02/06/09; interaction LI-08; integration LI-04/07/08/09/10/12. Inapplicable individual behaviors are documented, not replaced with invented widget expectations.

Pre-test trajectory: permit shape-specific radial changes and transparent transformed corners; keep root/neighbor anchored; require centered actual bounds and unoccluded paint. Forward winding/no rebound is this fixed web adaptation's contract, not a global overshoot rule. AndroidX's spring differs and was not imposed. Determinate snaps; reduced indeterminate freezes and need not preserve its pre-toggle phase.

Predeclared tolerances:0.5 CSSpx geometry rounding,1px raster allowance,0.5deg angular numerical tolerance; maximum100ms rAF gap,minimum300 paired samples over>9.5s normal observation,cap1800frames. No thresholds relaxed.

### Inventory amendments

| Revision / timestamp | IDs / timing / independent source | Preserved evidence / affected rerun |
|---|---|---|
| v1a 2026-11-29T19:27:38.329Z | LI-11 after atlas observation: accepted CSS width percentage must preserve promised square scaling. Source: public CSSProperties.width type/docs plus already-accessed MD3 ratio/circle anatomy. Parent200×120 fits expected100×100. | Original atlas79×49 retained. Isolated50% gives100×60 in all engines; square-parent/pixel100 controls100×100. |
| Same v1a | LI-12 after source inspection: documented color/container variables have no nonprimary exclusion. Public Theme and motion contract; source alone not accepted as proof. | Equal inline RGB controls in all three engines; primary honors variables,secondary/tertiary bypass them. |

[amendments.md](amendments.md) and amendment-timestamps.json retain detailed rationale. Original inventory unchanged.

## Execution and invariant results

Environment: macOS arm64, asdf Node26.13.1, Playwright1.64.1. Actual browsers **Chromium156.0.8078.4, Firefox157.0, WebKit27.2**. Firefox isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-loading-indicator used as supplied platform control; HOME unchanged. All owned browsers and contexts closed normally; no audit commands remain running.

Built Storybook6106; diagnostic Vite6206 imports built public package, no source aliases; production Next3100. Actual DOM harness markers loading-v1 and loading-repro-v1 verified. No module edited after first request; no stale-HMR reliance. Touch viewport meta and actual innerWidth/clientWidth320 confirmed. Viewports1100×900,850×900,700×600,320×640/500; normal/reduced/live media changes; material and forest light/dark; RTL/200%text; fitting hidden/scroll parents; native props; nested overlays.

Commands, all with scripts/artifacts in this directory:

- source-probe.mjs/accessibility-source.mjs: official sources in real Chromium; pinned direct HTTPS downloads under local-only source-local.
- audit.mjs: three-engine Storybook,consumer,axe,input,layout,themes,normal/reduced recordings. Completed19:26:18.351Z; no pageerrors,console warnings/errors or failed requests recorded.
- server-checks.mjs: SSR,emitted graph,actual production Next HTML/RSC/streaming,no-JS/hydrated. Completed19:26:28.199Z.
- isolate.mjs: nativehidden,percentage/pixel/square-parent,CSS-variable controls all engines. Completed19:28:30.769Z.
- native-frames.mjs:48 exact native video seeks; unchanged frames plus labelled contact crops. No screenshots during normal motion recording.
- supplement.mjs/scheme-control.mjs/analyze-poses.mjs/phase-control-analysis.mjs/webkit-bare-control.mjs: rapid updates,normal Dialog containment,corrected loop/scheme control,phase precision discrimination. Initial invalid modulo/non-loop attempts retained.

Existing tests reviewed after discovery for coverage, not used as correctness oracle or rerun. No global build/test/formatter/baseline command or approval run.

| Invariant / version | Status | Expected vs actual / evidence / limits |
|---|---|---|
| LI-01 v1 | FAIL for hidden; other cases PASS | Names/aria-labelledby,decorative aria-hidden,now omission,clamp0/100,custom10–40 now25 and normalized50% contour agree across engines. Axe0 each. Hidden named progressbar stays exposed (LI-F01). AT speech unverified. |
| LI-02 v1 | PASS | SSR valid boundaries/out-ofrange/custom range; NaN,±Infinity,min>=max,nonfinite/overflowing range reject. server-results.json. No exact message promise. |
| LI-03 v1 | PASS for declared fixed/default/em/variable cases | Default48×48,nominal38px rotor;24/48/96/240px,2em32px,CSSvar64px,style72px scale. Viewed atlases. Percentage separately fails LI-11; full contour parity unavailable. |
| LI-04 v1 | PASS in fitting fixed-size scope | Actual paired root/neighbor/centers stable2+cycles;96px scroll containment;320px RTL/200%text logical gap12px,no page overflow; resize retains48square. Does not erase LI-09/11 layout failures. |
| LI-05 v1 | UNVERIFIED exact WebKit precision; scoped geometry/forward motion PASS | Real-clock distinct contours,forward winding,4666ms timelines,stable actual rectangles and native contacts all3. Angular model max error Chromium.000266/Firefox.000340deg; WebKit.607deg then.720deg clean control exceeds.5deg. Equivalent bare CSS reproduces.604deg. No component-specific motion defect established. |
| LI-06 v1 | PASS | Reduced sample counts54/106/54; same contour after700ms,no running animation,stable geometry; live media resume2running timelines; numeric mode accurate/paused. No phase-preserving toggle required. |
| LI-07 v1/v1a | FAIL | Stock forest light/dark all roles minimum contrast6.069:1. Chromium/Firefox forced auto/none controls confirm substitution. Color variables fail LI-F03. WebKit forced-color-adjust unsupported/native controls unchanged: actual forced substitution UNVERIFIED. |
| LI-08 v1 | PASS in passive/input/integration scope | Ref rootspan,title/class/data/style forward; realmouse/touch single pointer+click,no editing/focus takeover; Tab bypass. Rapid0/null/100/25/50/null/0/100 states correct with same focus. Button20px/nested actions usable; normalDialog containment32paired samples. Physical devices/AT unverified. |
| LI-09 v1 | FAIL | hidden=true grid48×48 and accessible; bare hidden none0×0; rehide fails. Explicit display:none control works as workaround. isolation-results.json. |
| LI-10 v1 | PASS inspected server contract | Production server/hydrated48px/2CSSanimations,noerrors. Actual text/x-component serializes span without LoadingIndicator clientref. Live fallback first5ms precedes ready788ms. Four-module built subpath graph has CSS import,nohooks/clientdirective/generator/rule insertion. No blanket mixed-barrel native react-server claim. |
| LI-11 v1a | FAIL | size50% rectangular parent100×60 vs squareparent/pixel controls100×100; ellipse/protrusion viewed across3engines,LI-F02. Public CSS width input,not unsupported runtime data; no explicit height override. |
| LI-12 v1a | FAIL | Primary requestedRGB(10,20,30)/(230,235,240); nonprimary plain/contained ink and container bypass variables all3,LI-F03. Inherit intentionally excluded from variable criterion. |

### Spatial / native-motion evidence

Shared recordMotion/analyzeSpatialConstraints use actual paired bounding rectangles; center coordinates derived from those actual rectangles, not transforms. Angles supplement, never replace, geometry evidence.

| Engine | Normal frames / max rAF gap | Synchronized pose span / distinct contours | Result |
|---|---|---|---|
| Chromium |585 /18.1ms |9698.7ms /583 | Nontruncated,no root dimension/anchor/gap/scroll/center violations. |
| Firefox |1169 /13ms |9700ms /1168 | Same. |
| WebKit |583 /33ms |9684ms /523 | Same; exact angular precision qualified above. |

Minimum forward combined deltas1.292/.485/.691deg. Shape bounding-square width varies~32–45.25px at default,permitted for rotation; root48square. Sampled visible paint stays centered/in frame; contained surface and neighbor stay anchored. Sixteen native poses per engine,including morphs and both cycles,actually viewed in contact sheets. Frame index maps crops to raw PNG/video seeks. No every-subframe or unavailable-recording parity claim.

Supplemental pose sampler continued during shared-recorder stop/serialization/write. Only original actual-geometry interval analyzed; raw tail retained. Firefox raw tail's large angular delta is not evidence of a jump inside synchronized capture. No cadence/threshold relaxed.

## Anomalies and investigation beyond assertions

**A01 / LI-09,LI-01 → confirmed LI-F01,medium.** Hidden loader visible. Competing explanations: consumer display CSS,measurement/ARIA artifact,library rule. Minimal isolated no-display-override case,bare native0×0,explicitdisplaynone positive control,unhide/rehide and all-engine accessibility snapshots discriminate: loader stays48×48 and exposed. Compiled inline-grid overrides UA hiding. Functional/layout/accessibility FAIL.

**A02 / LI-11 → confirmed LI-F02,medium.** Atlas79×49 triggered independent post-observation clarification before rerun. Unsupported input,undersized parent,consumer style and independent percentage axes considered. CSS width public type/docs accept percentages and promise proportional frame scaling; fitting200×120 parent has no component height override. All3engines100×60; squareparent/pixel100 controls100×100. Viewed ellipse and protruding square rotor; both axes receive50%. Visual/layout/responsive FAIL.

**A03 / LI-12 → confirmed LI-F03,low.** Source suggested variant override inconsistency; source alone was not proof. Equal root inline variables across variants show only primary uses supplied values; all3engines reproduce. No documented exclusion. API/theme FAIL.

**A04 / LI-05 → unconfirmed precision anomaly,not component-attributed.** WebKit model discrepancy.607deg initially,.720deg fresh screenshot-free control with both read orders; identical native start/current animation times. Equivalent bare CSS without library code/polygon clipping reproduces.604deg in5samples. Engine interpolation/quantized sampling/comparator precision remain competing explanations. Native frames show no apparent reverse/jump/clipping; actualgeometry sound. Exact WebKit subdegree claim stays UNVERIFIED,not a fourth component issue. Next discriminator: engine-level high-resolution animation tracing. phase-control-analysis.json/webkit-bare-control-results.json retain raw controls.

**A05 / analytical artifact → resolved.** First delta used signed JavaScript modulo,returning360deg errors above one reference turn. Original failure pose-analysis-initial-invalid-modulo.json retained. Positive modulo correction reran original.5deg threshold; Chromium/Firefox pass,WebKit anomaly retained. Mathematical oracle correction,not hidden failure or signoff.

**A06 / fixture state → resolved.** First supplement sampled final determinate100,so paused1000ms timeline could not establish loop scheme independence. Original retained. scheme-control-results.json uses real Loop click first; standard/expressive each2running4666ms timelines/4distinct contours. No module/source edits or animation pausing.

**A07 / platform limits.** WebKit ordinary ShiftTab skips native buttons on host preference and reaches earlier input; passive loader bypassed in all engines. Forced-color media matches but native auto/none control and CSS.supports reveal unsupported adjustment; actual WebKit forced substitution UNVERIFIED,not a component defect. Chromium/Firefox substitution works.

Exploration also examined ordinary geometry/appearance,neighbor wrap,focused sentinel,bounded overlay action/hit usability,events/state logs,accessibility snapshot,console and HTTP/stream integration despite axe0 and green spatial analyses. No additional unexplained user-facing anomaly observed in finite matrix.

## Component checklist

| Category | Status | Evidence / rationale / limit |
|---|---|---|
| Functional correctness | FAIL | LI-F01 nativehidden; numeric/range cases independently pass. |
| Behavioral correctness | PASS | LI-08 passive updates/focus/repeated integration; visibility tracked separately. |
| Visual correctness | FAIL | LI-F02 ellipse/LI-F03 colors; actual viewed images. |
| Motion correctness | UNVERIFIED | Adequate geometry/intermediate/forward/reduced scope; exactWebKit A04 unresolved. |
| Layout stability | FAIL | LI-F01 footprint/LI-F02 sizing; steady loop anchoring otherwise works. |
| Accessibility | FAIL | LI-F01 hidden progressbar exposed;axe0/name/range/decorative cases work;ATspeech unverified. |
| Keyboard interaction | PASS | Passive root bypassed,no unexpected focus. No editable/selection/form contract. |
| Touch interaction | PASS | Chromium emulatedtouch/singleevents/actual320CSSpx; physicaldevices unverified. |
| Responsive behavior | FAIL | LI-F02 percentage parentheight dependence;fixedpixel narrow/RTL/200%text works. |
| Integration | FAIL | Nativeprop/token defects;Button20px/nested/normalDialog interactions work. |
| Theme compatibility | FAIL | LI-F03 variables;stockroles/contrast work;WebKitactualforcedsubstitution unverified. |
| RTL | PASS | Non-directional semantics/fixedgeometry/logical gap maintained. |
| SSR and hydration | PASS | ProductionNext beforeJS/afterhydration48px,CSSmotion,noerrors;SSR validation. |
| RSC compatibility | PASS | Real text/x-component serializedspan,server routes,streamtiming,builtservergraph. |
| Browser compatibility | FAIL | All3issues reproduced Chromium156.0.8078.4/Firefox157.0/WebKit27.2;limits retained. |

PASS rows are scoped to executed scenarios,not blanket approval. No entire checklist category omitted. Forms/reset/uncontrolled-default/polymorphic render/component-owned dismissal are NOT APPLICABLE to this passive span API.

## Findings and handoff

| ID | Severity / category | Confirmed behavior |
|---|---|---|
| LI-F01 | Medium P2 bug | Nativehidden still visibly48×48 and accessible. |
| LI-F02 | Medium P2 visualdefect | size50% in200×120 gives100×60 ellipse;positivecontrols100square. |
| LI-F03 | Low P3 APIinconsistency | Secondary/tertiary ignore documented color/container variables. |

[findings.json](findings.json) contains complete reproduction,expected/actual,userimpact,source URLs,rootcause,suggestedsolution,acceptancecriteria and regressions. Useful single comparative image: [chromium-isolated-boundaries.png](chromium-isolated-boundaries.png); Firefox/WebKit equivalent images and isolation-results.json corroborate every finding. No fixes or post-fix reruns exist. Parent owns consolidation,Issues and durable publication; fixes require independent rerun against retained v1/v1a.

Test audit: current colocated tests cover default SSR/geometry,sampled silhouettes,controlled updates,streaming/media/forward winding/reference comparisons. They omit nativehidden/bare-native visibility,rectangular-parent percentage sizing and secondary/tertiary variable precedence. Type tests exercise numeric64/tertiary,not percentage geometry. Implementation session should register requirements/add regressions; no test/registry edits here.

Images actually viewed with vision tools: chromium-hidden-comparison.png; all3 *-atlas.png; all3 *-isolated-boundaries.png; all3 *-native-contact.png (16native crops each); chromium-compact-rtl.png; chromium-forced.png; webkit-forced.png; chromium-nested.png; chromium-normal-dialog.png; chromium-reduced.png; next-nojs.png; next-hydrated.png. Official source-local/md3-overview.png also viewed. Other captured images are not claimed signed off; raw native frames viewed within unaltered labelled contact crops,not every full PNG individually.

Accessible references:

- [MD3 overview](https://m3.material.io/components/loading-indicator/overview), [specs](https://m3.material.io/components/loading-indicator/specs), [guidelines](https://m3.material.io/components/loading-indicator/guidelines), [accessibility](https://m3.material.io/components/loading-indicator/accessibility), all exact pages rendered/read in Chromium HTTPS200.
- [WAI-ARIA1.2 progressbar](https://www.w3.org/TR/wai-aria-1.2/#progressbar), rendered/read.
- [Pinned AndroidX LoadingIndicator](https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt), [v0_7_0 tokens](https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/LoadingIndicatorTokens.kt), exact HTTPS sources read locally.
- [Pinned m3e adaptation](https://raw.githubusercontent.com/matraic/m3e/10b8db2fcd0686e2b9c6753616194275fa50bdc8/packages/web/src/loading-indicator/LoadingIndicatorElement.ts), exact HTTPS source read locally. Androidspring differences distinguished from documented web adaptation.

Sanitized access/revision metadata: source-access-control.json. **Full external downloads under source-local/ are local-only,do not publish.** summary.json lists viewed/public-safe/local-only paths.

Baseline candidates/human image-diff signoff **UNVERIFIED**; none generated/approved. No Approve or /approve-ui-baselines posted. Figma parity,unavailable supplied-recording fit,canonicalLinux baselines/CI,physicaltouch/ATspeech,real iOS/Android,other versions,subframe guarantees,WebKit exactphase/actualforcedsubstitution remain **UNVERIFIED**. No finding manufactured from unexecuted checks.
