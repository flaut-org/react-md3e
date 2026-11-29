# UI QA report — Tab

Overall: **FAIL**. Two independently confirmed Tab findings: native `hidden` is overridden by default
presentation (medium/P2), and inherited fieldset-disabled Tabs show enabled interaction states (low/P3).
No product code, tests, thresholds, baselines or implementation docs changed. No Issue, upload or
baseline signoff submitted. Fixes and independent fix re-verification are pending this audit handoff.

Task / original requirements: full implemented public-component audit and backlog, original request at
`../orchestration/original-user-request.md`; this reviewer owns **Tab only**. Tabs/TabList/TabPanel,
Badge, ThemeProvider and overlays were exercised as composition controls. Their independent audits
belong to separate reviewers.
Component purpose/public contract: native content-switching button with label/icon/status presentation,
selected and disabled state, native attributes/ref/events and CSS motion. Selection belongs to Tabs;
manual/automatic navigation belongs to its composition. No link/render/polymorphic API is public.
Worktree: `/Users/abriginets/react-md3e`, `main`,
`7d51532e4ab8785c9ccca063079a47de7272f435`; initial unrelated untracked paths are recorded in inventory.
Reviewer: independent `/root/qa_tab`, operating separately from implementation and sibling reviewers.

## UI Invariant Discovery — complete before testing

Initial v1 inventory: [initial-inventory.md](initial-inventory.md), saved mechanically at
**2026-11-29T20:40:55.837Z** (`discovery-timestamp.json`). First library UI check:
**2026-11-29T20:43:12.028Z** (`first-ui-check.json`). The immutable initial file is preserved.
Required docs included their existing focus-verification narrative and architecture/SSR descriptions;
that exposure is declared, and those conclusions were not accepted as oracles. No component source,
tests, outcomes, screenshots/traces or sibling reports were read before v1 was saved. Parent leads
about dynamic direction and custom-panel IDs arrived **after discovery** and are declared below.

All six derivation bases, exact source/revision/access records, anatomy/state/input map, legitimate
counterexamples, predeclared tolerances, eleven falsifiable invariants and finite scenarios are in v1.
This report reuses that contract; it does not replace it with observed behavior.

| Discovery basis | Pre-test source / expectation / gap |
|---|---|
| Official specification | Exact MD3 Tabs specs/guidelines/accessibility rendered HTTP200 in real Chromium; pinned AndroidX token v0_162 files HTTP200. Living MD3 pages expose no immutable revision. Native web-text shell was insufficient; actual site was read. |
| Component purpose | Named, perceivable, usable peer-content choice that accurately reflects current selection/unavailability. |
| Public contract | Public native-button types/exports and declarative API/presentation promises in `docs/components/tabs.md` at HEAD. |
| Spatial relationships | Icon/label/badge inside target, stable content under focus, underline association, local scroll reveal and parent attachment. |
| Expected interactions | WAI APG tabs, Base UI v1.9.0 and declared web adaptations: pointer/touch/keys, cancellation, disabled handling and composite entry/exit. |
| General UI quality | Readability, focus visibility, semantic relationships, native interoperation, restrained motion and source-backed48px default targets. No Figma/historic-video parity. |

| Category | Invariant IDs |
|---|---|
| geometry | TAB-01/02 |
| layout | TAB-02/08/09 |
| motion | TAB-08/09 |
| visual | TAB-01/03 |
| state | TAB-04/07 |
| interaction | TAB-05/06/07 |
| integration | TAB-06/09/10/11 |

No discovery category is inapplicable. Native form reset/defaultChecked/defaultValue is NOT APPLICABLE
to Tab: its value identifies content, it always renders type=button, and parent selection owns state.
Polymorphic nonnative-tag/ref controls are NOT APPLICABLE: TabProps deliberately lacks render/component.
Vertical tabs, panel swipe, screen-reader devices, physical touch and Figma parity are not implemented
or not executed; no corresponding success is inferred.

### Inventory amendments and added investigation scenarios

