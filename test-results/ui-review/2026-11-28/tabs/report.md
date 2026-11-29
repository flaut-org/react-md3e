# UI QA report — Tabs

Task / original requirements: independent implemented-catalog audit and actionable backlog, supplied in orchestration/original-user-request.md and agent-brief.md. This session owns public **Tabs** only. Composition dependencies TabList/Tab/TabPanel are exercised without repeating their dedicated audits. No product, test, baseline, shared configuration or documentation edits; no Issues/uploads/signoff.

Component purpose/public contract: switch one related content region, preserve controlled/uncontrolled value and cancellation/fallback semantics, scope primary/secondary presentation and nested groups, expose native div props/ref and compose through real Next RSC/client boundaries.

Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`, tracked worktree unchanged by this audit. Reviewer: independent `/root/qa_tabs` child session. Overall **FAIL**: two confirmed findings (medium keyboard-direction bug, low secondary-indicator overflow), plus one low optional-feature proposal.

## UI Invariant Discovery — completed before testing

Immutable [initial-inventory.md](initial-inventory.md) saved mechanically **2026-11-29T20:35:05.276Z**. First library UI check **2026-11-29T20:38:44.294Z**; [raw timestamps](raw/timestamps.json). Report template was copied before the first check. The full pre-test six-basis inventory, anatomy/state/input map, counterexamples, seven-category mapping, numeric tolerances, finite scenario matrix and transition envelopes remain in that file.

Prior exposure: required public design/architecture docs include implementation descriptions and old verification claims; these were recorded as provenance/public contract, never as correctness evidence. No prior library UI, test results, screenshots, traces or sibling reports were read before discovery. Exact official MD3 pages were read in real Chromium as reference consultation. Parent supplied the live-direction hypothesis after the initial save but before library UI; A1 below preserves that timing. A later custom-child-ID lead was disclosed, but its dedicated owner investigation was not imported as Tabs evidence.

| Discovery basis | Sources, expectations and limitations |
|---|---|
| Official specification | Exact MD3 tabs overview/specs/guidelines/accessibility rendered HTTPS 200 on 2026-11-29; AndroidX token revision `009564af4f3f92df06e213711cb5327ceabc4e47`, v0_162 fetched HTTPS 200. [Sanitized access metadata](source-access-control.json); full payloads local-only under source-local/. Figma nodes not accessed. |
| Component purpose | Choose one related content region while keeping selection/panel correspondence understandable. Slow content can retain manual activation. |
| Public contract | docs/components/tabs.md; native public types/exports at audited HEAD; upstream Base UI Tabs 1.9.0; string/number/null, cancellation, fallback, nested independence, primary/secondary and native root behavior. |
| Spatial relationships | Row owns divider and underline; panel lies below it; list/tab/label geometry stays paired during indicator motion. Parent constraints and deliberate local scrolling are allowed. |
| Expected interactions | WAI APG tabs keyboard model; fresh pointer/keyboard entry, actual exit, controlled/cancelled requests, unavailable selections, rapid retargeting, nested groups and RTL. |
| General UI quality | Names, perceivable selection/focus, native hidden/inert, accessible default relationships, resize, themes, console, SSR/hydration and actual native frames. Emulated input does not establish physical-device behavior. |

All seven categories were applicable: geometry05/09, layout08/09, motion09/10, visual05/11, state01–04/10, interaction02/06, integration04/07/08/11/12/13. Details are in the retained inventory. Native form reset/cancelled reset and polymorphic rendering are **NOT APPLICABLE**: Tabs is a div content switcher with no native form-value/reset or render-as API. Tab buttons were verified not to submit the surrounding form.

Predeclared geometry tolerance remains 0.5 CSS px. Event/state outcomes are exact. Motion requires nontruncated paired actual rectangles, >=10 paired samples, <=50ms rAF gap, >=3 real intermediate normal-motion poses, and viewed native frames. Expressive overshoot is allowed within the owning row or behind its scrollport mask; paint into the adjacent region was excluded before observing motion. No generic monotonic/no-overshoot rule was added.

## Inventory amendments and preserved invalid checks

Initial version was never edited. Full A1 record is in [amendments.md](amendments.md).

| Revision / timing | IDs | Trigger/source/decision | Prior failure and affected rerun |
|---|---|---|---|
| A1, 2026-11-29T20:36:35.611Z, before UI |13 | Parent's shared inherited-direction hypothesis; public inherited HTML direction and locale-switch consistency derive live visual/keyboard agreement. No Tabs failure was assumed. | Three-engine, bidirectional live/static/explicit comparisons added before UI. Both original and settled independent comparisons reproduce. |
| A2, after keyboard observation |06 | The script incorrectly demanded that Tab exit land directly on the panel's input. Its panel begins with nonfocusable meaningful text, so APG permits/recommends the panel itself in sequence. Initial invariant only required exit from the list. No contract or threshold changed. | Original null-label assertion failures retained in audit-results.json and failure images. Fresh pointer-first and keyboard-first controls rerun in investigation-results.json: entry → arrow → Enter → panel → Shift+Tab selected tab → Shift+Tab before-sentinel in all three engines. |
| A3, after boundary observation |08 | Chromium's strict full-target-rectangle assertion reports 0.578125px beyond the scrollport at its native extreme. An equivalent bare flex scrollport with identical fractional widths produces exactly the same offset. This is a native geometry/precision limit, not demonstrated component clipping. No tolerance was raised. | Original failure retained. Normal/large text, all three engines and resize rerun; [bare control](raw/native-scroll-control.json) reproduces identical residual. Local hit testing/page scroll checks pass; literal <=0.5px full-target containment remains UNVERIFIED. |
| A4, after motion observation |09/10 | Original Chromium expressive recordings had max gaps50.5/50.9ms. A screenshot-free separate control retains the original <=50ms rule. | Normal primary control46.1ms meets cadence; reduced primary control51ms remains inadequate for continuous-path PASS. Native frames actually inspected; no hidden threshold relaxation. Secondary original/control records have adequate cadence and confirmed spill. |

## Execution and invariant results

macOS **27.2.1 (26B131), arm64**, Node26.13.1. Real headless engines: **Chromium156.0.8078.4, Firefox157.0, WebKit27.2**. Firefox used the documented per-agent `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-tabs`; no failure was encountered after that environment control. Storybook6106, own public-built-package Vite6206 consumer (verified marker `tabs-v1`), production Next3100. No component-source aliases. Normal views960×760; motion800×460; constrained320×680 with240px parent; resize700×500; emulated touch375×667 with actual CSS innerWidth verified. Light/material, forest/dark, standard/expressive, RTL, 14px/28px titleSmall, forced-colors controls.

Commands: `asdf exec node` on source-probe.mjs, run-audit.mjs, run-motion.mjs, investigate.mjs, run-motion-controls.mjs, native-scroll-control.mjs, final-checks.mjs and nested-retention.mjs; native frame extraction through installed Playwright ffmpeg and Sharp. All browsers/context owners closed in finally blocks. The initial Python contact-sheet attempt failed because Pillow is absent; retained extract-frames.py, then used already-installed Sharp with no new dependency. No global build/test/formatter/cleanup or baseline operation ran.

Main raw evidence: [audit-results](raw/audit-results.json), [investigation-results](raw/investigation-results.json), [motion summary](raw/motion-summary.json), [motion controls](raw/motion-control-summary.json), [nested retention](raw/nested-retention.json), [final controls](raw/final-checks.json), [RSC metadata](raw/rsc-boundary-metadata.json), [no-JS production](raw/next-no-js.json). The main three-engine audit logged **zero console warnings/errors/pageerrors**; no console claim is extrapolated to uninstrumented future states. Axe default/nested scans: zero violations in each engine, retained in raw/*-axe.json.

| Invariant | Result | Observed scope and evidence | Limits |
|---|---|---|---|
|01 state | PASS | All three engines: explicit null, omitted/default/invalid value fallback, numeric0 distinct from string"0", updating controlled and frozen controlled cases. | Current declared cases only. |
|02 cancellation | PASS | Mouse, Enter and Space vetoed by false or newly preventDefault; accepted controlled click logs exactly one request; repeat selected click logs none. | Upstream/native handlers outside this API are not an extra conformance claim. |
|03 fallback | PASS | All engines: selected disabled/removed → enabled Beta; all disabled → null; false callback cannot veto automatic changes. | No unpromised fallback ordering guarantee imposed. |
|04 nested/root | PASS | Three engines: inner selection does not call outer callback; primary3px versus secondary2px; outer keepMounted hide retains inner selection and input; native root ref/class/data/hidden/inert and form non-submit controls. | Full child-owned prop matrices excluded. |
|05 presentation | PASS | Actual 48px rows, primary3px width>=24 and label-centered; secondary2px/200px full tab; distinct active colors; viewed primary/secondary/nested imagery. | No Figma/raster baseline parity claim; motion separately fails09. |
|06 keyboard | PASS | Corrected A2: fresh pointer and keyboard entry, one roving stop, manual arrow-before-selection, Enter, actual forward/back exits in all three engines. Chromium Next no-loop/disabled-focus integration also passed. | Live direction is separately FAIL13; Option+Tab used for cross-platform control as recorded. |
|07 accessibility | PASS | Default/nested associations resolve correctly after registration; visible panels' labels target selected owning tabs; axe0 per engine; hidden/inert root matches bare div. | Custom child-provided IDs are a separate-owner investigation, not covered by this default-ID result. Screen reader speech not tested. |
|08 constrained/reveal | UNVERIFIED | Owning240px row remains constrained; selected last tab is hit-testable; pageX/pageY remain0; 14/28px labels, RTL and320→700 resize exercised in3engines. | Literal <=0.5px entire-target containment is not met in Chromium due the independently reproduced0.578px native scroll residual. No library defect established; no numerical relaxation. |
|09 trajectory | FAIL | Actual native secondary paint escapes row by37–38px in three engines; see TABS-002. Row/tab/label boxes and bottom attachment remain stable; primary poses/interruption observed. | Original Chromium primary expressive interruption cadence50.5ms remains UNVERIFIED despite native interpolation and a separate46.1ms normal control. |
|10 reduced motion | UNVERIFIED | Selection/retarget endpoints correct; transition none, no running finite animations; native reduced frames show direct endpoint changes. Standard Chromium and expressive Firefox/WebKit have adequate sampling; secondary reduced controls all pass. | Expressive Chromium primary maximum50.9/51ms exceeds predeclared50ms; full continuous spatial-path claim not PASS. |
|11 overlays/themes | UNVERIFIED | Three engines: forest/dark Dialog containing Tabs plus Popover, real editing/Escape and retained Beta selection; light/dark and RTL visual samples reviewed; emulated tap works. Chromium/Firefox native forced-colors auto/none controls verify substitution. | WebKit matches forced-colors media but CSS.supports=false and neither bare auto/none control substitutes colors. Its real forced-colors usability remains UNVERIFIED. Live direction separately fails13. |
|12 SSR/RSC | PASS | Real production server route imports public Tabs, server/streamed children appear with JS disabled; selected Flights,14px font,48px target and3px static underline; three-engine hydration accepts Hotels without logged errors. HTML includes loading/Suspense and RSC payload markers; emitted Tabs preserves use client, styles module statically imports extracted CSS. | This is real Next composition evidence, not purity of the client Tabs root or a standalone Node react-server oracle. Progressive chunk timing and production bundle optimization not measured. |
|13 live direction | FAIL | Both live inherited ltr→rtl/rtl→ltr changes visually mirror but logical-next selects Gamma; static inherited and live explicit-dir select Beta. All three engines reproduce. | TABS-001; source attribution done after observation. |

Spatial evidence: [secondary intervals](raw/secondary-violation-intervals.json) has Chromium73/Firefox144/WebKit79 paired frames, no truncation, gaps49.3/15/24ms. Sampled overflow intervals last132.2/135/133ms on the outward direction; return133.1/135/116ms. Max excursions37.194/37.567/37.914 CSS px. No sub-frame certainty claimed. Normal primary captures have19/10/40/21 distinct intermediate poses for Chromium expressive/standard, Firefox and WebKit respectively; native frames confirm actual interpolation. Secondary normal and reduced comparisons use the original spatial contract; no transform-only or endpoint-only PASS.

## Anomalies and investigation beyond assertions

**AN-01 /13 — confirmed defect, medium/P2:** live inherited direction produces wrong logical focus/selection. Competing explanations included macOS key preference, CSS-only mirroring, fixture cache and Base UI behavior. Static fresh/explicit reactive controls, actual computed direction, both change directions and three engines discriminate these. Source inspection then identified the mount-only inherited-direction hook. Settled images prevent an in-progress underline from being mistaken for an endpoint failure. Finding TABS-001.

**AN-02 /09 — confirmed visual defect, low/P3:** secondary underline paints past its own divider despite passing endpoints. Competing explanation: intended expressive endpoint overshoot. The initial envelope explicitly permits that within the row or a mask; it does not permit painting a detached active underline in neighboring content. Counterexample of scrollable clipped overshoot is legitimate and excluded from this defect. Fixed rows have visible overflow; viewed native frames show actual spill and actual rectangles independently agree. Primary indicator and reduced secondary controls do not spill. No official exact pixel envelope is asserted; this is a reasoned web UI containment invariant protecting group/adjacent-content separation. Finding TABS-002, shared with dedicated TabList owner for consolidation.

**AN-03 /06 — invalid test oracle, closed after controls:** original assertion incorrectly expected input focus immediately after Tab. The panel is the correct next stop for this content structure. Full fresh pointer/keyboard sequences in all engines meet the original exit contract; original failures retained.

**AN-04 /08 — native precision artifact, scoped claim UNVERIFIED:** Chromium left edge54.421875 versus list55 gives0.578125px residual at the last scroll extreme. Bare HTML with the same fractional item widths,52px native padding and native max scroll exactly reproduces it. Text remains readable and midpoint hit selects the last tab; no ancestor/page movement. No actionable library defect or altered tolerance. Precision/full-target claim remains limited.

**AN-05 /09/10 — cadence evidence limit:** initial Chromium expressive50.5/50.9ms and primary reduced control51ms exceed50ms. Native video shows interpolation or reduced jumps as applicable; the normal isolated control46.1ms clears ordinary normal motion only. Those distinct captures are retained; no inference of perfect interpolation from callback cadence and no blanket reduced-path PASS.

**AN-06 /11 — platform emulation limit:** WebKit's forced-colors media matches while forced-color-adjust is unsupported; native controls retain author colors. The light Highlight screenshot alone cannot establish product conformance/failure. Chromium/Firefox native controls substantiate their tested forced-colors path; WebKit remains UNVERIFIED.

No additional unexplained console, selected-panel mismatch, hidden-root exposure, nested callback crossover or retention failure was found in the executed conditions. Parent's later custom Tab/TabPanel IDREF lead is an explicit untested integration limit for this owner audit and belongs to dedicated child owners; no defect is imported from that message.

## Component checklist (15 workflow categories)

| Category | Status | Evidence, rationale and limits |
|---|---|---|
| Functional correctness | PASS |01–04: ownership, requests/cancellation, numeric/null/default, dynamic fallback, nested retention; native form non-submit. Native reset N/A. |
| Behavioral correctness | FAIL |13 live inherited direction; ordinary/cancelled/static/nested behavior passes in declared scope. |
| Visual correctness | FAIL |09/AN-02 native painted secondary spill. Viewed state/native images listed below; Figma/baselines UNVERIFIED. |
| Motion correctness | FAIL |09 secondary envelope;10 and original Chromium expressive recordings retain cadence limits. |
| Layout stability | FAIL |09 group-boundary overflow; list/tab/label paired geometry otherwise stable.08 precise reveal limit retained. |
| Accessibility | FAIL |13 direction-dependent keyboard behavior conflicts with inherited direction. Default semantic/axe controls pass; WebKit forced-colors and assistive-tech speech unverified. |
| Keyboard interaction | FAIL |13;06 corrected fresh entry/exit controls pass, disabled focus/nonactivation and no-loop representative pass. |
| Touch interaction | PASS | Chromium real emulated tap at375CSSpx changes selection. Physical devices unverified; panel swipe absent by documented design/proposal only. |
| Responsive behavior | UNVERIFIED |08 three-engine320px/240px/28px/resize local-scrolling controls pass narrowly; strict0.5px target-reveal claim limited by native artifact. |
| Integration | FAIL |13 and09. Nested groups, root native props, Dialog/Popover, forms and actual Next composition pass in tested scope; child custom-ID matrix delegated. |
| Theme compatibility | UNVERIFIED | Material/light, forest/dark and standard/expressive representative scopes exercised; WebKit real forced-colors substitution unavailable. Motion failure retained separately. |
| RTL | FAIL |13; fresh inherited and explicit direction controls and constrained local reveal otherwise work. |
| SSR and hydration | PASS |12 three-engine Next server markup/interaction plus Chromium JS-disabled selected/style/stream content. |
| RSC compatibility | PASS |12 real server-authored Next route, Suspense child content/RSC markers and emitted client/CSS boundaries; no unsupported pure-server claim. |
| Browser compatibility | FAIL | Both confirmed defects reproduce in all3 actual engines; other bounded outcomes and platform limits recorded above. |

## Images actually opened with vision tooling

The exact35 paths are enumerated in summary.json `imagesViewed`. Static observations: Chromium Storybook primary, Firefox Storybook secondary, WebKit nested/forest-dark overlay, constrained Chrome failure and Firefox enlarged RTL, initial and settled live-direction states, Chromium/WebKit native forced-colors controls, Chromium production no-JS, emulated tap and swipe.

Native video frames were extracted without resizing into labelled contact sheets. **All16** original/control contacts and the4 later contacts were opened with vision tooling. Particularly useful finding evidence: [Chrome secondary peak](images/native-control-chromium-secondary-no-preference-contact.png), [Firefox secondary](images/native-control-firefox-secondary-no-preference-contact.png), [WebKit later secondary peak](images/native-webkit-secondary-peak-contact.png), [settled live RTL](images/chromium-live-ltr-to-rtl-settled.png), [settled live LTR](images/webkit-live-rtl-to-ltr-settled.png). [Frame index](raw/native-frame-index.json) and [late index](raw/late-frame-index.json) retain exact unaltered input frames/native times. Native video time is distinct from page performance time; no exact frame-to-rAF timestamp equivalence is assumed.

## Findings and handoff

See [findings.json](findings.json): **2 confirmed** (TABS-001 medium/P2; TABS-002 low/P3) and **1 proposal** (TABS-003 low/P3 optional panel swiping). The swipe gesture was executed and selection remained Alpha with no change event, consistent with the documented exclusion; it does not fail the current public contract. Parent consolidates shared-hook/TabList findings and decides backlog publication; this session posted nothing.

Existing test audit: tabs.browser.spec.ts covers endpoint selection, cancellation, fallback, default relationships, static RTL, endpoints, reduced CSS and axe; tabs-focus.browser.spec.ts deeply checks focus pulse. Neither file protects live inherited-direction updates or paired intermediate full-width secondary underline confinement. Tabs has no matching seed registry ID found in the current ui-requirements.json. Recommended regression additions are in each confirmed finding; no tests or registry were edited. A false input-only Tab-exit oracle and native forced-color/scroll controls are methodological lessons, not library defect tickets.

Fixes/re-verification: no fixes authorized in this audit task. Confirmed findings remain FAIL pending implementation and independent re-verification against the retained initial inventory/amendments, including an unrelated static/default/nested control. Baseline candidates/signoff: no candidates generated, no approval submitted; human baseline review not applicable to these unchanged baselines.

Remaining limits: physical touch, assistive-tech speech, Figma parity, canonical Linux pixel baselines/CI, production bundle tree-shaking/performance, progressive chunk timing, velocity-preserving retargeting, secondary standard-motion intermediate matrix, WebKit real forced-colors and cadence-limited Chromium expressive primary reduced trajectory. These are unverified, not implied PASS. No blanket catalog or whole-child-component conformance claim is made.

