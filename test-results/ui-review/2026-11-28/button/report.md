# Independent Button UI QA report

Original task: comprehensive catalog audit and actionable backlog only; no component/test/baseline fixes.
Reviewer: /root/qa_button. Audited HEAD: 7d51532e4ab8785c9ccca063079a47de7272f435. Scope: public Button, five variants/five sizes, state, polymorphic composition, loading, interaction, responsive text, native CSS motion, themes and production consumer.

## UI Invariant Discovery

Initial inventory v1: [initial-inventory.md](initial-inventory.md), saved 2026-11-28T19:27:20Z (filesystem timestamp preserved). First UI check: 2026-11-28T19:28:51.810Z. Discovery consulted all six bases, anatomy/state/input map, all seven categories, counterexamples, 15 falsifiable invariants, boundary matrix and predeclared 0.5px geometry/100ms cadence criteria. Prior exposure: public docs/types and inherited infrastructure context only; no implementation/results/images before saving. Full inventory is retained unchanged.

## Amendments and anomaly investigation

- R1, after observing broad-fixture overflow: original 280px parent sat inside a padded region only256px wide at320px. Competing explanation was fixture-created overflow. Original screenshots/logs retained. New boundary.html/tsx removes body margins, uses16px outer padding and an explicitly280px parent fully inside320px. Same text overflow reproduces in all engines; only corrected isolated measurements establish BTN-F02. No tolerance weakened.
- R2, after custom component observation: generic ElementType/public forwarding contract implies custom non-native components must retain actionable semantics just as intrinsic non-native components do. Added function-vs-string control under BTN-A11; no component CSS changed. Both focus, only intrinsic fires Enter/Space; Base UI warning plus source line110 establishes mechanism. BTN-F01 confirmed, not an unresolved expectation.
- R3: initial Firefox launch failed on macOS profile/app-data lookup. results.json/run.log retain failure. firefox-audit.mjs repeats identical checks using separate CFFIXED_USER_HOME; actual Firefox157 runs complete. Browser infra issue is not a component defect.
- R4: original extended-hit click used offscreen geometry and produced no callback. Followup scrolls target into view before hit-testing/real click; target-one hits6px above visual top, and adjacent target-two center activates independently. Initial failed attempt retained; corrected target contract passes scoped case.
- R5: nested Dialog closes visually but focus remains on dialog-close even after role hidden. Competing explanations: explicit-trigger/finalFocus contract vs parent focus-restoration defect. No evidence assigns cause to Button. Parent notified with raw followup-results.json; BTN-A12 focus restoration stays UNVERIFIED and no Button Issue is created for this anomaly.
- Documentation anomaly BTN-F03 is directly established by two contradictory statements in the same public document; no screenshot is necessary for that text discrepancy.

## Execution and environment

macOS arm64; Node 26.13.1; Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Firefox used isolated CFFIXED_USER_HOME workaround. Built public package at 7d51532e4ab8785c9ccca063079a47de7272f435.
Scripts: audit.mjs (Chromium/WebKit, Firefox failed launch retained), firefox-audit.mjs (successful Firefox repeat), isolation.mjs (three-engine minimal controls), followup.mjs (real hit testing/press-unmount/Next SSR-hydration), evidence-sheet.mjs (contact sheet assembled from actual captures/raw results). Commands used asdf exec node; logs/raw JSON retained. No existing suite was treated as oracle, no baseline candidates generated. Existing Button tests were read only AFTER discovery and new behavior observation to identify missing regressions.

Geometry results: five expected heights32/40/56/96/136px in every engine. Native default pointer/Enter/Space → three callbacks and no submission; explicit submit → one submission. Frozen selected=false remains false; native/custom href links retain link role/path. Loading exposes busy/disabled, preserves DOM label and identical button/neighbor boxes. Static axe #controls reports0 violations for each executed engine. This does not override BTN-F01 or manual text defect.

Motion spatial evidence: all six normal/reduced runs nontruncated,42–79 actual paired frames, maximum gap13ms Firefox,17.2ms Chromium,46ms WebKit, zero width/relative-neighbor violations under shared analyzeSpatialConstraints. Native50/140ms press captures actually viewed show native state/ripple/corner changes; reduced transition computed none. This establishes sampled bounding stability only, not a complete continuous trajectory/selection/interruption signoff. Rapid8click cleanup leaves0 ripple ink nodes all engines. Chromium unmount-during-press leaves0 ink nodes; touch tap fires once. No physical touch or native video-continuity claim.