| Revision / timing | IDs | Trigger | Source/rationale / retained limits | Affected check |
|---|---|---|---|---|
| A1 after discovery, before ID comparison | TAB-03/06/11 | Parent routed custom-panel-ID observation; exact scenario added without changing original semantic criteria. | Generated IDs, custom Tab-only IDs, Panel-only IDs and both were independently compared in all3 engines. Current failures retained; owner is TabPanel/family integration. | `relations-*` in engine matrix files. |
| A2 after first native observation | TAB-03/06 | Hidden rendered, disabled-fieldset controls looked enabled. | Added fresh immutable `harness-v3` with clean native controls and a valid plain first-legend button; original v2 fixture remains. No acceptance thresholds changed. | `*-interop-investigation.json`, `*-extra-geometry.json`. |
| A3 after motion observation | TAB-08/09 | Chromium reduced recording exceeded predeclared50ms maxgap. | Same real-clock, screenshot-free control also exceeded limit. Both failures retained; no limit raised, no implicit PASS. | `chromium-reduced-control{-motion,}.json`, native frames. |
| A4 after image/geometry observation | TAB-09 | Primary `iconPosition=start` indicator center differs from label center. | New accessible official Material Web inline-primary reference demonstrates a legitimate grouped-content underline. Original wording's label-center assumption is not a universal official rule. Library docs promise label-sized width but do not resolve this placement adaptation. **Open hypothesis**, not an exception fitted to output; original criterion/result remain visible. | `anomaly-geometry.json`, source addenda. Exact leading-icon endpoint conformance remains UNVERIFIED and routed to parent indicator owner. |
| A5 after RTL geometry | TAB-02 | Chromium target edge exceeds0.5px envelope by0.03125px. | Cross-engine comparison and reveal source show fractional target/row geometry with rounded scroll offsets. Meaningful label remains visible; numerical full-target criterion remains unresolved. No tolerance relaxation. | `scroll-rtl` rows and scroll screenshot; strict edge subclaim UNVERIFIED. |

Predeclared motion envelope was not fitted to observed peaks: fixed Tab/label geometry stays within
initial bounds±0.5px; focus frame stays inside target; indicator remains in row and bottom-attached,
height3px(primary)/2px(secondary). Expressive overshoot/stretch inside that row is permitted; no
monotonic trajectory was required. Recorder criteria:0.5px tolerance,50ms maxgap,≥3 paired samples,
monotonic timestamps and no truncation, plus real intermediate poses/native frames for normal motion.

## Execution and invariant results

Environment: macOS arm64, Node26.13.1 via asdf, Playwright1.64.1; real Chromium156.0.8078.4,
Firefox157.0, WebKit27.2. Default1280×900 DPR1, motion900×560, compact/touch320×700 with actual
innerWidth/clientWidth320 and viewport meta. Local fonts. Light/material, forest dark, expressive
large-type RTL; normal/reduced motion; emulated forced colors and capability controls.
Firefox used isolated `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-tab`; real user data and
HOME were not changed. Native WebKit ordinary Tab entered this fixture correctly; Option+Tab was
also used for motion/secondary focus entry. This is macOS WebKit, not a physical iOS result.

Commands and retained diagnostic failures:

- `asdf exec node .../source-probe.mjs`: official source access; browser closed.
- `asdf exec node .../first-probe.mjs`: built Storybook primary + real selection and initial public-package harness.
- `asdf exec node .../run-matrix.mts chromium|firefox|webkit`: all finite scenes, unfiltered axe,
  real input/focus/cancellation/native controls, themes/RTL/resize/overlays and motion recordings.
- `asdf exec node .../investigate.mts`: clean native hidden/fieldset discrimination and reduced cadence control.
- `asdf exec node .../integration-extra.mts`: actual production Next SSR/RSC+hydration and emulated touch.
- `asdf exec node .../extra-geometry.mts`: hidden keyboard reproduction, badge geometry, secondary focus.
- `media-contact-sheet.mjs` initially failed because cached ffmpeg default decoder selection did
  not locate VP9. Explicit `libvpx-vp9` in cached ffmpeg1013 decoded successfully. Final2.60s seek
  exceeded the shorter reduced control's duration; only actual0.50–2.40s control frames were composed.
  `recorder-failures.json` retains both errors. Python PIL was unavailable; installed sharp composed
  unscaled native-frame crops and external labels. No media or package tool installation occurred.
- Firefox console warnings about `getElementById('')` came from the **snapshot diagnostic** for
  not-yet-mounted panels, not component JS. The clean native investigation produced zero warnings.

Harness cache control: v1 was used only for the initial basic scene. v2 corrected the not-yet-observed
Badge fixture prop and added relationship controls; v3 added clean native controls. Each has a new
module/HTML filename and asserted version marker. No stale HMR result was accepted. Consumer imports
are built `@flaut-travel/react-md3e`, never source aliases; shared testing utility source imports are tooling only.

