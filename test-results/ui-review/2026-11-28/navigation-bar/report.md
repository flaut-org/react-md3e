# UI QA report — NavigationBar

Overall **FAIL**: one confirmed high/P1 defect(NB-F1). Current audit/backlog only; no component,test,threshold,baseline or implementation-document edits; no Issue/upload/signoff performed.

Task/original requirements: comprehensive independent catalog QA, one assigned component per session. Original request and orchestration brief are in ../orchestration/. Scope is public NavigationBar; NavigationItem is exercised as composition. HEAD7d51532e4ab8785c9ccca063079a47de7272f435; macOS27.2.1(26B131)arm64; reviewer/root/qa_navigation_bar. Other agents' files left untouched.

## UI Invariant Discovery — completed before testing

Immutable [initial-inventory.md](initial-inventory.md),v1 saved **2026-11-29T20:58:05.877Z**; SHA256 db595a787ca02dcf60f65472fe4eae2c12418c3873615da2c3af04b416ac4f8c. First library-component observation **2026-11-29T21:00:55.575Z**. The initial file contains every invariant's scenario,exceptions,source/type,tolerance,verification/adequacy criteria and planned finite matrix. Official source browsers were reference consultation before this save.

Independence disclosure: required architecture/navigation design documentation exposed some implementation verification prose before discovery. No component implementation,test outcomes,screenshots,traces or sibling reports were examined before the save. Documented public contracts and accessible independent sources supplied the criteria; verification claims were not oracles.

| Discovery basis | Consulted sources / expectation / gap |
| --- | --- |
| Official specification | Exact MD3 navigation-bar overview/specs/guidelines/accessibility pages rendered HTTPS200 in Chromium; pinned AndroidX0fb269260ea4c1e7b27b58500699ab07cefdca83 ShortNavigationBar/vertical+horizontal v0_11_0tokens fetched200. Metadata in source-access-control.json. No Figma access/parity claim. |
| Purpose | Access top-level destinations with recognizable current state and readable labels. |
| Public contract | NavigationBarProps,NavigationProps,NavigationItemProps,exports; docs/components/navigation.md Selection/NavigationBar sections. Flexible64px/baseline80px;sm600px auto;cancelable optional controlled state;named native nav;ordinary nav props/ref. |
| Spatial relationships | Vertical equal targets,centered content-hugging inline group,selection within targets,stable surface,viewport-bottom fixed anchoring,recoverable horizontal overflow. |
| User interactions | Independent Tab stops,fresh pointer/keyboard entry,Space/Enter,current-repeat,cancel/freeze/null/filter,touch,resize,temporary Dialog cover. |
| General UI quality | Accessible labels/current semantics,WCAG keyboard/reflow,official2x text visibility,native hidden semantics,themes/RTL,no browser errors. Physical AT/OS scaling/hardware safe area unavailable. |

Anatomy/state/input map and counterexamples are retained in the initial inventory: nav->targets->surface/indicator/icon/label;root/consumer owns current route;items own native activation. Null selection,router-owned state,long-label scrolling,unequal horizontal widths,safe-area height,temporary modal cover and bounded expressive indicator overshoot are legitimate variations. Form reset/fieldset behavior,polymorphic root and root modal/continuous-animation contracts are NOT APPLICABLE.

| Invariant category | IDs |
| --- | --- |
| geometry | NB-G1 |
| layout | NB-G1,NB-L6,NB-L7 |
| motion | NB-M5 |
| visual | NB-V4 |
| state | NB-S2 |
| interaction | NB-I3 |
| integration | NB-L7,NB-A8,NB-R9 |

### Inventory amendments and verification corrections

No expected product bound or exception was relaxed;v1 remains intact. Predeclared geometry tolerance0.5px;spatial records>=12paired samples/nontruncated/max gap50ms. Selection root/neighbor stay fixed;indicator may overshoot inside its own target;no global no-overshoot rule. Resize can reposition content,with fixed-bar bottom still attached to the sampled viewport.

