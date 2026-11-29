# UI QA report — FabMenuItem

Task / original requirements: independent catalog QA and actionable backlog, audit only. Original request and execution contract: `../orchestration/original-user-request.md`, `../orchestration/agent-brief.md`.
Component purpose/public contract: one labeled command or native link inside FabMenu; optional decorative icon, disabled/cancelable activation, native attributes/ref, typeahead and ripple option. Host owns menu state and positioning. No native button/form participation or render/component polymorphism accepted by FabMenuItem types.
Worktree: `/Users/abriginets/react-md3e`, main, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`. Reviewer `/root/qa_fab_menu_item`; only this diagnostic directory written. No implementation, tests, baselines or shared services changed.

## UI Invariant Discovery — complete before testing

Initial inventory v1: [initial-inventory.md](initial-inventory.md), mechanically saved `2026-11-28T23:52:23.593Z`. First library UI check `2026-11-28T23:55:42.354Z` (exact authoritative value in [discovery-timing.json](discovery-timing.json)). Initial file preserved; initial hash recorded in summary.json.

All six discovery bases, anatomy/state/input map, counterexamples, all seven invariant categories, individual preconditions/outcomes/sources/exceptions/verification criteria, finite matrix and motion envelopes are recorded in the initial inventory. Source access: exact official FAB-menu overview/specs/guidelines/accessibility loaded article-ready HTTP200 in Chromium, plus pinned AndroidX implementation and FabMenuBaselineTokens v0_14_0 at `33b3d2d28722bf91670634ab0e707192330de497`. Access/revision/404-to-corrected-source history: `sources/access.json`, `sources/token-access.json`. APG Menu, HTML hidden and WCAG resize-text/reflow/focus-visible consulted. Figma not accessed and parity not claimed.

Prior exposure: design/architecture coverage prose and source filenames were disclosed, but no component implementation/results/images/tests read before discovery. Deferred parent leads received only after initial saved: root positioning/clipping, shared intrinsic-size fallback and callback-container leads. They were not used as item correctness oracles. FabMenu root has a separate audit; this report does not duplicate its matrix or attribute its defects to the passive item.

| Discovery basis | Inventory source/expectation |
| --- | --- |
| Official specification | Native-inspired pill anatomy, required label, consistent insets, RTL, rounded shape; web Menu adaptation. Exact article-ready sources and pinned56/24/8/4 measurements in initial inventory. |
| Component purpose | Each related command remains identifiable, reachable and activates once; unavailable commands remain discoverable/inert. |
| Public contract | fab/menu design API and public types: wrapping, cancelable onClick, href/ref/native attrs, controlled host ownership. |
| Spatial relationships | Item hugs content, trailing edges align, glyph/icon size preserved during reveal, content readable within actual rounded mask. |
| User interactions | Fresh pointer/keyboard entry, arrows/typeahead, cancellation, disabled, Tab/Shift+Tab, Escape, touch and links. |
| General UI quality | Readability/enlargement/reflow/focus; native-hidden comparison; evidence adequate only with actual images/input/geometry. |

| Invariant category | IDs |
| --- | --- |
| geometry | FMI-G1, FMI-M1 |
| layout | FMI-L1 |
| motion | FMI-M1 |
| visual | FMI-V1 |
| state | FMI-S1 |
| interaction | FMI-I1, FMI-I2 |
| integration | FMI-X1, FMI-X2 |

Amendments are append-only in [amendments.md](amendments.md), with mechanical timestamps, sources and affected reruns. A01 adds paint-level rounded-mask inspection to the pre-existing readability invariant after observation; it does not change bounds. A02 corrects recorder selectors without changing criteria. A03 corrects the WebKit native Tab-entry assumption. A04 distinguishes font loading from transform scaling through native controls and an explicit-font-load rerun. The initial0.75px tolerance,50ms rAF gap,3 paired samples and12% permitted width overshoot were retained.

## Execution and invariant results

Actual engines on macOS arm64: Chromium156.0.8078.4, Firefox157.0, WebKit27.2; Node26.13.1/npm11.20.0 via asdf. Firefox used per-agent `CFFIXED_USER_HOME` workaround supplied by orchestration; no real HOME/user data altered. Viewports1024×768,320×640,640×320 and390×844; CSS viewport asserted; device scale1. Light/default primary, dark forest secondary, dark expressive tertiary; RTL with200% text, forced-colors emulation, expressive/standard motion and reduced motion. Emulated touch is not physical iOS/Android.

Commands: `asdf exec node <this-directory>/source-access.mjs`, `behavior.mjs` (35 scenarios), `investigate-v2.mjs` (9 controls), `hidden-keyboard.mjs` (3 synchronized hidden crossings), `keyboard-webkit.mjs`, `motion.mjs` (retained invalid selectors), `motion-v2.mjs`, `font-control.mjs`, `motion-v3-font-preloaded.mjs`, `review-media.mjs`, `review-media-exit.mjs`, `corner-contact.mjs`, plus native Node SSR/directive inspection retained in ssr-static.json. All local HTTP/browser operations used authorized escalation. Source modules are immutable harness-v1/v2, each verified by data-harness-version; built public package imports only. No global tests/builds/formatters/baseline updates run.

| Invariant / version | Status | Expected vs observed / evidence | Adequacy / limits |
| --- | --- | --- | --- |
| FMI-G1/v1 | PASS | Settled ordinary actions min56px, icon24px, padding16px24px, icon gap8px, item gap4px, natural width and round shape; center hit tests. behavior.json pointer/geometry, themes, investigation short controls; viewed theme sheet/default shots. | Narrow settled/default-content scope. Long paint containment separately FAIL. |
| FMI-L1/v1+A01 | FAIL | Multiword/unbreakable text wraps,320px page has no horizontal overflow, End reveals last item after landscape resize. But tall wrapped pill clips first-row glyphs inside its own rounded mask. FMI-F01; investigation.json, media-review.json, corner-comparison image. | First pill288×416 wholly inside509px popup; not lower-content viewport scrolling. Supported web long/enlarged-content stress, not nominal concise native composition. |
| FMI-V1/v1+A01 | FAIL | Ordinary light/dark/color-family/disabled/focus/forced-color states readable; nine scoped axe scans zero violations. Rounded-mask text clipping violates supported readability. | No Figma/pixel parity, full AT output or pressed-state visual signoff. Native forced-colors emulation differs by engine. |
| FMI-S1/v1 | PASS | Exactly one callback/close request per accepted click/tap; disabled zero callbacks, no href; false/preventDefault keep open and cancel links. Controlled host retaining open respected. keyboard-webkit correction confirms keyboard cancellation. | No item-owned value/reset contract. Double-click canceled item produces two physical click callbacks as intended. |
| FMI-I1/v1+A03 | PASS | All three engines: keyboard-first ArrowDown first item; arrows include disabled; Home/End/typeahead; Enter/Space cancellation; Escape returns toggle; actual Tab exits to after and Shift+Tab to toggle. Pointer-first initially focuses popup. Icons absent from accessible names. | Original WebKit two-Tab attempt is invalid and retained; native-control Tab order proves why. Corrected fresh-page keyboard evidence in keyboard-webkit.json/image. No AT output claim. |
| FMI-I2/v1 | PASS | Native A root href/target/rel/title/data/ref forwarded; accepted link changes hash, canceled/disabled do not; equivalent bare anchor navigates. hidden matches bare hidden div: display:none,0rect, absent ARIA tree, no action; Home/End controls exclude it. hidden-keyboard.json additionally verifies Home→one, Down→last, wrap→one, Up→last in all3 engines after actual handoff. | download=false omission observed; actual downloads, target=_blank and all native attribute permutations UNVERIFIED. No accepted native-button/function-render API; those tests NOT APPLICABLE. |
| FMI-M1/v1+A02+A04 | UNVERIFIED | Chromium expressive/standard entry+exit/interruption meet paired local-envelope/glyph/icon/gap constraints; normal actual intermediate widths exist, and native entry/exit sheets viewed. Reduced geometry passes. Firefox/WebKit intrinsic width snaps:0 actual intermediate widths despite adequate rAF; native sheets agree. | Not motion PASS from cadence alone. Documented modern-feature limitation; FMI-P01 is low proposal, not guaranteed-browser regression. Firefox initial font-swap violations reproduced natively and removed by exact font preload. Parent viewport drift is separately routed, not item attribution. |
| FMI-X1/v1 | PASS | Constrained200px overflow-hidden/transformed parent and nested Dialog action reachable; End+Enter fires once; Dialog remains open; portal theme/RTL and resize work in exercised settled scope. behavior.json. | Full parent trajectory, arbitrary custom-container lifecycle and every integration permutation outside this item audit; no blanket popup-positioning signoff. |
| FMI-X2/v1 | UNVERIFIED | Native Node SSR root import/render succeeds; passive item emitted wrapper lacks use-client and delegated control has directive. Production Next/fabs server-authored item composition opens with correct names and no hydration/page console errors. | Actual Node/Chromium route evidence only; cold react-server module graph, item-specific streamed arrival and other-engine production hydration not separately run. |

Motion evidence: v2 Chromium entry66/65 paired samples, exit30/33 for expressive/standard; max gaps40.4/40.1ms entry and20.1/21.8ms exit; no violations. Expressive peak169.531px vs155.125px target (≈9.29% overshoot, permitted12%); standard155.344px. Normal entry10/9 intermediate poses, exit10/8; interruptions finish155.125px with zero local violations. Reduced exit5 paired frames; no interpolation demanded. WebKit entry/exit adequate≤34/28ms, zero local violations, zero width intermediates. Firefox explicit-font-load rerun adequate21/16ms normal,19/11ms reduced, zero violations, zero width intermediates. All recordings nontruncated. Full per-rule coverage and raw timestamps in motion-analysis-v2.json/v3 and motion/*.json. No sub-frame certainty; native sheets sample retained decoder frames, not every video frame.

## Anomalies and investigation beyond assertions

- **A01 / FMI-L1,V1 — confirmed defect FMI-F01, medium/P2.** At320px and200% text, long first pill fits inside popup but rounded overflow clip cuts upper glyph paint. Initial geometry centers/ranges all passed, illustrating that rectangles do not prove paint containment. Competing explanations: intentional popup scrolling, consumer fixed width, animation, font swap, rounded mask. Reduced motion/default sizing, same geometry before/after changing only overflow, and three-engine pixel/vision controls discriminate the mask.274/259/254 changed top-cap pixels; Chromium(73,44) changes from[207,200,211] to restored label[73,60,108]. Reported scope is the library's explicit wrapping/long-label contract plus derived enlarged-text readability. Concise56px labels are a valid passing counterexample; official native guidance alone does not mandate this extreme composition. Fix not attempted; independent rerun required.
- **A02 / FMI-M1 — recorder artifact.** First run used #label-one/#icon-one but harness exposes data-testid; analyzer threw TypeError before verdict. All raw frames/video and original script retained. Corrected v2 selector run retains every spatial criterion and supplies adequate paired rectangles. No inference of component correctness from merely fixing recorder.
- **A03 / FMI-I1 — fixture oracle artifact.** Initial two-Tab WebKit path never opened menu. Equivalent bare controls show native plain buttons/links skipped but explicit tabindex button and input reached; corrected real-keyboard first Tab reaches FAB, then ArrowDown and full navigation/cancellation/exit pass. Original invalid rows/images remain in behavior.json. This is not an item keyboard defect.
- **A04 / FMI-M1 — intended native font loading, adequately discriminated.** First Firefox normal and reduced entry each had one78.283×20 text sample vs75.117×19 settled. Bare same-font span changes76.683×20→73.517×19 while fontReady false→true: identical3.167px/1px delta (component tracking accounts for absolute width). Exact50016pxRoboto preload removes all violations under unchanged limits. Document fonts.ready before portal mount did not request its weight. No transformed glyph defect confirmed; compare within a loaded font phase.
- **A05 / FMI-M1 — documented unsupported intrinsic interpolation / proposal FMI-P01.** Firefox/WebKit CSS.supports false and0 width intermediates in both directions, native real-clock video agrees. Cadence adequate cannot create interpolation. Modern-CSS/no-untested-browser guarantee makes fallback policy an improvement/research proposal. Share parent group `intrinsic-size-motion-fallback`; do not duplicate guaranteed regression claims.
- **A06 / integration observation routed to parent.** Native Chromium entry/exit frames show temporary outward item/popup travel and viewport clipping, matching the parent-disclosed root FM-F01 lead. This report does not infer an item cause or repeat root matrix; own paired trailing-to-popup/content-size constraints still hold. Global parent trajectory is not signed off here.
- **Native hidden / intended behavior.** No unexpected rendering: bare and item controls display:none with0rect, item absent from menu snapshot; no callbacks. Reached visible Home/End entries exclude hidden item. No hidden defect filed.

Console/event/focus/hit-test observations beyond assertions: zero pageerrors/console warnings/errors across35 behavior scenarios; exact event counts/cancellation, native hash navigation, disabled paths, accessible names, per-item hit centers and long text line boxes inspected. Center hit probes did not detect rounded edge paint loss; native images and discriminating control did. No other item-attributable anomaly found in the finite matrix.

## Component checklist

| Category | Status | Evidence / rationale / limit |
| --- | --- | --- |
| Functional correctness | PASS | FMI-S1,I2; action/cancel/disabled/controlled-host/native href/ref/hidden scope; actual download not run. |
| Behavioral correctness | PASS | FMI-S1,I1,X1; fresh entry, exits, focus, cancellation, repeated action and Chromium interruption scope. |
| Visual correctness | FAIL | FMI-L1,V1 / FMI-F01; viewed rounded-mask paint loss. Ordinary states/theme/forced colors observed; pressed/ripple visual choreography not isolated. |
| Motion correctness | UNVERIFIED | FMI-M1; Chromium own local contracts pass, FF/WK lack intrinsic-width interpolation; no blanket parent trajectory or fallback motion approval. |
| Layout stability | FAIL | FMI-L1 paint clipping despite valid outer boxes; font-phase artifact discriminated; intermediate local geometry sampled. |
| Accessibility | FAIL | FMI-F01 supported enlarged text loses glyph paint. Names/roles/keyboard/disabled/hidden and9 scoped axe scans pass; AT not run. |
| Keyboard interaction | PASS | FMI-I1; all3 engines real keyboard-first arrows/typeahead/activation/cancel/Tab/Shift+Tab/Escape, WebKit corrected control retained. |
| Touch interaction | PASS | FMI-S1;3-engine390px emulated touch zero disabled action, canceled kept open, accepted once; no physical device claim. |
| Responsive behavior | FAIL | FMI-L1/FMI-F01; compact/200% long-content paint clipping; reflow/resize/vertical access otherwise observed. |
| Integration | PASS | FMI-X1; scoped settled constrained/transformed parent and nested Dialog action evidence; no root motion signoff. |
| Theme compatibility | PASS | FMI-V1/X1 ordinary content light primary/dark forest secondary/dark expressive tertiary, both motion schemes represented, scoped axe/vision evidence. |
| RTL | UNVERIFIED | Mirrored icon/text geometry and long200% RTL/resize observed; independent corner proof used LTR stress. Full localized Arabic keyboard/paint matrix not executed. |
| SSR and hydration | PASS | Node render and production Next/fabs server-authored composition, Chromium hydrated actions, zero console errors; other-engine production hydration not run. |
| RSC compatibility | UNVERIFIED | Passive wrapper/delegated client directive and real server-authored Next composition evidenced; isolated react-server/streamed item arrival unexecuted. |
| Browser compatibility | FAIL | FMI-F01 reproduced Chromium156.0.8078.4/Firefox157.0/WebKit27.2 on macOS arm64; normal intrinsic fallback separately proposal/UNVERIFIED. |

NOT APPLICABLE subchecks: native form submission/fieldset/defaultValue/reset (no form-owning API); native button and intrinsic/function-component polymorphism (public type accepts native div attrs plus explicit href only); item-owned selection/settings/submenu/container-transform state (excluded from API). No15-row category is wholly inapplicable because this action is interactive and integrated.

## Findings and handoff

1. **FMI-F01 — medium/P2 confirmed visual defect:** FabMenuItem clips long enlarged labels at rounded pill corners. Exact reproduction, native control, root cause, source and acceptance/regression criteria in findings.json. Fix identity: none (audit-only). Independent post-fix re-verification: UNVERIFIED; retain initial contract and stress case plus ordinary56px/RTL/reduced/source-approved shape checks.
2. **FMI-P01 — low/P3 improvement proposal:** define an intrinsic-width-motion fallback for engines without interpolate-size. Real behavior independently measured; expected browser-support policy remains unresolved. Consolidate with parent group, not a new confirmed browser regression.

Oracle/test gaps: existing FAB-menu tests exercise parent controls and normal labels but do not establish rounded-mask glyph paint containment for tall wrapped content. Their snapshots/green assertions were not oracles. Add paint/vision or robust rounded-mask containment regression with text200%/320px and fully visible item, plus native control. UI requirement seed inventory has no FAB-specific IDs; keep local IDs until parent adds an authorized registry entry. Methodology improvements: preload the actual portalled font weight, verify selectors have paired matches before interpreting recorder, derive keyboard entry from native platform controls, and distinguish rounded-mask paint from center hit/rect checks.

Images actually viewed: authoritative32-file list in summary.json (original/default/control screenshots, theme contact sheet, corrected keyboard, forced colors, Storybook/production and16 native entry/exit sheets). The nine theme originals were viewed via the labeled contact sheet. Images merely captured but not opened are not visual signoff.

Accessible references: https://m3.material.io/components/fab-menu/overview; /specs; /guidelines; /accessibility (exact URLs in source access JSON); pinned AndroidX FloatingActionButtonMenu.kt/FabMenuBaselineTokens.kt URLs in initial inventory/access logs; https://www.w3.org/WAI/ARIA/apg/patterns/menu/; https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute; https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html; /reflow.html; /focus-visible.html.

Baseline candidates/human image/diff review: UNVERIFIED and not requested/generated; no approval issued. Remaining unverified: normal FF/WebKit interpolation/fallback policy, full parent motion, item-streaming/react-server cold graph, AT output, real mobile/Windows forced colors, physical keyboards/devices, full browser/theme cartesian set, actual downloads/new-window behavior, item-specific ripple/pressed choreography, Figma/pixel parity and production-other-engine hydration. No performance-budget or velocity-preservation claim. Overall **FAIL** because FMI-F01 is confirmed; no release approval.