| Invariant / inventory | Status | Expected vs observed and actual tested scope | Evidence / adequacy limits |
|---|---|---|---|
| TAB-01 / v1 | PASS | All3: text/inline/icon-only targets48px, stacked64px, icon wrappers24px; inline8px and stacked2px gaps. Compact target72×48. Content centered; actual touch/hits usable. | `*-matrix.json` presentation/compact, `*-extra-geometry.json`, viewed3-engine images. Arbitrary oversized consumer content excluded. |
| TAB-02 / v1 | UNVERIFIED | Fixed280px text ellipsizes inside target; full accessible text remains. Scrollable labels preserve width, focus/reveal is local; ancestor40px/window0 remain stable in all3. Badge inline gap4px and stacked6px overlap observed. | `anomaly-geometry.json`, `scroll-*`/resize matrix rows and images. Chromium RTL full-target left edge942.46875 vs row943 leaves0.53125px outside, exceeding declared tolerance by0.03125. Exact edge subclaim unresolved; no content obstruction established. |
| TAB-03 / v1 | FAIL | Default selected/inactive/explicit-disabled states, typography, contrast scans, light/dark/RTL and focus reviewed. Inherited-disabled Tabs remain full-color and show hover/pressed layers, unlike explicit-disabled siblings. | TAB-A02, `*-interop-investigation.json`, viewed press image. WebKit forced-color substitution UNVERIFIED: supports false and native color control unchanged. |
| TAB-04 / v1 | PASS | All3: manual arrows only focus, Enter/Space/click update own value with one onClick+one parent change per new selection. Held controlled prop stays selected despite callback. Already-selected actions do not generate spurious selection in tested paths. | Engine matrix snapshots/event logs. Native hidden exception is separately FAIL under TAB-06/05; no general state claim for unsupported compositions. |
| TAB-05 / v1 | FAIL | Normal keyboard-first and fresh pointer-first entry/exit pass in all3; Tab exits to active panel, Shift+Tab reenters selected Tab. Disabled prop may receive arrow focus but never selects. | `arrow`, `enter`, `keyboardExit`, `pointerFirst/Exit/Reentry`, disabled rows. TAB-A01: hidden Tab receives ArrowLeft focus and Space selection in all3 (`*-extra-geometry.json`). |
| TAB-06 / v1 | FAIL | Ref BUTTON/type=button; label precedence/title/class/data and custom style marker forward. Choosing Tab does not submit; explicit submit works. Fieldset blocks pointer callbacks and preserves plain first-legend button exemption. | `native-prop-forwarding.json`, `*-interop-investigation.json`. TAB-A01 hidden remains visible340×48, AX-exposed, hit-testable and activatable; bare hidden button has zero rect/display:none. Custom Tab IDs work; Panel-ID integration defect routed separately. |
| TAB-07 / v1 | PASS | All3: onClick and onFocus prevent Base UI selection; subsequent ordinary choice works. disableRipple choice selects with no transient ink. | Cancellation and disableRipple matrix logs. No promise of exact optional ripple aesthetics under every consumer CSS override. |
| TAB-08 / v1 | UNVERIFIED | Normal primary focus thickens inward then rests; paired Tab/label geometry fixed and frame contained. Native frames reviewed. Secondary frame45px high in48px Tab,3px bottom clearance,16px radius/3px border; reduced animation none. | Shared recorder, native contact sheets, `*-extra-geometry.json`; normal primary3 engines and reduced Firefox/WebKit adequate. Chromium reduced maxgaps51.5/50.9ms exceed original50ms, so complete reduced temporal coverage not certified. |
| TAB-09 / v1 + A4 | UNVERIFIED | Normal primary parent indicator shows real intermediate travel/width changes and stays bottom-attached/contained with no sampled violations. Reduced Firefox/WebKit instant endpoints satisfy bounds. Text/stacked and secondary stable geometry reviewed. | Motion table below. Chromium reduced cadence gap plus unresolved primary-leading-icon label-vs-group center prevent broader PASS. No generic overshoot prohibition. |
| TAB-10 / v1 | PASS | All3: Tab selection works in constrained280px Popover inside Dialog, with outer value unchanged and overlays remaining open. Scroll/resize local, RTL static navigation usable. | `nested` and scroll/resize rows, viewed nested/compact/long images; no independent overlay trajectory/full parent audit. Dynamic inherited-dir-change lead owned by root, not retaken here. |
| TAB-11 / v1 | PASS | Production `/tabs` returns server-selected native buttons, streamed server children and static24px fallback with JS off; hydrates, selects Hotels, correct associations, no warnings/errors. Actual RSC request HTTP200 text/x-component with Tab client references/server content; source server-authored composition and emitted Tab client directive inspected. | `integration-extra.json`, `next-tabs-server.html`, `next-tabs-rsc.txt`, viewed pre/post images. Tab is intentionally interactive client entry, not an RSC-pure wrapper; SSR alone was not used as oracle. |