Production Next /: JS-disabled HTTP200 emits styled native server button, height40, RGB72,103,56. Fresh hydrated Chromium has no pageerrors, clickCount1, controlled Favorite selected=true, normal button submissions0 and explicit submit1. Screenshots inspected.

## Per-invariant results

| ID | Status | Scope/evidence/limits |
|---|---|---|
| BTN-A01 | FAIL | Native/string-div sequences pass; custom component fails keyboard via BTN-F01. |
| BTN-A02 | PASS | Frozen false remains false through pointer/Space; consumer toggled Favorite true in production fixture. |
| BTN-A03 | UNVERIFIED | Native loading busy/disabled, stable DOM label and blocked pointer pass; all disabled/loading custom-link keyboard combinations not exercised. |
| BTN-A04 | PASS | All five default heights match within predeclared0.5px; viewed matrix recognizes five variants. Official detailed pixel/Figma parity unverified. |
| BTN-A05 | PASS | Corrected Chromium xsmall target hits6px above surface; adjacent center independent. Broader target-overlap layouts not claimed. |
| BTN-A06 | PASS | Loading endpoint button and adjacent-neighbor boxes identical in three engines; all intermediate loading frames not sampled. |
| BTN-A07 | FAIL | Corrected three-engine 200% localized fullWidth evidence, BTN-F02. |
| BTN-A08 | PASS | Sampled press/release paired bounding envelopes in all engines; no truncation/cadence violation; scope is boxes/neighbor relationship, not every ripple pixel. |
| BTN-A09 | UNVERIFIED | Reduced transition none and reviewed normal/reduced intermediate screenshots; complete continuous trajectory and every selection path not captured. |
| BTN-A10 | PASS | Viewed real keyboard focus with disableRipple, Chromium forced-colors boundary/focus, ordinary disabled distinction. All browser OS forced-color mappings not claimed. |
| BTN-A11 | FAIL | Custom function non-native composition loses semantics, BTN-F01; native/custom href paths pass executed cases. |
| BTN-A12 | UNVERIFIED | Dialog action works; restoration anomaly retained for owning component attribution. |
| BTN-A13 | UNVERIFIED | Viewed light/dark/RTL and forest scopes; full combinations and measured icon order not exhaustive. |
| BTN-A14 | UNVERIFIED | Rapid presses cleanup all engines and Chromium unmount/tap pass; touch cancellation not run. |
| BTN-A15 | PASS | Executed production SSR/hydration/automatic compiled styles and intended client boundary; full streaming/package matrix not rerun. |

## Component checklist

| Category | Status | Actual evidence and limits |
|---|---|---|
| Functional correctness | FAIL | Native/form/controlled/loading behavior passed executed cases; custom non-native component keyboard action fails BTN-F01. Generic action support not universally valid. |
| Behavioral correctness | FAIL | BTN-F01; rapid press cleanup/unmount passed Chromium; nested-dialog restoration unresolved (parent-specific attribution). |
| Visual correctness | FAIL | BTN-F02; native matrix/Storybook/light/dark/RTL/forced-color images actually viewed; full official spec unavailable. |
| Motion correctness | UNVERIFIED | Pressed bounding stability and normal/reduced samples passed all three engines (42–79 paired frames, maximum gap46ms, no truncation/violations); pressed50/140 native captures viewed. Full selection/loading/interruption trajectory and native video continuity not comprehensively recorded. |
| Layout stability | FAIL | BTN-F02 enlarged text escapes bounds. Loading endpoint button and neighbor boxes unchanged; pressed paired rectangle constraints passed. |
| Accessibility | FAIL | BTN-F01 keyboard/role and BTN-F02 perceivability. Axe #controls had zero violations in executed three-engine scans; it did not establish custom-div action semantics. |
| Keyboard interaction | FAIL | BTN-F01; native buttons and string-div Enter/Space and custom href link Enter worked, native frozen toggle remained false. |
| Touch interaction | UNVERIFIED | Chromium emulated 390px touch tap fired exactly once; physical devices, touch scrolling/cancellation and other engines not exercised. |
| Responsive behavior | FAIL | BTN-F02 confirmed all engines; 320px viewport and 200% text; original matrix fixture overflow isolated before attribution. |
| Integration | FAIL | BTN-F01 custom composition failure; native form + custom routing anchors work; constrained parent BTN-F02; nested Dialog focus restoration remains unverified/assigned to owner. |
| Theme compatibility | PASS | Executed default light/dark RTL and production forest/static/nested theme states render with expected distinct colors. Scoped only to viewed/tested themes; all arbitrary token overrides not claimed. |
| RTL | UNVERIFIED | Dark RTL native screenshots viewed all engines; base layout usable. Enlarged localized RTL and every icon/variant ordering combination not exhaustively measured. |
| SSR and hydration | PASS | Production Next / HTTP200 with JS disabled: native server Continue button height40 and styled RGB72,103,56. Fresh JS consumer hydrated without pageerrors, clickCount1, selected=true, normal form count0 then submit1. Chromium only. |
| RSC compatibility | PASS | Production RSC page imports built Button, emits native HTML; Button intentional use-client boundary preserved in source/built graph. Scope is executed production route; full streaming/bundler matrix not rerun. |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0 (isolated CFFIXED_USER_HOME workaround), WebKit27.2: same two defects. Other OS/browser versions and native iOS unverified. |

