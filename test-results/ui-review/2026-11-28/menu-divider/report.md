# MenuDivider independent UI QA report

No confirmed MenuDivider defect or component-specific proposal was established. The exercised static semantics, native attributes, geometry, focus skipping, pointer/touch and bounded integrations pass. Overall **UNVERIFIED** for complete conformance: genuine WebKit forced-color substitution, exact Expressive spacing/vibrant token and assistive-technology output remain outside proven claims.

Task/original requirements: independent catalog audit and backlog only, from `../orchestration/original-user-request.md` and `../orchestration/agent-brief.md`. The parent owns consolidation/Issues; this agent created neither Issues nor uploads.

Purpose/public contract: passive semantic nonfocusable boundary between command groups inside a continuous Menu surface. Public `MenuDividerProps` accepts native div props/ref/style/className, excluding children/role/tabIndex. No selection, value, form/reset, disabled, orientation or render/component API exists. Menu/Dialog are exercised only to verify this part's relationships.

Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`. Reviewer: independent `/root/qa_menu_divider`. Other agents' untracked issue-template/checkpoint files existed and were not inputs. This agent changed no product source, tests, baselines, design docs or shared service.

## UI Invariant Discovery — complete before testing

Immutable [initial-inventory.md](initial-inventory.md), v1, saved **2026-11-29T17:55:53.279Z**, SHA-256 `e512910c4e3c6f8e7b06a689e473862e839e42657d77267adb3460a412fbe208`. First library UI check **2026-11-29T18:00:39.076Z**, mechanically recorded in [discovery-order.json](discovery-order.json). Required design documents contain implementation descriptions/historical claims; this exposure is disclosed in v1 and is not independent success evidence. Component code/tests/current results/images/UI were examined only after v1 was saved. Official reference browsing occurred earlier and is separately timestamped.

The initial inventory retains all nine invariants' scenarios, expected outcomes/bounds, exceptions, explicit/derived/hypothesis classifications, sources, tolerances and evidence criteria. No criterion was silently fitted to behavior.

| Discovery basis | Sources actually consulted / expectations / gaps |
| --- | --- |
| Official specification | Real Chromium JS-rendered MD3 [menus guidelines](https://m3.material.io/components/menus/guidelines), [specs](https://m3.material.io/components/menus/specs), [accessibility](https://m3.material.io/components/menus/accessibility), [divider specs](https://m3.material.io/components/divider/specs), HTTP200 on2026-11-29T17:53:16–38Z. Web grouping boundaries do not receive focus. Direct HTTPS [DividerTokens.kt](https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DividerTokens.kt), pin33b3d2d28722bf91670634ab0e707192330de497/v0_117, HTTP200:1dp/outlineVariant adapted to CSS logical px. The visible8dp Menu spacing table is explicitly baseline; no exact Expressive spacing asserted. |
| Component purpose | Passive visible grouping boundary must not occupy a command focus/activation slot or obstruct commands. |
| Public contract | `docs/components/menu.md` API section, `menu.types.ts`, root and `/menu` exports; AGENTS/README/architecture. Accepted native props are checked against ordinary HTML controls. |
| Spatial relationships | Containment/order between adjacent rows, dynamic width and parent scrolling/unfolding. Insets and parent overshoot allowed; no unsupported exact inset imposed. |
| Expected interactions | Keyboard skips the boundary; pointer/touch does not intrinsically select or dismiss. Supplied native callbacks may react. Parent owns visibility/focus/lifecycle. |
| General UI quality | [WAI-ARIA1.2 separator](https://www.w3.org/TR/wai-aria-1.2/#separator), Recommendation2023-06-06; [WHATWG hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), updated2026-11-27. Real inputs, manual semantics, axe, native-control/pixel evidence and viewed images; no arbitrary passive-line contrast threshold. |

Exact access metadata/paraphrased facts: [source-access-control.json](source-access-control.json). Full official downloads in `source-local/` are **local-only/do not publish**. No Figma inspection/parity claim.

Anatomy/state/input map: one div-like horizontal separator between command rows. Menu owns portal, navigation, open/close, scrolling and finite motion. MenuDivider has no own command/form state or standalone animation; native hidden is consumer-owned. Protected journeys: recognize grouping, traverse/activate commands, click/tap boundary, dismiss/reopen. Boundaries:160px width, long wrapping labels,200% typography,320×568/short resize, RTL/dark/vibrant, constrained transformed parent, reduced motion.

Counterexamples retained: custom styles may alter appearance; legitimate scrolling may clip offscreen content; unfolding compresses the line and may overshoot; supplied onClick and aria-hidden are allowed. A static separator needs neither an accessible name nor value range, and no interactive target-height requirement applies.

| Invariant category | IDs / component-specific N/A |
| --- | --- |
| geometry | MDIV-02 thin positive rule, containment/order. |
| layout | MDIV-03 dynamic width/resize/enlargement/scroll; MDIV-06 native hidden. |
| motion | MDIV-08 parent-coupled relationships; standalone divider animation NOT APPLICABLE. |
| visual | MDIV-04 perceivable themed line; exact Expressive spacing/vibrant role source gap. |
| state | MDIV-06/07 consumer hidden/parent lifecycle. Intrinsic selection/value/disabled/reset NOT APPLICABLE: absent API. |
| interaction | MDIV-01/05 static role, focus skipping, passive click/tap, native callbacks/ref. |
| integration | MDIV-03/07/08/09 bounded overlays, CSS/built consumers, SSR/RSC/browser controls. |

Pre-test bounds: settled thickness1±0.5CSSpx, x containment/nonoverlap tolerance0.5CSSpx at DPR1. No aesthetic spacing threshold. Parent compression/overshoot permitted while line remains contained and ordered. Actual paired rectangles via shared utilities: minimum5samples/rule, maxrAFgap50ms, nontruncation/monotonicity; normal interpolation additionally needs real intermediate poses/native frames. Reduced motion has no interpolation requirement.

Finite matrix completed: built Storybook; default props/hidden/bare controls, pointer-first/fresh keyboard-first in3engines;160px/long/200%/RTL/dark/vibrant320×568→768×420; one Menu in bounded hidden/transformed parent inside Dialog; emulated touch; expressive/standard/reduced parent motion; real production server-authored Next composition. `/streaming` contains no MenuDivider instance and provides no part-specific streaming evidence.

### Inventory amendments / refinements

No invariant, tolerance, expected token or exception was weakened. Preserve v1 and original failures.

| Revision/timing | IDs | Trigger, rationale and affected rerun |
| --- | --- | --- |
| R1 after2026-11-29T18:00:51.435Z | MDIV-01/04/09 | Whole-page zero-axe diagnostic included native color fixtures and surrounding portal/focus nodes. Exact-node, separator-scoped and bare HTML reruns refine attribution; all3original failures remain in raw-results.json. |
| R2 after first narrow image | MDIV-03 | Long200% first row intentionally exceeds270px scroll viewport. v1 already allows scrolling: add explicit in-view scroll/hit evidence, retain starting images. |
| R3 after visual review | MDIV-04 | Contact preview appeared to omit a thin rule. Original pixel rows and direct native controls prove the original contains it. CSS Color Adjustment source added after observation for the control, with no contract change. |
| R4 2026-11-29T18:08:48–49Z | MDIV-08 | Fixed45ms rapid sequence alone did not prove motion started. Synchronized real pointer rerun confirms2native animations and11.548px surface immediately before interrupt. Original rapid records retained. |

## Execution and invariant results

Main matrix2026-11-29T18:00:39.076Z–18:01:33.423Z. Follow-up timestamps retained in investigation/color/interruption/viewed-image JSON. Environment: macOS27.2.1/build26B131 arm64; Node26.13.1; Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox uses documented per-agent `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-menu-divider`, no real profile changes. Desktop DPR1; normal1000×760, boundary320×568→768×420, motion800×600, emulated touch390×720 with actual viewport/meta assertions.

Owned commands: `asdf exec node .../source-review.mjs`, `.../audit.ts`, `.../investigation.mjs`, `.../forced-line-control.mjs`, `.../interrupt-control.ts`, `.../decode-native-frames.mjs [phase2|interruption]`, `.../compose-evidence.mjs`. No global build/suite/formatter/baseline update.

Retained failures: initial diagnostic utility import traversed one directory too far and failed before UI evaluation; corrected diagnostic-only path. Pillow unavailable; cached ffmpeg lacks VP9 decoder; actual original videos decoded through Chromium native HTMLMediaElement/canvas at800×600 instead. See diagnostic-attempts.json. Main checks:19passing assertions and3whole-page axe assertion failures, retained below; no captured console warnings/errors/pageerrors. Component-scoped axe reruns0violations in3engines.

| Invariant/v1 | Status | Expected vs observed / evidence / adequacy |
| --- | --- | --- |
| MDIV-01 | PASS | role=separator, horizontal orientation, negative tabIndex, no value-widget props; real keyboard and ordinary focus() never focus line. raw-results DOM/ARIA/focus logs; separator-scoped axe0violations all3engines. AT announcement UNVERIFIED. |
| MDIV-02 | PASS | Positive1CSSpx settled rule,208px width in240px menu and128px in160px menu; contained/ordered with adjacent rows. Actual rects, viewed regular/Storybook/cross-engine images. Visible rule contract permits background instead of border. |
| MDIV-03 | PASS |160px/long/200%RTL line stays128×1, no horizontal page overflow, center hit=main-divider after real scroll. Resize preserves relationships. All3engine boundary metrics/in-view captures; initial unscrolled capture not used as visibility proof. |
| MDIV-04 | UNVERIFIED | Standard light/dark line resolves outlineVariant and is visible; dark vibrant line visible. Chromium/Firefox forced palette controls substitute and line pixels black-on-white. WebKit CSS.supports(forced-color-adjust)=false and native auto/none colors unchanged despite media=true. Exact vibrant token/Expressive spacing unresolved. |
| MDIV-05 | PASS | Real line click/tap leaves popup open, fires supplied native callback once, no adjacent action; later after-row action once. id/title/data/class/ref/native margin style forwarded. All3desktop logs,390px emulated touch, subpath4px-margin/aria-hidden control. Polymorphic rendering N/A: absent public API. |
| MDIV-06 | PASS | Native hidden=true gives0rects like bare div; false restores both; rehide removes both. aria-hidden control preserved. All3engines, no consumer display override. |
| MDIV-07 | PASS | Closed parent excludes separator from visible/ARIA traversal; reopening gives one boundary without duplicate activation/state. Keyboard/reopen, synchronized pointer interrupt and reduced repeat. Retained DOM/parent exit timing allowed. |
| MDIV-08 | PASS | No sampled containment/order violation in expressive/standard entry/exit/rapid and synchronized interrupt; reduced relationships preserved. Shared actual-rect recorder/analyzer plus viewed native entry/exit/reopen frames. Chromium scope; standalone animation N/A; Firefox/WebKit intermediate fidelity UNVERIFIED. |
| MDIV-09 | PASS | Built Storybook/root+subpath harness and production Next server-authored MenuDivider composition render/hydrate without console errors. text/x-component contains MenuDivider client reference. package-boundary-evidence.json/production-rsc.txt and viewed Next image. This is RSC composition compatibility, not a pure server-only/no-hydration leaf or streaming claim. |

### Spatial evidence

All records nontruncated, monotonic, complete paired coverage, no violating frame/time/interval within sampled contract. Parent Expressive overshoot was permitted and observed. Rule IDs: MDIV-08-contained/prev-order/next-order. No universal no-overshoot oracle.

| Record | Frames | Paired samples/rule | MaxrAFgap | Intermediate evidence | Violations |
| --- | ---: | ---: | ---: | --- | ---: |
| expressive-normal |149|118|45.10ms|20distinct actual heights + native frames|0|
| standard-normal |149|117|45.70ms|19distinct actual heights + native frames|0|
| expressive-reduced |147|96|45.70ms|0intermediate; not required|0|
| actual pointer interruption normal |109|73|44.00ms|2running animations/11.548px before input|0|
| pointer repeat reduced |56|49|42.10ms|125px/0native animations; not required|0|

Raw rectangles/focus/resizes/support in motion-*.json/interruption-*.json; original videos retained. Native recordings25fps; decoded unscaled crops reviewed at entry0.72–1.20s, exit/reopen1.60–3.04s and interruption0.68–1.84s. Native decoder/frame metadata retained. Cadence alone did not earn PASS. These samples do not establish every display frame or sub-frame absence of artifacts.

### Images actually opened with vision tooling

[viewed-images.json](viewed-images.json) is the machine list. Every entry opened via functions.view_image, not merely captured:

- images/chromium-light-standard.png; chromium-narrow-dark-vibrant-rtl-large.png; chromium-resized-short.png.
- images/cross-browser-contact.png: native-size dark standard, in-view RTL/200%vibrant and forced-color crops in3engines.
- images/storybook-playground.png; bounded-dialog-menu.png; production-next-server-menu.png; chromium-emulated-touch.png.
- images/expressive-normal-native-contact.png; standard-normal-native-contact.png; expressive-reduced-native-contact.png.
- images/expressive-normal-native-phase2-contact.png; standard-normal-native-phase2-contact.png; expressive-reduced-native-phase2-contact.png.
- images/interruption-normal-native-contact.png; interruption-reduced-native-contact.png.
- native-frames/expressive-reduced-0.88.png; images/chromium-forced-line-control.png; firefox-forced-line-control.png.

## Anomalies and investigation beyond assertions

**A-01 / MDIV-01/04/09: whole-page axe failures.** Competing explanations: separator semantics, fixture contrast, portalled context, browser/primitive focus guards. Exact repeated targets in investigation-results.json: color-contrast only deliberate native #forced-auto/#forced-none controls; region on surrounding Menu scroll content outside main; WebKit aria-command-name on6BaseUI focus-guard spans[role=button]. Separator-scoped0violations all3engines and equivalent bare HTML scoped control0. Contrast attribution is a harness artifact. This does not approve surrounding infrastructure. Parent retains Menu A-07 best-practice region limitation and a separate shared unnamed-FocusGuard investigation with actual VoiceOver UNVERIFIED. Matching region alone establishes no new Menu/MenuDivider defect. All original assertions/nodes/failure summaries retained; no axe rule disabled.

**A-02 / MDIV-04: WebKit forced-color emulation.** media=true could misleadingly imply full substitution. CSS.supports=false and unchanged native auto/none authored RGB distinguish unsupported adjustment. The line renders white on dark emulation, but genuine UA substitution remains UNVERIFIED. Chromium/Firefox substitute native colors and preserve line pixels. Environment capability limit, not confirmed product defect.

**A-03 / MDIV-03: first narrow image excludes line.** Missing rule/clipping defect/legitimate scroll were considered. After actual scrollIntoView, all3engines show/hit128×1line, preserve order/containment/no x overflow. scrollTop176, scrollHeight2263, clientHeight270 support intentional scrolling. Original image retained, affected visual check rerun in view. Source-supported scrolling, not silently accepted clipping.

**A-04 / MDIV-04: apparent missing thin line in preview.** Original Chromium crop already contains200black pixels at row63; corresponding whole screenshot row254 is black. Direct image/native background/border/forced-adjust controls show black-on-white rule. visual-anomaly-control.json and forced-line-control.json retain discrimination. Preview resampling/evidence-adequacy artifact, not original-image absence; not promoted to a defect.

**A-05 / MDIV-08: rapid timing adequacy.** Fixed45ms delay alone is insufficient motion-start evidence. Synchronized pointer rerun interrupts2running animations at11.548px,73paired samples/maxgap44ms/no violation; reduced125px/0animations,49paired samples. Only synchronized run earns actual in-progress-interruption claim. Original rapid evidence retained.

Examined beyond assertions: actual line pixels, wrapping/separation, rects/hit testing, focus/event counts, close/reopen DOM/ARIA state, clipping/scroll/portal relationships, console, themes and native trajectories. No unexplained separator-specific deviation remains. Surrounding FocusGuard/portal observations stay with parent/shared investigation.

## Component checklist

| Category | Status | Invariants/evidence/rationale/limits |
| --- | --- | --- |
| Functional correctness | PASS | MDIV-01/05/06/07 native props/ref/events/hidden/passive lifecycle3engines. Form/value/reset/disabled N/A. |
| Behavioral correctness | PASS | MDIV-05/07 pointer-first/fresh keyboard-first, actual-running pointer interruption/repeat, no intrinsic activation/duplicates. |
| Visual correctness | UNVERIFIED | MDIV-02/04 viewed thin-line evidence; exact Expressive spacing/vibrant token and true WebKit forced palette gaps. |
| Motion correctness | PASS | MDIV-08 Chromium coupled geometry/native intermediate frames and reduced control. Standalone motion N/A; non-Chromium intermediate fidelity UNVERIFIED. |
| Layout stability | PASS | MDIV-02/03/08 actual containment/order/width/scroll across planned widths and sampled transitions; no sub-frame claim. |
| Accessibility | UNVERIFIED | MDIV-01/04/06 role/orientation/nonfocus/native hidden/scoped axe proven. Actual AT output, true WebKit forced palette and shared FocusGuard investigation unverified. |
| Keyboard interaction | PASS | MDIV-01/05/07 real Tab→native opener→Enter fresh page, Home/End/Up/Down skip, Tabdismissal/later activation. Ordinary Tab reached opener in all3engines; no platform workaround needed here. |
| Touch interaction | PASS | MDIV-05 Chromium emulated390×720/innerWidth390; line tap passive, after-row once. Physical devices UNVERIFIED. |
| Responsive behavior | PASS | MDIV-03 320×568/160px/long/200%text, open resize768×420, in-view scroll/hit all3engines. |
| Integration | PASS | MDIV-03/07/08/09 bounded transformed/hidden parent in Dialog, own boundary visible/usable, built Storybook/productionNext. Not full parent/focus-infrastructure approval. |
| Theme compatibility | UNVERIFIED | MDIV-04 light/dark standard/dark vibrant, expressive/standard/reduced tested; WebKit true forced palette/exact vibrant role unresolved. |
| RTL | PASS | MDIV-03/05 containment/order with long enlarged dark/vibrant RTL in3engines; no own directional key API. |
| SSR and hydration | PASS | MDIV-09 production server-authored /menus resolves client boundary, opens one separator, no hydration errors. Closed portal content absent initial HTML as documented. |
| RSC compatibility | PASS | MDIV-09 actual text/x-component reference/server route/emitted boundary. Client-reference composition only; pure leaf/no hydration and part streaming UNVERIFIED. |
| Browser compatibility | UNVERIFIED | Static semantics/layout/input3actual engines/versions above; true WebKit forced adjustment, other OS/browsers and non-Chromium intermediate motion unverified. |

## Findings and handoff

Confirmed component defects: **none**. Component-specific proposals: **none**. findings.json is an empty schema-valid array; no severity/fix re-verification applies. Parent/shared integration observations retained without duplicate ownership attribution.

Existing-test audit: Menu type tests author MenuDivider; Menu behavioral files/requirement registry have no targeted separator assertion. Coverage gap, not demonstrated defect. Suggested future protections: static role/no focus stop, native hidden vs bare div, attrs/ref/callback forwarding, dynamic-width containment and actual paired parent-motion geometry with requirement IDs. No tests/registry edited.

Baseline candidates/human image review **UNVERIFIED; none generated**. Signoff route/human/review URL/head NOT APPLICABLE to this audit; no approval or /approve-ui-baselines submission.

Remaining unverified: actual AT/VoiceOver, physical touch, native browser/OS high-contrast configurations, unsupported WebKit substitution, exact Expressive spacing/vibrant role, Figma parity, untested browser/OS matrix, every display/video frame or sub-frame certainty, part streaming and pure RSC/no-hydration behavior. No missing evidence is converted to PASS/defect. All owned browsers closed. Audit/backlog only; not release or baseline approval.