### Motion spatial evidence

Shared `recordMotion` and `analyzeSpatialConstraints` used **actual paired intermediate rectangles**,
not transforms or endpoints. Fixed Tab/label x,y,width,height, focus/label containment, indicator
row containment/bottom attachment/height all checked. All records untruncated, sufficient paired
coverage, monotonic timestamps, zero sampled violations. Focus has41–43 samples while visible in
Chromium/WebKit, more in Firefox; other relationships cover every recorded frame.

| Engine/scope | Frames | Distinct indicator x poses | Maximum rAF gap | Adequacy decision |
|---|---:|---:|---:|---|
| Chromium normal |98|39|45.9ms|PASS sampled primary trajectory + actual native intermediate frames |
| Firefox normal |194|77|12ms|PASS sampled primary trajectory + native frames |
| WebKit normal |104|44|23ms|PASS sampled primary trajectory + native frames |
| Chromium reduced |97|3|51.5ms|UNVERIFIED complete temporal coverage; native frames reviewed, zero sampled violation |
| Chromium reduced same-contract real-clock control |97|3|50.9ms|UNVERIFIED; threshold retained, no unjustified further retries |
| Firefox reduced |194|3|14ms|PASS reduced sampled spatial/input contract; no interpolation required |
| WebKit reduced |102|3|25ms|PASS reduced sampled spatial/input contract; no interpolation required |

Rapid B→C→B retargeting was real pointer input; normal intermediate poses and pulse were visible in
native video seeks. Native contact sheets show changing indicator positions/widths and inward pulse;
reduced sheets show constant focus frame and instant selected endpoints. No clock fixture was used.
No subframe-certainty, physical-device, all-spring-scheme or all-secondary-motion claim is made.

## Anomalies and investigation beyond assertions

- **TAB-A01 — confirmed defect / TAB-05/06, medium/P2.** Native hidden prop remains present but
  Tab has a340×48 layout box, visible text and pointer hit; it is included in AX. Fresh clean bare
  hidden button has no rect/display:none. Actual pointer selection and ArrowLeft→Space focus/selection
  reproduced in all3. Competing consumer CSS/attribute-dropping/recorder explanations were excluded by
  clean immutable v3, actual hidden:true, no per-control display overrides, native control and engine
  comparison. Source `tabs.styles.ts:66` sets inline-flex without hidden guard, overriding UA hidden
  display (computed flex from flex-item blockification). Finding **TAB-F01**, FAIL; no fix applied.

- **TAB-A02 — confirmed visual defect / TAB-03/06, low/P3.** Disabled fieldset makes Tab match
  :disabled and AX disabled; real clicking produces no callback/selection. Yet text matches enabled
  color, cursor remains pointer, hover layer0.08 and press layer≈0.1 appear. Explicit-disabled sibling
  stays faded, default cursor, zero layer. Clean v3 removes the original complex legend fixture as
  attribution concern; first-legend bare button correctly remains operable. Source guards styling only
  with aria-disabled=true and omits :disabled. Native ARIA/activation itself passes: this finding does
  **not** claim fieldset activation bypass. Finding **TAB-F02**, visual FAIL; no fix applied.

- **TAB-A03 — confirmed integration defect, routed to TabPanel/family owner.** Generated IDs and
  custom Tab-only IDs resolve both directions and axe reports none. Custom Panel-only/both modes leave
  Tab aria-controls pointing to nonexistent base-ui IDs while actual panel uses consumer-panel-a/b;
  all3, unfiltered axe aria-valid-attr-value. State still switches. Parent supplied a post-discovery
  lead; these are independent bounded controls, not claimed blind discovery. `relations-*` rows,
  `matrix-summary.json`; no duplicate own finding. Affected integration/accessibility subclaims FAIL.