## Findings

### BTN-F01 — [Button] Custom non-native components lose the button role and keyboard activation

accessibility; high/P1; confirmed. Invariants: BTN-A01, BTN-A11.

The generic component prop accepts a custom component that forwards DOM props and refs. When that component renders a div, the result is focusable but has no button role and Enter/Space do not invoke onClick. An equivalent component="div" has role="button" and both keys activate. This makes an accepted composition inaccessible to keyboard and assistive-technology users. Reproduced independently in all three engines.

Expected: Both supported non-native compositions expose role=button and activate exactly once for Enter and once for Space, while retaining disabled behavior. If an explicit nativeButton contract is necessary, expose and document it rather than silently choosing incorrect semantics.

Actual: String div: role=button, two callbacks. CustomDiv: tabindex=0, no role, zero callbacks. All engines emit Base UI warning that nativeButton=true expected a native button.

Root cause: button.component.tsx:110 sets nativeButton=true for every non-string component. A function/forwardRef component can render a non-button element, so Base UI omits its non-native semantics and keyboard adapter.

Reproduction, evidence, sources, suggested solution, acceptance criteria and regression recommendations are fully specified in findings.json.

### BTN-F02 — [Button] Full-width labels overflow their surface and viewport when text is enlarged

visual defect; medium/P2; confirmed. Invariants: BTN-A07.

A normal localized label fits its full-width button at 100% text but becomes partly invisible at 200%. The root maintains its fixed height/width and centered nowrap label, so text extends beyond the filled surface in white and beyond the left viewport edge. The corrected isolated fixture has a 280px parent fully within a 320px viewport; this is not caused by an oversized parent or the matrix stress fixture.

Expected: Text enlargement and ordinary localized full-width content should remain readable without losing label portions outside the button surface or the viewport. A documented wrapping, resizing, or accessible overflow strategy may satisfy this; unconstrained long content need not stay single-line.

Actual: At 200% in Chromium: button x17..295, width278px; parent x16..296; label x−53.28..365.28, width418.56px. Leading text is outside the scroll origin and white text outside the purple surface is effectively invisible. Firefox and WebKit reproduce the same geometry/appearance. At 100% the whole label fits.

Root cause: button.styles.ts sets fixed blockSize and whiteSpace:nowrap on the root; fullWidth only sets inlineSize:100%, while the centered label has no fitting/wrapping/overflow strategy.

Reproduction, evidence, sources, suggested solution, acceptance criteria and regression recommendations are fully specified in findings.json.

### BTN-F03 — [Button] Reconcile documentation that denies implemented loading and link APIs

API inconsistency; low/P3; confirmed. Invariants: BTN-A03, BTN-A11.

The public Button guide says there is no synthetic loading UI or link polymorphism at lines 33–34, but its Loading and navigation section documents loading/loadingIndicator/href/component and the public types and executed browsers implement them. The main API table also omits these added props. Consumers receive contradictory guidance about available APIs.

Expected: The public guide and API table consistently describe supported loading, navigation, fullWidth and component/ref semantics and distinguish intentional unsupported APIs.

Actual: One paragraph explicitly denies loading/link support that the same document later describes and the built package implements.

Root cause: The original exclusion paragraph/API table were not fully reconciled when the Loading and navigation section was added.

