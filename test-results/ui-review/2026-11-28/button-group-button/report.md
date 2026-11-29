# ButtonGroupButton independent UI QA report

Task: comprehensive catalog QA/backlog, one independent reviewer for this public composition part.
Scope: native ButtonGroupButton actions, accepted props/ref/events/loading, one bounded parent
coupling integration. ButtonGroup variants/spacing/navigation matrix has a separate owner.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Reviewer: `/root/qa_button_group_button`. No product/test/doc/baseline edits, fixes, Issues, uploads or
baseline approval. All owned browsers were closed by each runner's `finally`.

**Overall: FAIL. Two confirmed medium defects:** accepted `hidden` still renders/focuses/activates;
explicit named submitters discard their required supplied `value`. The hidden defect corroborates the
shared Button finding. Form payload loss is specific to this composition adapter. Other anomalies
and deliberately narrow passing scopes are separated below.

## UI Invariant Discovery — completed before testing

Immutable initial version: [initial-inventory.md](initial-inventory.md).
Actual mechanical save mtime: **2026-11-29T18:30:17.691Z**. Header's18:29:02Z was the earlier
mechanically sampled discovery clock; [amendments.md](amendments.md) preserves the timing correction.
First library UI check: **2026-11-29T18:33:13.708Z**, recorded by `audit.mjs` before Storybook access.
Reference browsing occurred earlier. Prior exposure: original request, brief, architecture and public
design docs (including their verification claims); no component implementation, tests, outcomes or
images inspected until the inventory was saved. Later parent messages disclosed related root/shared
findings; these did not define initial criteria. The parent forced-colors control was disclosed after
this review's focused control had started, and was not used as this review's sole evidence.

| Discovery basis | Consulted source / independent expectation / gaps |
|---|---|
| Official specification | Exact MD3 specs/guidelines/overview rendered HTTPS200 in Chromium; live unversioned pages. Pinned AndroidX ButtonGroup.kt revision160825094a81825468a95b115bfb1b541e549856 fetched; status200 reconfirmed18:41:31Z. Width/shape coupling must protect surroundings; connected selection only affects own shape. |
| Purpose | A readable named action/choice remains operable once, unavailable while disabled/loading. |
| Public API | Group/Button docs and public ButtonGroupButtonProps/ButtonProps at this HEAD; required unique string value, inherited native props/ref/type/events/loading, omitted polymorphism/href/selection ownership. |
| Spatial relationships | Label/icons stay within action; loading preserves width; hidden has no hit area; standard press can expand/shrink neighbors while footprint/order/content remain usable. |
| Inputs | Mouse, Enter/Space, emulated touch, pointer/keyboard first use, form defaults/reset cancellation, disabled fieldset with first-legend exception, rapid release/retarget. |
| UI quality | WHATWG native button/hidden; WCAG keyboard/focus visibility. General readability/theme/RTL/constraints plus actual UA forced-colors capability controls. Figma unavailable/not needed; no parity claim. |

Full source access metadata and exact URLs: [source-access-control.json](source-access-control.json).
Wholesale external bodies exist only under `source-local/`, local-only/do not publish.

Anatomy/state/input map and counterexamples are retained in the initial inventory: button root,
decorative icons, label, loading indicator, focus/ripple layers; selection belongs to group and
disabled/loading to app. Intentional horizontal scrolling, expressive overshoot, consumer style overrides,
native first-legend behavior and absence of hidden selection form input were allowed before testing.
Standalone usage is unsupported: group-owned public composition plus explicit runtime context guard;
non-native/polymorphic component/href APIs are omitted. No invented standalone or routing contract.

All seven categories were considered: geometry BGB-05/07; layout03/05/07; motion06/07; visual04;
state01; interaction02/08; integration09/10. None was dismissed as static.

Predeclared numeric tolerances:0.5 CSS px rounding; rAF gap≤50ms,≥6 paired samples, monotonic timestamps,
no truncation. Actual intermediate motion/native frames required separately. The envelope permits
expressive growth/undershoot while anchoring group/marker, containing labels and maintaining nonnegative
gaps. Connected selection preserves actual boxes. It does not impose monotonic motion or forbid a
legitimate spring bounce. Exact Android compression ratios/pixel parity were not claimed.

Inventory amendments: the first clock correction and source-based child-prevention oracle correction
are in [amendments.md](amendments.md); no numeric threshold changed. Original wrong-oracle failures stay
in `audit-results.json`. The correct source only promises selection veto from root onChange; native
child preventDefault and root selection veto were then independently rerun.

## Execution and invariant results