| Revision/time | IDs | Discovery timing / reason | Correction and retained evidence |
| --- | --- | --- | --- |
| Method amendment at2026-11-29T21:03:16.774Z | NB-V4,NB-I3 | After main observation: broad diagnostic axe included deliberately red native forced-color probes. | Product criterion unchanged;scope rerun to #audit-bar. Original contrast failures retained in raw-results-v1.json;all3 scoped scans0violations. Built Storybook main scans independently0. |
| Execution supplement at2026-11-29T21:07:10.242Z | NB-A8,NB-M5,NB-L7 | Planned native prop and resize checks completed using fresh immutable harness-v2. | Verified explicit marker,class/style/title/ref and standard motion resize;no stale-v1 overwrite. Existing criteria reused. |
| Infrastructure control at2026-11-29T21:08:54.686Z | NB-L7,NB-L6,NB-I3 | Parent warned of another owner's Vite error overlay around21:05Z. | Prior main/followup ran21:00–21:03Z;retained their records. Clean3engine/3scenario control asserts correct marker and zero overlays before/after inputs;reproduces failure. |
| Source clarification at2026-11-29T21:15:48.783Z | NB-R9 | After no-JS production screenshot showed ordinary Suspense fallback. | React19.3 official server-streaming docs explain script-driven fallback replacement. No bar criterion relaxed;root SSR and hydrated streamed child evaluated separately. |

## Execution and invariant results

Actual engines: Chromium156.0.8078.4,Firefox157.0,WebKit27.2. Firefox used documented per-owner CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-navigation-bar;realHOME untouched. Node26.13.1/npm11.20.0/Playwright1.64.1. Browser/HTTP commands used authorized escalation;all owned browser/context handles closed in finally. Shared services were not started/rebuilt/cleaned by this agent.

Built Storybook6106;diagnostic Vite6206 imports built public package(never component source);production Next3100/navigation. v1 and v2 modules are immutable,with actual DOM markers checked. Mobile contexts include viewport meta;actual innerWidth/clientWidth390 verified. Main matrix includes320,390,599,600,800px;short viewport;baseline/top/start/auto;3and5labels;240px hidden/ordinary parent;long content;2x root font;light,dark/forest,unscoped default;RTL;fresh keyboard/pointer;emulated touch;Dialog integration;fixed/sticky;normal/reduced expressive motion;standard fixed resize/retarget.

Commands/outcomes,including tool failures,are retained in [command-log.json](command-log.json). Main raw case data: [raw-results-v1.json](raw-results-v1.json);focused discrimination:[followup-results-v1.json](followup-results-v1.json);fresh v2/native/resize:[final-controls-results.json](final-controls-results.json);overlay-controlled reproduction:[clean-overflow-results.json](clean-overflow-results.json). No root/global tests or existing baselines ran. Existing test source was audited only after independent observations.

| Invariant/v1 | Status | Expected vs observed / evidence / limits |
| --- | --- | --- |
| NB-G1 | PASS | Default flexible64px,baseline80px,top56x32/baseline64x32/inline40px,24px icons;599stacked/600inline. Equal short-label vertical targets and fitting inline centering tested in3engines. Default-typography scope;overflow treated separately. |
| NB-S2 | PASS | Controlled update/current repeat1notification;frozen/canceled state unchanged;return-false/native-prevent/item-prevent;filter restores selected value;explicit null clears;disabled skipped. Frozen repeated Saved requests legitimately notify once per attempt because Saved never becomes current. No form-reset contract. |
| NB-I3 | FAIL | Ordinary fresh pointer/keyboard Tab/Shift+Tab,Space/Enter,native anchor Enter and single names work. Overflow Home receives keyboard focus without a visible/revealable label/focus;real pointer fails(NB-F1). Native platform controls separate WebKit key preferences. |
| NB-V4 | UNVERIFIED | Viewed ordinary selected/hover/focus/disabled,light/dark/default and forced-colors states. Scoped normal axe0in3engines;Chromium/Firefox native forced-color substitution observed. WebKit forced-color-adjust unsupported,so full forced-colors claim remainsUNVERIFIED;no Figma/pixel parity. |
| NB-M5 | UNVERIFIED | Actual paired root/neighbor/item/indicator/icon/label rectangles:zero violations;all nontruncated.9normal recordings have intermediate poses/native-frame review. Chromium reduced-top50ms cadence limit failed57.6ms/control57.2ms;retain narrow temporal gap. Other reduced spatial scopes adequate. |
| NB-L6 | FAIL | Positive3short-label2x top case grows64->80px and keeps full labels;inline3at600fits.5short-label2x default-auto600 permanently clips leading Home label(NB-F1). No unsupported exact scaled height required. |
| NB-L7 | FAIL | Fixed bottom/sticky ordinary parent,Dialog composition/Escape/restored activation and fixed resize pass. Inline overflow is not recoverable in LTR/RTL(NB-F1). Requirement is scroll recovery,not simultaneous full fit. |
| NB-A8 | PASS | id,data props,className,title,style andref identify actualNAV;hidden bar has0rects/display:none,matching bare hidden nav. Root has no polymorphic contract. |
| NB-R9 | PASS | HTTP200server markup+styled64px/current state withoutJS;RSC200text/x-component includes server bar/streamed item;hydration selects Explore after settled native motion,streamed child visible,console clean. Emitted bar/nav remain passive;selection boundary retains use-client. Scoped production Chromium/Next evidence. |