Reproduction, evidence, sources, suggested solution, acceptance criteria and regression recommendations are fully specified in findings.json.

## Images actually inspected

- `test-results/ui-review/2026-11-28/button/chromium-normal.png`
- `test-results/ui-review/2026-11-28/button/chromium-large-text.png`
- `test-results/ui-review/2026-11-28/button/chromium-no-preference-press-50.png`
- `test-results/ui-review/2026-11-28/button/chromium-no-preference-press-140.png`
- `test-results/ui-review/2026-11-28/button/chromium-reduce-press-50.png`
- `test-results/ui-review/2026-11-28/button/chromium-forced-colors.png`
- `test-results/ui-review/2026-11-28/button/chromium-isolated-100.png`
- `test-results/ui-review/2026-11-28/button/chromium-isolated-200.png`
- `test-results/ui-review/2026-11-28/button/firefox-isolated-200.png`
- `test-results/ui-review/2026-11-28/button/webkit-isolated-200.png`
- `test-results/ui-review/2026-11-28/button/chromium-custom-component.png`
- `test-results/ui-review/2026-11-28/button/storybook-variants.png`
- `test-results/ui-review/2026-11-28/button/firefox-no-preference-press-50.png`
- `test-results/ui-review/2026-11-28/button/firefox-no-preference-press-140.png`
- `test-results/ui-review/2026-11-28/button/firefox-reduce-press-50.png`
- `test-results/ui-review/2026-11-28/button/webkit-no-preference-press-50.png`
- `test-results/ui-review/2026-11-28/button/webkit-no-preference-press-140.png`
- `test-results/ui-review/2026-11-28/button/webkit-reduce-press-50.png`
- `test-results/ui-review/2026-11-28/button/chromium-dark-rtl.png`
- `test-results/ui-review/2026-11-28/button/next-no-javascript.png`
- `test-results/ui-review/2026-11-28/button/next-hydrated.png`
- `test-results/ui-review/2026-11-28/button/contact-sheet.png`

## Accessible sources

- Official M3 specs URL: JavaScript-only shell in web tool; no detailed conformance claim.
- Official Android Button guide (accessed2026-11-28): variants/Expressive sizing/toggles; platform adaptation recorded in initial inventory.
- W3C APG button role and keyboard pattern (accessed2026-11-28).
- W3C WCAG2.2 Understanding Resize Text (accessed2026-11-28): independent content-perceivability rationale; this is not a full site WCAG certification.
- Public docs/types at audited HEAD; implementation read after inventory for root-cause analysis.

## Methodology gaps

- Existing polymorphic tests cover component="div" and custom routing anchors, but not a function component producing a non-native element; typeof component is not a DOM semantics oracle.
- Existing Button screenshots/default axe scans do not cover fullWidth localized labels at 200% text or infer the intended action role of a focusable div.
- The shared bounding-rectangle recorder does not sample border-radius; geometry PASS cannot establish pressed-shape interpolation without separate native frames or dedicated style samples.
- The initial diagnostic fixture had a fixed 280px parent inside only256px of padded space; the audit retained it and used a corrected isolated 280px-inside320px control before confirming component overflow.
- Axe zero violations did not detect the missing intended button role on a focusable custom div; real input and public-contract-derived semantics checks are necessary.

## Remaining UNVERIFIED

- Full JS-only Material button specification details and Figma parity (no access claimed).
- Canonical Linux screenshot comparisons and baseline signoff; none updated or approved.
- Physical touch devices, assistive technologies, real iOS/Safari, other OS/browser versions.
- Touch-scroll cancellation, all rapid disable/selection/loading transitions, complete normal-motion native video continuity.
- Nested controlled Dialog automatic focus-restoration behavior without an explicit trigger prop: activeElement remained close button after hidden; attribution/contract unresolved and parent notified.
- Arbitrary theme overrides, every RTL/enlarged-text/variant/icon composition and full package streaming/bundler/performance checks.

Overall: FAIL (two user-facing implementation defects plus a confirmed documentation/API inconsistency). No fixes, baseline updates or approvals performed. Parent owns consolidation and Issue creation.

## Cache-control adequacy recheck — 2026-11-28T19:43:12Z