Environment: macOS27.2.1 build26B131, arm64; Node26.13.1/npm11.20.0 via asdf; Playwright1.64.1.
Actually launched Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox used only its own isolated
`CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-button-group-button`; no global profile changes.
Desktop1200×950; constraints320×850 with actual320px CSS viewport; emulated touch390×844 with actual
innerWidth/clientWidth390; motion720×480. Light/dark, RTL content/icons,200% rem text, expressive and
standard schemes, normal/reduced. No physical touch device, real iOS or Linux baseline claim.

Commands (all owned diagnostics; no build/service/root suite changes):

- `asdf exec node .../source-consult.mjs` plus pinned HTTPS curl: exact official access.
- `asdf exec node .../audit.mjs`:67 retained checks;12 initial failing assertions comprise9 confirmed
  native failures and3 wrong child-selection-prevention oracles. No runner/console/page errors.
- `asdf exec node .../discriminate.mjs`: fresh native controls in all3 engines reproduce both defects,
  native submit preventDefault and documented root onChange veto pass.
- `asdf exec node .../motion-audit.mjs`:18 real-clock records,6 contexts; shared recorder/spatial analysis.
- `asdf exec node .../extract-frames.mjs` failed: cached ffmpeg has noVP9 decoder. PIL probe unavailable.
  Both retained in [tooling-artifacts.json](tooling-artifacts.json). The successful native-browser decode
  fallback is `extract-browser-frames.mjs`, retaining34 native frames plus labelled contacts.
- `asdf exec node .../forced-audit.mjs`: matched system-color/native auto/none controls, all3 engines.
- `asdf exec node .../production-audit.mjs`: production HTML/hydration and actual Next RSC streaming.

| Invariant / initial + amendment | Result | Expected vs observed / evidence / limits |
|---|---|---|
| BGB-01 | PASS within tested action/loading scope | Mouse+Enter+Space exactly3 callbacks in each engine; unavailable actions0; loading native disabled+busy, name retained. Emulated touch exactly1. `audit-results.json`, events/axe, light-loading/touch viewed. No full parent selection matrix claim. |
| BGB-02 | FAIL | Ref/type/default no-submit, explicit submit event, normal/cancelled reset, fieldset/legend and native default prevention pass. Named submitter native value and FormData are empty in both modes vs native supplied value. `discrimination-results.json`, all3 viewed native-repro images. Child-prevention selection assertion corrected, not a defect. |
| BGB-03 | FAIL; other responsive scope limited | `hidden=true` is visible, in accessibility tree, Tab-focusable and mouse-activatable in all engines. Native hidden control is absent. Custom scrolling RTL long-label row remains activatable at320px/200% text, but that assertion alone does not establish text reveal at both scroll extremes. Enlarged ordinary groups visibly overlap labels; parent-root owner investigates this integration (A5). |
| BGB-04 | UNVERIFIED across complete theme/forced-color scope | Normal light/dark and focus viewed; axe0 violations in3 engines. Hidden failure independently affects perceivability. Chromium forced selected-label white blocks also occur for exact bare Highlight/HighlightText controls; Firefox readable, WebKit actual adjustment unsupported. A6 limits platform signoff; no component defect attribution from emulation alone. |
| BGB-05 | PASS for loading/ordinary measured content; UNVERIFIED enlarged allocation | Loading width unchanged within0.5px in3 engines; coupled labels contained in actual samples and nested center hit succeeds. Long constrained/enlarged adjacent-label integration remains A5/root-owned. No broad content-growth PASS inferred from action counts. |
| BGB-06 | UNVERIFIED for full shape choreography; PASS actual fixed boxes/reduced/settlement | Connected actual boxes stay fixed, paired sampling adequate, reduced durations0s and endpoint states/input remain. Normal CSS radii interpolate but9999px saturation/clamped0/rebound needs parent shape review (A4). Native selected frames are viewed; exact video/rAF synchronization not asserted. Rapid final active=false,inks0,width restored,animations0 all6 contexts. |
| BGB-07 | PASS bounded footprint/order/content; UNVERIFIED full MD3 coupling fidelity | Shared actual rectangles satisfy group/marker anchor, containment, nonnegative gaps in all18 records. Normal middle widths have many intermediate poses and native frames visibly show expansion/release. Numeric Android compression-limit mapping and entire parent variants remain outside this child audit. |
| BGB-08 | PASS tested fresh LTR selection entry/exit | Fresh keyboard: entry→first→ArrowRight skips disabled→second→Space→Tab exits; Shift+Tab returns. Fresh pointer-first second click→Tab exits all3 engines. Visible focus image viewed. Wider orientation/RTL navigation belongs to root; no blanket RTL navigation claim. |
| BGB-09 | PASS tested nested action | Real action inside Popover inside Dialog logs once, center hit true after1200→640 resize; viewed dark overlay. No full overlay focus/lifecycle audit. |
| BGB-10 | PASS tested production boundary | HTML200 contains styles/native child; hydrated ordinary action count2; actual Next RSC200 `text/x-component` includes ButtonGroupButton client reference and server-authored Choice one; streamed click selects. Emitted module retains use client. No RSC-purity or bare react-server import inference. |