### Spatial/native-motion evidence

Shared recordMotion/analyzeSpatialConstraints recorded **16** transitions/controls. Top/start expressive selections in both normal/reduced states include A->B->A->B retargeting. Actual indicator rectangles—not computed transforms—supply interpolation evidence. Normal main records:

- chromium-normal-top:67paired samples,max gap49.6ms,16actual intermediate-width samples.
- chromium-normal-start:69paired samples,max gap18.0ms,21actual intermediate-width samples.
- firefox-normal-top:133paired samples,max gap10.0ms,32actual intermediate-width samples.
- firefox-normal-start:132paired samples,max gap15.0ms,40actual intermediate-width samples.
- webkit-normal-top:73paired samples,max gap26.0ms,17actual intermediate-width samples.
- webkit-normal-start:75paired samples,max gap23.0ms,21actual intermediate-width samples.

Standard normal fixed-resize records:Chromium65samples/gap43ms/19intermediate;Firefox128/15ms/41;WebKit67/23ms/21. Bar stays attached to actual viewport bottom during800x700->390x400 resize;icons/labels/pill stay in their own targets. Expressive indicator overshoot within the hit region is allowed and observed;glyph geometry stays stable.

Reduced-top Chromium initial69samples/gap57.6ms and one bounded control52/gap57.2ms have no sampled spatial violations but **cannot earn temporal PASS**. Threshold unchanged. Other reduced main records max gaps10–28ms;no interpolation is required there. Native25fps frames were decoded and viewed in10motion contact sheets(6matrix,3standard-resize,1gap control);cadence is not sub-frame proof. Fixed-video gray padding after resize lies outside actual390x400 CSS viewport,confirmed by paired viewport data;it is recorder canvas padding,not a component gap. Recordings/native originals/manifests remain under artifacts/ and *native-frames-manifest.json.

## Anomalies and investigation beyond assertions

- **NB-A1 / NB-L7,NB-L6,NB-I3 — confirmed defect NB-F1.** Main screenshots showed only the middle inline destination in a240px parent. Competing explanations:unsupported content/all-items-fit oracle,unsafe centering,ancestor clipping,stale fixture or input-overlay interception. Discriminating controls:ordinary parent(no overflow-hidden),LTR/RTL,all scroll extrema,native focus/scrollIntoView,actual hit tests,real pointer and Enter,5short-label2x auto600 case;diagnostic safe center;fresh v2/no-Vite-overlay replay in3engines. Leading target lies outside scroll origin;scroll/focus cannot recover it;clickfails while Saved stayscurrent,Enter selects invisibleHome. Safe center restores reachability. Source NavigationBar inline justifyContent:center explains the same large geometry inall3engines. **FAIL**,root cause sufficiently isolated;not an item label-fill issue.
- **NB-A2 / NB-M5 — temporal evidence anomaly.** Chromium reduced-top rAF gap57.6ms>predeclared50ms;bounded screenshot-free real-clock control57.2ms. Competing causes:host scheduling/recorder startup versus rendering issue;no spatial violation or obvious native-frame defect observed. Both recordings retained;native frames viewed. Cause unresolved;affected reduced-top temporal claim **UNVERIFIED**,not a confirmed product performance bug. No retry/threshold relaxation to manufacturePASS.
- **NB-A3 / NB-V4 — diagnostic oracle artifact.** Main axe included deliberately red forced-color native controls,whose normal contrast is below4.5:1. Failed rows remain in raw-results-v1.json. Built Storybook main and scoped bar reruns have0violations in3engines. Color probes are outside component,not production defects. Product AX findings still FAIL because focus/label loss is manual geometry evidence beyond axe.
- **NB-A4 / NB-V4 — unsupported WebKit forced-color emulation.** Media matches,butCSS.supports=false;native auto/none probes bothremainred,whileChromium/Firefox auto becomesblack andnone staysred. This discriminates engine capability,not a component bug. WebKit full forced-color substitution stays **UNVERIFIED**.
- **NB-A5 / NB-L7 — cross-agent infrastructure alert controlled.** Parent's21:05Vite error did not coincide with21:00–21:03main/followup. Original screenshots show no overlay;initial followup lacked an explicit overlay-count assertion. Clean replay checks marker and overlay before/after actual inputs,all0;consoleempty;geometry and input failure reproduced inall3. Original records retained;confirmed defect attribution stands.
- **NB-A6 / NB-R9 — intended framework streaming state.** No-JS screenshot leaves the asynchronous destination fallback visible although late destination markup exists inresponse. Hydrated version reveals/activates it. React official streaming docs describe inline script fallback replacement. This does not establish a NavigationBar defect or no-JS asynchronous-content guarantee;root SSR availability and hydrated streaming have separate evidence.