R6 (post-observation infrastructure amendment): another component auditor found Vite7 excludes test-results from normal file watching, so edits to an already-served diagnostic TSX can remain cached. Original Button findings used boundary.tsx, a newly created minimal fixture, whose recorded actual DOM already contained the corrected German label/280px parent/custom-div control. To independently eliminate remaining cache uncertainty, created NEW immutable button-cache-control-v2.tsx and matching new HTML, with actual React-rendered data-harness-version="button-cache-control-20261128-v2". No implementation files, original inventory or prior evidence changed. SHA256 a9d68aa7773282b9195c2bb8892a09e1b0dd9e00c45e5bca67c81b400a72381a.

Executed only focused controls in Chromium156.0.8078.4, Firefox157.0 and WebKit27.2; every actual DOM had the expected new version marker and localized label. At16px root text, label209.28px fits button278px; at32px root text, label418.56px spans x−53.28..365.28 while the280px parent spans x16..296 inside320px viewport. Intrinsic div role=button and2 keyboard callbacks; custom function div role absent and0 keyboard callbacks. Both confirmed findings reproduce unchanged. Raw evidence: cache-control-results.json, cache-control-recheck.mjs, fresh module/HTML and three *-cache-control-v2-200.png images, all three images actually viewed. Existing finding severity/scope unchanged; original results remain retained.

Owning Dialog auditor separately reports accepted-close restoration did not reproduce as a defect across24 matrix cases and3 production controls (see dialog/report.md). The Button observation therefore does not become an Issue; it remains a local earlier unsettled observation and does not earn a newly executed Button PASS from another agent's controls.

## Native hidden focused discovery amendment R7 — saved 2026-11-28T21:19:09Z, before this check

Scope added by orchestrator: ordinary native hidden=true forwarding, not hidden="until-found". Exposure: parent reports Surface/AppBar hidden behavior and Typography positive control; this is not a blind discovery. No Button hidden UI results observed before this amendment. Original initial-inventory.md remains unchanged.

BTN-A16 (integration/state/layout/interaction/visual): under default Button styling with no consumer display override, hidden=true should suppress the root's presentation and remove it from ordinary rendered geometry, user focus/navigation and activation paths, consistently with an equivalent bare native button/anchor; hidden=false should retain the ordinary usable action. Source: HTML Living Standard, last updated2026-11-27, §6.1 https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute accessed2026-11-28: hidden is an irrelevant/non-rendered state, implemented through CSS; authors must preserve its intended styling. Public ButtonProps inherits native DOM props and documentation promises native behavior. This is a public native-prop preservation invariant, not a claim that CSS is forbidden to override hidden.

Legitimate exception/counterexample: a consumer explicitly authors display rules to reveal a hidden element; that intentionally changes CSS presentation and is excluded. No such override will be supplied here. Hidden-until-found and hidden descendants inside otherwise active controls are excluded. Tolerance: native hidden control must have zero client rectangles and zero-sized bounding box (no rounding tolerance needed); keyboard/pointer outcomes are exact event counts. Method: fresh immutable hidden-native-v3.tsx/HTML with actual React-rendered version marker, all3engines, native button/anchor controls, default and fullWidth/href Button roots, hidden true/false, rendered rect/display, native focus attempt, actual Tab sequence, pointer hit/callback if rendered, and accessibility snapshot/role query evidence. New screenshots must actually be viewed. No implementation/test/baseline changes.


### R7 execution — native hidden=true confirmed FAIL

First UI check2026-11-28T21:19:58.994Z after the preceding source-backed discovery amendment. Fresh immutable module/HTML and actual DOM version marker verified in all3engines. No consumer display overrides on native or library roots. All3hidden library roots (default/fullWidth/href) have display:inline-flex, one rendered rectangle and40px height; every root accepts native focus/pointer callbacks and is present in the captured ARIA snapshot. Default/fullWidth buttons appear in actual Tab navigation in all3engines. Hidden links also appear in Chromium/Firefox navigation; WebKit's macOS link-tab policy differs and is not treated as a separate defect. Bare native hidden button/anchor controls have display:none, zero geometry, no native focus and empty ARIA snapshots. Hidden=false native/library controls render normally.

Disposition: BTN-A16 FAIL / confirmed defect BTN-F04, medium/P2; default library display rule overrides native hidden styling. Intentional consumer display overrides are a legitimate exception but absent here. No inference about other components beyond Button. All3browser screenshots *-native-hidden-v3.png actually viewed; raw hidden-results.json contains native display/rectangle/focus/ARIA and callback controls, module SHA256 and marker. Parent may consolidate with separately confirmed shared-root findings. Existing findings and initial inventory retained; no product/test/baseline changes.