- **TAB-A04 — recorder adequacy limit, TAB-08/09.** Chromium reduced recording51.5ms gap vs50ms
  contract; screenshot-free fresh real-clock control50.9ms. Native images show expected instant state,
  no pulse, and no sampled spatial violation, but cannot certify the missing interval. Scheduling,
  video overhead or recorder synchronization compete; component defect not demonstrated. Preserve
  both artifacts and UNVERIFIED temporal claim; next check is lower-overhead/native cadence diagnosis,
  not increasing limits or assuming green utility output. Other5 engine/motion records adequate.

- **TAB-A05 — environment capability limit.** WebKit forced-colors media matches, but CSS.supports
  forced-color-adjust=false and bare native red/green control remains red/green. Actual UA forced-color
  conformance is UNVERIFIED there; Chromium/Firefox substitute colors and visible frames were viewed.
  No product finding inferred from WebKit's simulated palette.

- **TAB-A06 — unconfirmed indicator/oracle anomaly, TAB-09.** In primary leading-icon long-label
  control, underline width≈25px matches label-width−4 within0.5px but its center is exactly16px before
  label center (all3). Original “under own label” assumption is challenged by newly accessed official
  Material Web inline-primary example whose indicator spans grouped content. The library's label-sized
  adaptation does not explicitly resolve inline placement. Existing test's tab-center assertion cannot
  settle correctness. `anomaly-geometry.json`, viewed long-label images, source addenda; forwarded to
  parent indicator owner, not confirmed and not silently excepted. Exact conformance UNVERIFIED; next
  check is an explicit design decision for this supported placement and a corresponding reference.

- **TAB-A07 — unconfirmed strict-edge/oracle anomaly, TAB-02.** Chromium RTL last target begins
 0.53125px outside row; declared tolerance0.5px is exceeded by0.03125px. Firefox0.35px/WebKit0.375px
  remain within. Label/icon are readable and hit area usable. `revealTab` requests actual fractional
  delta through native scrollBy; rounded scroll metrics are a competing explanation. Raw failure is
  retained rather than rounded into PASS. Affected precise full-target containment UNVERIFIED; next
  check is a native fractional-scrolling control. No meaningful user-facing defect established.

Additional examined observations: appearance/clipping, focus and selection/event logs, target hit
testing, native disabled semantics, ARIA snapshots, theme tokens, overlay persistence, ancestor scroll,
hydration console and real-clock intermediate motion. Green axe did not suppress native-hidden or
fieldset appearance findings. No further unexplained major deviation was observed in this finite scope.

## Component checklist

| Category | Status | Invariants / evidence / limits |
|---|---|---|
| Functional correctness | FAIL | TAB-04/06/07: state/forms/cancellation work; accepted hidden attribute fails TAB-A01. |
| Behavioral correctness | FAIL | Fresh pointer/keyboard paths work, but hidden choice remains activatable; TAB-A01. |
| Visual correctness | FAIL | Viewed light/dark/RTL/focus/native images; inherited-disabled appearance fails TAB-A02. Inline-primary reference ambiguity retained. |
| Motion correctness | UNVERIFIED | Primary normal3 engines and reducedFirefox/WebKit meet bounds with viewed native frames. Chromium reduced cadence limit and untested full standard/secondary motion remain. |
| Layout stability | FAIL | Fixed target/label motion stable, but hidden Tab consumes48px layout; TAB-A01. Strict RTL edge subclaim UNVERIFIED. |
| Accessibility | FAIL | Named tabs, native disabled and ordinary axe pass; hidden choice AX-exposed. Custom Panel-ID association defect routed; WebKit forced-color capability limit. |
| Keyboard interaction | FAIL | Normal composite entry/exit/arrows/selection/explicit-disabled pass all3; hidden Tab receives focus/Space activation. |
| Touch interaction | PASS | Actual emulated tap selects once in Chromium/WebKit at verified320px CSS viewport; Chromium real CDP touch swipe scrolls row. WebKit overflow selection uses native scroll positioning then tap; no WebKit swipe/physical-device claim. |
| Responsive behavior | UNVERIFIED | Compact320, parent280, larger typography, RTL, long labels and resize executed. Functional controls usable; exact0.53125px RTL target-edge criterion unresolved. |
| Integration | FAIL | Forms/fieldset behavior, constrained/nested overlays/outer state and public imports work; hidden fails and custom Panel-ID mapping routed. |
| Theme compatibility | FAIL | Light/material, forest dark and expressive large-text images viewed; default unavailable-state differentiation fails inherited-disabled case. Full standard-motion/brand Cartesian parity not claimed. |
| RTL | UNVERIFIED | Static RTL interaction/layout/scroll/resize across3 engines usable; precise clipped target edge remains unresolved. Dynamic inherited-direction defect belongs to parent owner and was not retaken. |
| SSR and hydration | PASS | Actual production Next server-selected buttons/streamed children with JS off, successful hydration/selection/correct generated associations/no errors; TAB-11. |
| RSC compatibility | PASS | Server-authored `/tabs`, actual text/x-component response/client reference and emitted Tab client directive. Interactive Tab is intentionally client; bare Node was not used as RSC oracle. |
| Browser compatibility | FAIL | Actual versions listed above; both own confirmed defects reproduce in all3. Other ordinary behavior/geometry interoperable in tested scope; motion/platform limits retained. |