Other observations inspected:normal/retarget pill poses,glyph size,root/neighbor movement,scrollbars/clipping,actual current/callback logs,focus and hit testing,console/state integration. No additional component-specific unexplained deviation was found in this finite matrix. Browser-native control styling outside the bar and diagnostic output for the consumer-controlled state were not used as selection or visual oracles.

## Component checklist

| Category | Status | Evidence/limits |
| --- | --- | --- |
| Functional correctness | FAIL | Selection/current-repeat/cancel/frozen/null/filter/native props pass in ordinary cases; NB-F1 removes pointer access to a destination. No form value/reset contract; consumer owns routing. |
| Behavioral correctness | FAIL | Fresh pointer/keyboard entry,repeat,cancel,dialog restoration pass; overflow focus remains invisible(NB-F1). Full NavigationItem polymorphism belongs separate owner. |
| Visual correctness | FAIL | 31 image files/contact sheets actually viewed; ordinary state geometry matches declared contract; clipped labels/leading target confirmed. No Figma/pixel parity or human baseline signoff. |
| Motion correctness | UNVERIFIED | Shared paired actual rectangles and native-frame views:9 normal recordings(including3 standard resize),6 reduced matrix recordings,1 reduced control. No spatial violations. Chromium reduced-top max rAF gap57.6ms and control57.2ms exceed predeclared50ms; narrow scope remains UNVERIFIED. |
| Layout stability | FAIL | Selection root/neighbor stability and fixed-bottom resize envelopes show no sampled violation; NB-F1 breaks horizontal content recovery. Reduced Chromium-top temporal coverage limited; no sub-frame certainty. |
| Accessibility | FAIL | Named navigation,current-page semantics,single accessible labels,disabled skip and scoped axe zero in3engines; NB-F1 hides labels/focus at2x and constrained width. Physical assistive technology untested; WebKit forced-color-adjust unsupported in native-control comparison. |
| Keyboard interaction | FAIL | Actual Tab/Shift+Tab exit,Space/Enter,focus-only and native Enter work ordinarily. Clean overflow control focuses invisible Home; Enter operates without visible label/focus. WebKit bare native Tab preference controlled separately with native inputs/buttons/links and Option+Tab. |
| Touch interaction | FAIL | Real emulated taps select Saved in3engines at390px; NB-F1 has no visible hit region for leading target in constrained inline geometry. Overflow touch activation not separately replayed; failure is the confirmed input-independent lost hit region. No physical-device claim. |
| Responsive behavior | FAIL | 599/600 boundary,320/390/600/800 widths,short viewport,fixed resize,2x3-short-label growth80px tested;5-short-label2x automatic case fails recoverability. Real browser zoom/OS text settings and hardware safe-area inset untested. |
| Integration | FAIL | Nested Dialog NavigationBar/Escape/restored use,hidden parent,sticky/fixed,SSR/RSC and native hidden/ref props tested; constrained inline NB-F1 remains. No recursive audit of Dialog/Rail/Drawer/NavigationItem. |
| Theme compatibility | UNVERIFIED | Viewed light/material,dark/forest,default-without-ThemeProvider and standard/expressive motion scopes; ordinary states remain distinguishable. NB-V4 remains partially unverified for WebKit forced-color substitution; no exhaustive palette or Figma parity claim. |
| RTL | FAIL | Fitting inline RTL icon/label order and dark theme pass; mirrored scroll-origin defect confirmed in3engines. Native scrollLeft differs by1px across engines without changing the large violation. |
| SSR and hydration | PASS | Production Next/navigation HTTP200,styled64px server bar/currentHome withoutJS; hydrated Explore,current state,visible streamed destination and no console errors; settled image viewed. Chromium production scope; no-JS asynchronous Suspense visual replacement requires framework scripts. |
| RSC compatibility | PASS | Actual server-authored production route returns text/x-component200 with server bar/streamed destination; emitted bar/nav files lack use-client while selection boundary preserves it. Scoped real Next evidence,not a standalone Node react-server or full bundle-graph/performance certification. |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4,Firefox157.0,WebKit27.2 on macOS arm64; NB-F1 reproduced ineach. WebKit is not Safari-on-iOS; other OS/browser versions untested. |