## Official MD3 source-access reconciliation R8 — begun 2026-11-28T21:41:01Z

Parent supplied a successful real-Chromium official-site control after this audit. Earlier web-tool “requires JavaScript” output was a text-tool limitation, not an adequate reason to classify the actual site inaccessible. This is post-observation source reconciliation, not a claim of blind pre-test derivation. Original initial-inventory.md, prior access outcomes and findings remain preserved. Opening the exact Button styles/specs/guidelines URLs with real JavaScript-enabled Chromium; wholesale source body/HTML stays local under official-* names. No source-derived new criterion is adopted until relevant actual content is examined and any amendment is saved before a bounded component rerun. Existing confirmed findings change only if this source/control warrants it.

### R8 source-derived amendment before bounded label rerun — 2026-11-28T21:43Z

Actual Button Specs and Guidelines render successfully with HTTPS200 in Chromium. The attempted component /styles route returns404 then client-navigates to /overview; it is not a separate accessible styles tab. Specs/Guidelines are the applicable exact sources. Detailed access metadata saved locally. Earlier “official source unavailable” wording is superseded by this verified access, with the original limitation retained historically.

BTN-A17 (layout/visual, explicit official guidance): label remains fully visible on one line and button container must not be narrower than that label; concise1–3word labels are recommended. Source: https://m3.material.io/components/buttons/guidelines, Label text / Container / Usage, accessed2026-11-28 after audit observations. Counterexample: a consumer deliberately sets an insufficient fixed width; the library/public fullWidth/text-scaling contract must explain that conflict rather than silently promise impossible fitting. This does not prescribe wrapping: my earlier BTN-F02 suggested wrapping as a possible solution, but official guidance discourages both wrapping and truncation. Refine recommendation toward intrinsic/minimum sizing or documented accessible responsive composition; preserve enlarged text and avoid negative-origin loss. No finding is withdrawn because the actual unreadable overflow remains demonstrated. Bounded control: new immutable fixture/version marker, same280px parent in320px viewport, now a concise3word German label that fits at100%; root font100%/200%, measured label versus surface and native screenshot. Existing0.5px measurement tolerance applies. No product modification or full suite repeat.

Other reconciliation: official size/shape options, no text-toggle,16px small padding and12/12/16/28/28 square and8/8/12/16/16 pressed corner scales agree with documented behavior/source and prior measured geometry. Leading-only icon advice differs from the intentionally exposed/documented endIcon and dual-icon API; that is a public composition extension, not evidence of an accidental implementation failure. Material's platform toggle-label advice is reconciled with the stable accessible-name web pattern; the component does not change consumer labels itself. No new unsupported conformance defect is inferred.


### R8 reconciliation outcome — completed2026-11-28T21:43:03Z

Sanitized exact-route results and brief reconciliation: source-access-control.json. Button /specs and /guidelines are real-browser HTTPS200; /styles404 then client fallback /overview; direct /overview200. This supersedes prior broad official-source-unavailable language while retaining the original history. Figma and exhaustive reference parity remain unverified.

No finding disposition or severity changed;4raw findings remain. BTN-F02 now cites the accessible official Guidelines and BTN-A17. Its suggested solution and acceptance no longer imply that arbitrary wrapping/truncation matches MD3. New concise3word consumer control fits at100% (label158.84px inside278px button) but at200% expands to317.67px and begins x−2.83, retaining the demonstrated content/contrast loss. No new Issue is invented for intentionally exposed/documented trailing or dual-icon composition. Source checks support the previously declared Expressive configuration/corner/toggle expectations and do not excuse the native hidden or custom semantics failures.

Images actually inspected: official-specs-relevant-crop.png and official-guidelines-relevant-crop.png were captured too early/visually incomplete and are retained as inadequate source-image attempts; official-specs-stable-crop.png and official-guidelines-stable-crop.png were retaken and viewed after settling. The Label text prose is readable in the latter; some reference diagrams remain lazy blurred. DOM prose/table text provided readable source facts, so diagram parity is not claimed. Native reconciled-label-100.png and reconciled-label-200.png were also viewed. Wholesale official-* body/HTML/local source images are not finding evidence and should remain local; source-access-control.json is sanitized. No product/tests/baselines/GitHub modified.