Spatial raw evidence: `artifacts/<engine>-<scheme>-<mode>-{coupled,own,rapid}.json` and
`motion-results.json`. No violations/truncation; minimum per-rule paired coverage56 frames (108Firefox);
maximum gap47.3ms overall. Coupled/own/rapid frame counts are respectively67/60/56 expressiveChromium,
65/60/56 standardChromium,66/61/56 expressiveReduced,66/60/56 standardReduced,
127/119/108 Firefox,67/63/59 WebKit. Expressive middle width184→257.625→178.469→184 is permitted
overshoot within the declared usable footprint; this is not a zero-overshoot oracle.
Content containment/gaps were actually checked, while exact source compression mapping was not.
Native recordings are screenshot-free during input. Some extracted wall-offset frames are white before
first video paint; those frames are retained and earn no interpolation claim. The contacts contain
useful intermediate width/release poses; selected-corner trajectory remains A4/UNVERIFIED.

## Anomalies and investigation beyond assertions

**A1 / BGB-03 — confirmed defect (medium/P2).** `hidden` accepted native prop leaves a rendered40px
button, Tab focus, accessible named button, positive center hit and real callback in Chromium/Firefox/
WebKit. Matched native button remains display:none. Minimal diagnostic CSS never overrides the product
display. Mechanism: shared Button author display wins over UA hidden styling; no hidden rule restores
semantics. Evidence: native repro images, discrimination-results, main hidden rectangles. FAIL.

**A2 / BGB-02 — confirmed API inconsistency (medium/P2).** An explicitly named `type=submit`
ButtonGroupButton (`value="save"`) actually submits `operation=""` in both none and toggle modes;
bare identical button submits `operation="save"`. Required unique value still serves selection, and
ordinary own actions remain ordinary actions; the defect is loss of the explicit native submitter
payload, not a demand for automatic selection form fields. Public docs accept Button props except
component/href/variant/size/selected; types replace native value only with a required string identity,
without documenting an empty submit payload. Actual native property and value attribute are missing.
Code confirms destructured value never reaches Button in none mode; Toggle consumes identity in
selection mode. Repeated minimal form+actual submitter+FormData controls exclude server/fixture cause.
Evidence: discrimination-results and native-repro images; main submit logs. FAIL.

**A3 / BGB-02 — wrong oracle, corrected and rerun.** Initial child onClick.preventDefault selection
veto failed in all3. Base UI primary docs distinguish native prevention from preventBaseUIHandler;
library only explicitly promises root onChange veto. Minimal controls prove native submit suppressed
and root newly preventing change keeps selection. Preserve original failure; no defect.

**A4 / BGB-06/07 — unconfirmed parent-owned shape anomaly.** Connected radius8↔9999 saturates actual
rounding for most of its computed path, reverses through clamped0 then rebounds toward large radii.
This cannot be declared acceptable just because a spring/rect assertion passed, nor defective from
an invented global no-overshoot rule. Native frames show endpoint/square changes; our wall-offset video
samples do not precisely establish effective corner timing. Parent root owner independently measures
bounded-radius controls/source choreography. No duplicate child finding; shape claim UNVERIFIED.

**A5 / BGB-03/05 — observed parent integration allocation anomaly.** Actually viewed
`dark-rtl-enlarged.png` shows ordinary group's labels colliding after320px/200% text. The dedicated
scroll-parent row has a reveal affordance; other diagnostic groups do not. Competing cause is inherited
Button nowrap plus parent shrink allocation, not invalid browser viewport (actual320). Exact geometry/
API ownership is investigated by root owner; no repeated child variants matrix or duplicate issue.
Affected complete constrained-layout claims UNVERIFIED pending parent evidence. This does not hide A1.

**A6 / BGB-04 — environment/emulation anomaly, not confirmed component defect.** View of
`forced-colors.png` exposed unreadable selected white backplates despite green axe/main assertions.
Focused fresh controls were built before viewing parent control outcomes. Own evidence reproduces the
same failure on bare direct-text/nested-span buttons with Highlight/HighlightText; native none-adjust
is readable. Firefox all readable; WebKit CSS.supports false and auto/none red/yellow unchanged.
Attribution to library is unsupported; Chromium forced-color readability and physical high-contrast
signoff remain UNVERIFIED. Source CSS Color Adjustment2025-12-16 accessed, no hypothetical workaround
implemented or source modified. `forced-results.json` and3 focused images retained.