## Findings and handoff

**NB-F1 — high/P1,bug,confirmed: Inline navigation can hide its leading destination outside the scrollable range.** Reproduce with the retained240px/3-label explicit inlineLTR/RTL queries,or default-auto600px/5short-label2x. Chromium barx16..256;first target-218.58..15.66;native scroll0..235 cannotreveal it. The first label in2xauto spans-46.25..22.16 whilebarstarts16. Actual controls reproduce inFirefox/WebKit. Expected scroll recovery/full-label reachability;actual invisible current/focus/unclickable target. Full structured finding/reproduction/source/solution/acceptance/regression requirements are in [findings.json](findings.json).

Preferred viewed evidence:[overflow comparison](artifacts/overflow-comparison-contact.png),[clean LTR](artifacts/chromium-clean-long-ltr.png),[clean RTL](artifacts/chromium-clean-long-rtl.png),[clean2x auto600](artifacts/chromium-clean-short-five-2x-auto600.png),[clean raw](clean-overflow-results.json). Positive control:[3shortlabels2x vertical](artifacts/chromium-text2top.png). No fix attempted;implementation owner must fix then independently rerun retained invariants/overflow controls and fitting/RTL/resize checks.

Existing test audit:NavigationBar browser tests cover server output,selection,links,500/800 responsive geometry and a paused computed-transform sample. They do not establish leading/trailing scroll recovery,2x/600boundary,actual native paired intermediate containment or recorder completeness. Add owner-scoped registered requirements/regressions;do not alter current thresholds/baselines. No baseline candidates generated/human signoff obtained;baseline approval remainsUNVERIFIED and was not requested/performed by agent.

### Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-text2top.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-text2inline.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-longRtl.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-longTop.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-keyboard-focus.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-storybook-flexible.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/overflow-comparison-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-static-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/firefox-static-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/webkit-static-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-normal-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/firefox-normal-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/webkit-normal-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-reduced-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/firefox-reduced-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/webkit-reduced-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-production-nojs.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-production-hydrated.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/firefox-inline-long-rtl-home-unreachable.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/webkit-auto-five-scaled-home-unreachable.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-standard-resize-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/firefox-standard-resize-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/webkit-standard-resize-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-reduced-gap-control-native-contact.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-production-hydrated-settled.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-disabled-hover-forwarding.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/firefox-disabled-hover-forwarding.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/webkit-disabled-hover-forwarding.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-clean-long-ltr.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-clean-long-rtl.png
- test-results/ui-review/2026-11-28/navigation-bar/artifacts/chromium-clean-short-five-2x-auto600.png

Contact sheets contain labeled crops or scaled static previews;original native decoded frames and screenshots are retained. Only the listed image files were directly opened;not every retained individual frame was separately opened. There is no claim of full video/sub-frame review.

### Accessible references and publication boundary

Exact MD3 bar overview/specs/guidelines/accessibility URLs and AndroidX revision/path are in the immutable inventory/source-access-control.json. W3C keyboard/reflow/ARIA sources and post-observation React19.3 streaming clarification are in additional-source-access-control.json. Source metadata is sanitized/paraphrased. **All wholesale third-party reference payloads under source-local/ are local-only and must not be published**;summary.json lists exact exclusions. Native frames,raw measurements and consumer screenshots are separate public-safe QA evidence.

Remaining limits:Chromium reduced-top temporal gap;WebKit real forced colors;Figma/pixel parity;canonical/human baseline review;physical touch/AT;real OS/browser text-size settings;nonzero hardware safe-area;full kinetic/reference and performance profiling. No package correctness,release/merge approval or unavailable-platform conformance is implied by scopedPASS entries.