## Findings and handoff

See [findings.json](findings.json) for machine-readable standalone finding details, expected/actual,
severity/priority, reproduction, sources, evidence, suggested fixes and regression acceptance.

| ID | Severity | Title | Invariants / key evidence |
|---|---|---|---|
| TAB-F01 | medium / P2 | Tab overrides the native hidden attribute and leaves hidden choices operable | TAB-05/06; `chromium-interop-hidden-confirmation.png`, `*-interop-investigation.json`, `*-extra-geometry.json`. |
| TAB-F02 | low / P3 | Fieldset-disabled Tabs retain enabled colors and hover/press feedback | TAB-03/06; `chromium-interop-inherited-disabled-press.png`, `*-interop-investigation.json`. |

Existing tests audited **after** discovery and independent execution, not run or treated as outcomes:
`tabs.browser.spec.ts` and `tabs-focus.browser.spec.ts`. They cover direct focus/manual/automatic
activation, cancellation, ref, basic indicator endpoints, local RTL reveal, reduced-media CSS and
focus reference playheads. Gaps: native hidden semantics and fieldset styling; custom native IDs;
fresh pointer-first vs keyboard-first composite entry; 3-engine native disabled/hidden controls;
actual paired intermediate trajectory/native video and rAF adequacy. Direct focus setup does not
establish fresh sequential entry. Current tests’ tab-center endpoint oracle does not resolve the
inline-primary design ambiguity. No source/test/threshold/baseline edits were made to compensate.

Baseline candidates/human image-diff signoff: **UNVERIFIED**, not requested or generated. No agent
approval supplied. Future implementation must add meaningful regressions/requirement IDs and rerun
against retained v1 plus justified amendments; own defects remain FAIL until independently verified.

### Images actually opened with vision tooling

All paths below are relative to this directory; other captured images are **not** claimed viewed.

- `storybook-primary.png`; `harness-basic-initial.png`.
- `chromium-presentation-light.png`; `firefox-presentation-light.png`; `webkit-compact-rtl.png`.
- `chromium-presentation-forest-dark.png`; `chromium-presentation-rtl-big-narrow.png`.
- `chromium-native-hidden-fieldset.png`; `chromium-interop-inherited-disabled-press.png`; `chromium-interop-hidden-confirmation.png`.
- `chromium-nested-overlay.png`; `chromium-normal-settled.png`; `chromium-secondary-focus.png`.
- `chromium-normal-native-contact.png`; `firefox-normal-native-contact.png`; `webkit-normal-native-contact.png`.
- `chromium-reduced-native-contact.png`; `firefox-reduced-native-contact.png`; `webkit-reduced-native-contact.png`.
- `chromium-reduced-control-native-contact.png`.
- `chromium-forced-focus.png`; `firefox-forced-focus.png`; `webkit-forced-focus.png`.
- `next-tabs-before-hydration.png`; `next-tabs-hydrated.png`.
- `chromium-touch-basic.png`; `chromium-touch-scroll.png`.

Native sheets use actual unscaled native-video crops with external time labels; sources and actual
frame paths/seeks are in `native-frame-access.json`. No interpolation/retiming/artificial poses.
Exact accessible references are listed in the immutable inventory and sanitized
`source-access-control.json`/`source-access-addenda.json`. Wholesale third-party reference downloads
under **`source-local/` are LOCAL ONLY / DO NOT PUBLISH**. They are not finding attachments.

Remaining limits: Chromium reduced cadence, exact primary-inline reference geometry/strict RTL edge,
WebKit forced-color UA support, full standard/secondary motion trajectories, physical devices/AT,
Figma and historic focus-video parity, canonical Linux baseline comparisons, performance profiling
and native browsers outside these3. These limits do not weaken the two proven failures. All own
browser contexts/processes and bounded commands were closed at handoff; shared services remain parent-owned.
