# UI QA report — NavigationItem

Task / original requirements: independent full-catalog audit and backlog only. Original request and execution brief are in ../orchestration/. This agent owns NavigationItem and this directory only. No implementation, tests, thresholds or baselines were changed; no Issues/uploads/signoff were performed.

Component purpose and public contract: primary destination button/link shared by bar, rail and drawer; root value/defaultValue selection or router-owned item selected; native attributes/refs, disabled/cancelled input, label/icon/badge slots and per-item keyboard operation. Parent components have independent owners.

Commit/worktree: /Users/abriginets/react-md3e at 7d51532e4ab8785c9ccca063079a47de7272f435. Diagnostics coexist with other agents' work; their files were not edited. Reviewer: independent navigation-item subagent.

## UI Invariant Discovery — complete before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), mechanically saved **2026-11-29T21:19:56.546Z**. First library UI check **2026-11-29T21:23:41.973Z**. SHA256 7438fb1275b4549b7a79f31aba28863bc76312a8e318e6d249e34b7d79d4adf7. It was saved before library observation and immediately reported to parent. The initial file remains unchanged/read-only. Its source-backed seven-category inventory and finite matrix are the contract used here.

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

1. **2026-11-29T21:25:12.821Z, NI-08**, discovered after observation; before corrected rerun. run-v1 boundary query omitted expanded=true, and nav helper overwrote options.expanded with the false state; actual rail remained 96px and inline labels had width 0. Use existing immutable harness with explicit expanded=true URL, verify nav data-expanded/220px and actual inline label font 28px before judging full-label visibility. Font measurement applies to inline label text rather than the outer 24px item typography. Public contract promises expanded labelLarge; initial evidence did not execute that precondition. Original failures and screenshot remain retained, do not represent product failures. Affected rerun: corrected-v1.mjs in all engines

2. **2026-11-29T21:25:12.821Z, NI-11**, discovered after observation; before more discriminating rerun. run-v1 trailing test used the wide Saved+badge target; nav-right-25px accidentally lay within that pill, so its PASS did not examine unused row space. Use Account's shorter content target; independently verify tested x is inside rail insets but beyond target right (or before left in RTL). Click unused space then pill and compare current/events. Strengthens evidence for the original unchanged official full-width invariant; no threshold or requirement relaxation. Affected rerun: corrected-v1.mjs in all engines

3. **2026-11-29T21:25:12.821Z, NI-05/NI-11**, coordination exposure after immutable discovery. Parent disclosed its Rail agent also measured unused trailing area and its Bar agent owns an unsafe-inline-centering issue. No oracle change. Retain own independent hit measurements and consolidate shared Rail finding at parent. Do not attribute parent Bar overflow mechanism to NavigationItem. Avoid duplicate tickets; NI-11 independently existed before disclosure. NI-05 polymorphic mismatch discovered locally and reported to parent. Affected rerun: Independent finite controls retained.

4. **2026-11-29T21:33:15.554Z, NI-12**, discovered after observation; before WebKit control. Supplement assumed a pointer click focuses the external native Toggle button; WebKit focus-acquisition result stayed expand rather than Account. Enter expansion using actual keyboard Tab from a text input to focused toggle and Space, then Shift+Tab. Compare bare native button click focus before attribution. macOS WebKit native mouse focus is platform dependent; original failure retained. Affected rerun: webkit-focus-control-v1.mjs