## Component checklist

| Category | Status | Invariants/evidence/limits |
|---|---|---|
| Functional correctness | FAIL | BGB-02/A2 submitter payload; action/loading/reset subsets pass. |
| Behavioral correctness | FAIL | BGB-03/A1 hidden real activation; ordinary input/cancellation subsets pass. |
| Visual correctness | FAIL | BGB-03/A1 visibly hidden content; normal state images viewed; A4–6 limit broader signoff. |
| Motion correctness | UNVERIFIED | BGB-06/07 paired actual geometry/reduced/rapid pass; parent-owned corner choreography A4 unresolved. |
| Layout stability | UNVERIFIED | BGB-05/07 loading/group/marker stable in measured runs; full enlarged allocation A5 unresolved. |
| Accessibility | FAIL | A1 hidden exposed in tree/focus despite axe0; forced-color physical scope A6 unverified. |
| Keyboard interaction | FAIL | A1 hidden included in actual Tab; bounded fresh normal navigation works. |
| Touch interaction | PASS | BGB-01 real Playwright emulated touchscreen tap logs1 at verified390px; no physical-device claim. |
| Responsive behavior | UNVERIFIED |320px/200% text + actual width, resize/scroll action run; A5/both scroll extremes limit complete readable-content claim. |
| Integration | FAIL | Native explicit submit payload A2/hidden A1; fieldset/reset/nested action/Next subsets pass. |
| Theme compatibility | UNVERIFIED | Light/dark normal viewed, schemes run; Chromium forced-color platform anomaly/WebKit unsupported adjustment. |
| RTL | UNVERIFIED | Localized RTL icons/action/scroll scope exercised; exact logical ordering/all reveal endpoints and parent RTL navigation not signed off here. |
| SSR and hydration | PASS | Production HTML200 + hydrated real callbacks; no console/hydration errors. |
| RSC compatibility | PASS | Actual server-authored Next stream/client reference/use-client emitted boundary; component intentionally interactive/client. |
| Browser compatibility | FAIL | Native defects reproduced Chromium156.0.8078.4/Firefox157/WebKit27.2; other listed subsets executed; no other browsers claimed. |

## Images actually opened with vision tooling

All paths below relative to this directory (individual captures exist unchanged):

- `artifacts/storybook.png`, `light-loading.png`, `native-hidden.png`, `dark-rtl-enlarged.png`.
- `artifacts/keyboard-focus.png`, `forced-colors.png`, `nested-overlay.png`, `touch.png`, `production-streamed.png`.
- `artifacts/native-repro-chromium.png`, `native-repro-firefox.png`, `native-repro-webkit.png`.
- `artifacts/forced-focused-chromium.png`, `forced-focused-firefox.png`, `forced-focused-webkit.png`.
- `artifacts/native-contact-normal.png`, `native-contact-reduced-cross-browser.png` (34 decoded native
  frame thumbnails presented; white prepaint frames are visible limitations).
- Individually at native size: `artifacts/native-frames/chromium-expressive-normal-selection-first-220.png`,
  `...-selection-first-280.png`, `...-coupled-down-50.png`.

## Findings and handoff

Machine backlog: [findings.json](findings.json), two confirmed medium/P2 items. Consolidate A1 with
shared Button hidden; A2 is ButtonGroupButton native-value forwarding. Exact reproduction is
`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/button-group-button/repro.html`.

Existing colocated tests were audited after discovery: they cover group selection, pointer/key activation,
root veto, RTL, endpoint radius/gap and one press-width poll. Missing regressions include accepted hidden
render/focus/click and explicit submitter.value/FormData (both selection modes). Endpoint radius and
width polling alone miss content/corner trajectory and native paint issues. General methodology gaps:
baseline-sensitive platform claims must be narrow; native video wall clock needs in-scene calibration;
computed forced-colors match does not establish UA behavior; semantic native controls must accompany
form/global-attribute assertions. Diagnostic contact dependencies should not presume PIL/VP9 ffmpeg.

No source/tests changed, therefore no fix re-verification performed. After fixes rerun the retained native
repro and all3-engine affected checks independently; preserve default actions, loading, first-legend,
reset-cancellation and selection identity. Source bodies remain local-only. Baselines/candidates/human
signoff: NOT APPLICABLE to this audit; no approval issued. Figma parity, full root matrix, real devices,
physical high-contrast and exact source motion parity remain outside claims or UNVERIFIED as above.