5. **2026-11-29T21:33:15.554Z, NI-12**, post-observation diagnostic-summary correction. Motion v1 parent intermediate count used 220 as a reference though constrained intrinsic host final width is about197.7. Reduced cases therefore counted repeated final poses as intermediate. motion-adequacy.json reports distinct actual width poses and poses strictly between that record first/final endpoints; raw original kept. Spatial envelopes/thresholds remain unchanged. Normal has26–60 parent poses; reduced exactly2. Do not infer interpolation from an arbitrary endpoint summary or timestamps. Affected rerun: Existing unchanged paired recordings reanalyzed; native frames reviewed.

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
| chromium-expressive-normal-ltr | 52 / 22 / 5 | 48 / 31 / 12 | 48.8ms |
| chromium-expressive-reduced-rtl | 52 / 2 / 0 | 49 / 2 / 0 | 38.8ms |
| chromium-standard-normal-ltr | 52 / 19 / 8 | 49 / 26 / 12 | 34.6ms |
| firefox-expressive-normal-ltr | 103 / 42 / 11 | 95 / 60 / 25 | 13.0ms |
| firefox-expressive-reduced-rtl | 102 / 2 / 0 | 94 / 2 / 0 | 12.0ms |
| webkit-expressive-normal-ltr | 53 / 23 / 5 | 49 / 28 / 11 | 29.0ms |
| webkit-expressive-reduced-rtl | 54 / 2 / 0 | 50 / 2 / 0 | 27.0ms |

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
| Functional correctness | FAIL | NI-01/02/03 PASS for native defaults, controls/cancellation/links/forms; NI-05 custom keyboard failure; NI-11 unused row target failure. run-v1, corrected-v1, api-edges-v2, supplement-v1. |
| Behavioral correctness | FAIL | NI-04 fresh pointer/keyboard entry, repeat-current, rapid actions and modal selection persistence PASS; NI-05 custom Space/Enter fails. WebKit focus assumption resolved with native control. |
| Visual correctness | FAIL | NI-09 disabled forwarding div looks enabled. Native selected/hover/press/focus/theme states actually viewed. No baseline/Figma parity approval. |
| Motion correctness | PASS | NI-10/12 sampled selection, expansion and80ms reverse all satisfy declared paired envelopes; normal/reduced three engines and standard Chromium; native contacts viewed; no exact source-video kinetics or subframe claim. |
| Layout stability | UNVERIFIED | NI-07 fixed icons/pills and NI-10/12 paired geometry PASS; expanded2x wrapping/local scroll PASS. Complete extreme long-bar scrolling/reachability belongs to Bar owner and was not fully examined here (NI-08 partial). |
| Accessibility | FAIL | NI-05 role/disabled/focus semantics fail; NI-11 target deviation. Native naming/current/disabled links, manual snapshots and scoped axe light/dark PASS; WebKit forced-color adjustment unavailable; physical AT unverified. |
| Keyboard interaction | FAIL | Native Enter/Space, link Space, Tab/Shift+Tab exits and rail arrows PASS; custom function div Enter/Space and disabled Tab behavior fail. Native WebKit Option+Tab controls retained. |
| Touch interaction | FAIL | Native item emulated taps PASS all engines at measured360px; spare expanded row tap fails all three (NI-11). Physical devices unverified. |
| Responsive behavior | UNVERIFIED | 320x480 bar,360x640 touch,960x720 desktop,2x220px expanded rail and resize executed; full extreme bar scroll/reachability not assigned a PASS. No exhaustive viewport/prop Cartesian product. |
| Integration | FAIL | NI-05 compatible custom div mismatch. Native props/refs/hidden/fieldset, local scroll, nested Dialog→Drawer item/persistence, built Storybook/Next PASS. Parent components are separate audits. |
| Theme compatibility | FAIL | Disabled forwarding div fails meaningful disabled presentation in material light. Material light/dark and forest dark RTL native states viewed; standard/expressive motion sampled. WebKit forced-color substitution remains UNVERIFIED (native control unsupported). |
| RTL | FAIL | NI-11 full-row contract fails mirrored RTL hit case; native logical order/labels,2x wrapping and reduced motion geometry otherwise pass within executed scope. |
| SSR and hydration | PASS | Production /navigation raw server HTML, Chromium JavaScript-disabled styled/current item and hydrated three-engine real selection/streamed destination; no Next hydration console error observed. |
| RSC compatibility | PASS | Actual production Next RSC response is200 text/x-component with NavigationItem client references and streamed destination. Emitted item retains use client; interactive item intentionally client. No bare-Node-react-server oracle or full package validation claim. |
| Browser compatibility | FAIL | Executed Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS arm64; same two confirmed findings in each. Other browser/OS/device combinations unverified. |

Native form reset/cancelled-reset is NOT APPLICABLE: NavigationItem is a type=button/link destination, without native form value/defaultValue participation. Navigation root's defaultValue describes destination selection, not an HTML form-control default. Native fieldset/type/legend interoperation was still executed. No baseline candidate was generated or approved; baseline human review/signoff is UNVERIFIED and outside this audit. No Figma parity claim.

## Findings and handoff

Overall **FAIL**. Numeric findingsCount **2**: NAVITEM-F01 high/P1 accessibility; NAVITEM-F02 medium/P2 specification deviation. Complete reproduction/expected/actual/environment/root cause/evidence/source/acceptance/regression fields are in [findings.json](findings.json). Parent should merge F02 with Rail and assess the reported Button component-identity mechanism for deduplication; this agent independently proves NavigationItem only. No product fixes or post-fix QA occurred; affected checks require independent rerun against the retained contract after fixes.

Test audit: existing rail browser test “content-sized targets ignore the unused row space” explicitly enforces the adaptation and does not prove official conformance. Existing navigation tests cover native Next/router anchors but omit intrinsic/function non-native equivalence and disabled semantics; actual keyboard/AX controls are necessary. Assertions that merely focus an item cannot establish fresh pointer-first entry. No product tests/requirements registry were edited.

Images actually opened through vision tooling (contact sheets include scaled originals; raw source images remain available):

- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-polymorphic.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-expanded.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-boundary-dark-rtl.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/visual-core-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/visual-boundary-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/visual-integration-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-expressive-normal-ltr-native-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/firefox-expressive-normal-ltr-native-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/webkit-expressive-normal-ltr-native-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-standard-normal-ltr-native-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-expressive-reduced-rtl-native-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/firefox-expressive-reduced-rtl-native-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/webkit-expressive-reduced-rtl-native-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/visual-supplement-contact.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-poly-disabled-control.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-corrected-boundary.png
- test-results/ui-review/2026-11-28/navigation-item/artifacts/chromium-api-edges.png

Remaining UNVERIFIED checks: Figma nodes/parity and exact official native-video motion kinetics not assessed; not required by original task. Physical devices/keyboards and assistive-technology announcement output; touch was emulated. Real forced-color substitution in WebKit on this host (CSS.supports false and native auto/none control colors unchanged). Complete extreme long-bar scrolling/reachability and full parent modal/swipe catalog are owned by their independent parent auditors; this report does not approve them. Standard-motion full cross-browser matrix; standard was exercised in Chromium, expressive normal/reduced in all three. Subframe violations, exact video/event timestamp alignment and Figma/pixel parity; native extraction offsets are approximate. Global package/build/root suites, production tree-shaking/performance benchmarks and baseline comparisons/signoff not executed by this component agent. All agent-created browsers/commands were closed; shared services, tests, baselines and sibling directories were not modified.
