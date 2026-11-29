# Tab — initial UI Invariant Discovery, v1

Date: 2026-11-29. Mechanical save timestamp: `discovery-timestamp.json` (inventory file mtime).
Reviewer: independent `/root/qa_tab`. Scope: public **Tab** only. Tabs, TabList, TabPanel,
Badge, ThemeProvider and overlays are composition controls, not independent audits of their owners.
Original task: full independent catalog QA and actionable backlog; no product/test/baseline fixes.
Worktree: `/Users/abriginets/react-md3e`, branch `main`, HEAD
`7d51532e4ab8785c9ccca063079a47de7272f435`. Initial git status contained unrelated untracked
`.github/ISSUE_TEMPLATE/` and `docs/testing/qa-audit-2026-11-28-checkpoint{.archive.json,.md}`.
Node 26.13.1 via asdf; shared built Storybook 6106, public-package Vite 6206, production Next 3100.

First library UI check: not yet performed; record mechanically in execution.
Prior exposure: read required design/public API docs, including their focus-verification narrative,
SSR implementation descriptions, claimed Chromium coverage and architecture descriptions. These are
documentation claims, not accepted results. No component implementation, tests, outcome files,
screenshots/traces or sibling reports read. Official-site reference browsing is not a library UI check.

## Sources and six discovery bases

| Basis | Actually consulted sources, revision/access, expectations and gaps |
|---|---|
| Official specification | Exact MD3 Tabs specs/guidelines/accessibility URLs below rendered in real Chromium, HTTP 200 at 2026-11-29T20:38:57–20:39:05Z. Living pages expose no immutable revision. Native Web tool only returned JS shell. AndroidX Primary/SecondaryNavigationTabTokens.kt fetched HTTP 200 at pinned `009564af4f3f92df06e213711cb5327ceabc4e47`, token v0_162. Confirms anatomy, label/icon measurements, active/inactive distinction, 48 CSS px target, centered content and optional status. Web maps dp to CSS px at scale 1. No Figma nodes or supplied historic focus videos accessed, so no Figma/video parity claim. |
| Component purpose | Tabs switch peer related content. A Tab must be a named, perceivable and operable choice; it must expose which content it controls and whether selected/unavailable. Scrollable long labels must remain discoverable; fixed labels may truncate. |
| Public contract | `docs/components/tabs.md` API/presentation/rendering sections and `packages/react-md3e/src/components/tabs/tabs.types.ts`, family index and package exports at HEAD. Required string/number `value`, label precedence, icons top/start, badge, disabled, disableRipple, native button props/ref. Always type=button; no render/polymorphic API. Disabled may receive arrow focus but cannot activate. Default manual activation, native events may cancel. Tabs owns selection; Tab must mirror that state. |
| Spatial relationships | MD3 specs measurements plus public presentation contract: icon/label/badge belong to target, centered within it; indicator under matching label/tab; no content movement on focus. Fixed row may clip/truncate text but target remains usable. Scroll reveals belong to list, not ancestor page. Parent indicator may travel between tabs within list. |
| Expected user interactions | WAI APG Tabs pattern (web read 2026-11-29), Base UI Tabs v1.9.0 docs (web accessed same date), public contract. Pointer/tap/Enter/Space activate enabled tabs once; arrows move focus, disabled remains nonactivatable, ordinary Tab exits composite. Test keyboard-first and pointer-first fresh states. Native button/form/hidden/fieldset behavior follows HTML contract. |
| General UI quality | `docs/testing/ui-quality.md`, report template, AGENTS, README, architecture and shared motion/spatial utilities read. APG names/roles/relationships/focus, perceptible state, readable contrast and operable targets. No numeric universal contrast tolerance invented; axe applicable rules plus image/manual inspection. MD3 source supports default 48×48 target; consumer deliberate style overrides excluded. |

Accessible exact references:

- https://m3.material.io/components/tabs/specs
- https://m3.material.io/components/tabs/guidelines
- https://m3.material.io/components/tabs/accessibility
- https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/PrimaryNavigationTabTokens.kt
- https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SecondaryNavigationTabTokens.kt
- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- https://base-ui.com/react/components/tabs (v1.9.0)

`source-access-control.json` contains sanitized access metadata. Wholesale downloads live ONLY in
`source-local/` and are local-only/do-not-publish. Public docs/types are promises where declarative;
their existing implementation or verification conclusions are not oracles.

## Anatomy/state/input map and counterexamples

Native button target → decorative icon, visible label (label overrides children), optional
consumer-owned badge, hover/press/ripple/focus presentation. Selected underline is family-owned
integration. Parent Tabs owns selected value; Tab owns activation/focus and native attributes.
States: enabled selected/inactive, disabled, keyboard focus/pointer focus, press, hidden, unmounted;
theme/direction and parent constraints vary presentation, not value meaning.

Journeys: enter by keyboard, focus another tab, explicitly activate, exit; choose by pointer first,
then keyboard exit/reentry; touch select and horizontally reveal overflow; disabled attempt; native
form/fieldset containment; label/icon/badge presentations; constrained/long/RTL/larger-text layouts;
normal/reduced focus and indicator transition; repeated fast selection; production SSR hydration.

Counterexamples accepted: manual focus need not select; disabled tabs may be arrow-focusable;
controlled selection need not update until consumer changes prop; fixed long text may ellipsize;
scrollable offscreen tabs are not viewport defects; expressive indicator may overshoot endpoints
within the declared row envelope; arbitrary consumer badge content need not be auto-dismissed;
native disabled fieldset first-legend exemption; native platform keyboard preferences differ.
No unsupported link/render API, swipe-to-switch-panels, vertical orientation or form-input/reset
state is imposed on Tab. Native hidden is a supported button attribute, rather than a request for
the parent selection model to reset.

## Predeclared evidence/measurement rules

Default geometry tolerance **0.5 CSS px** for fractional CSS/DOMRect precision at DPR 1, chosen before
observation; dimensions from explicit token geometry may differ only within that tolerance. No
pixel equality baseline is assumed. Spatial utility: tolerance 0.5, max rAF gap **50ms**, minimum
**3 paired samples** per relationship, no truncation/monotonic timestamps. Normal transition needs
actual intermediate poses (not only callback cadence) plus native video/frame inspection; inadequate
cadence/poses leaves relevant motion UNVERIFIED and triggers a screenshot-free real-clock control.
Reduced motion needs equivalent inputs/final semantics and bounded geometry, not interpolation.

## Invariants

Every entry below includes scope/preconditions, relationship/outcome, exception, provenance,
verification/adequacy criterion and checklist linkage. Registry search revealed no Tab-specific IDs;
local IDs are retained rather than forcing unrelated seed IDs.

| ID / category | Falsifiable contract; scenarios and exceptions | Source/type/rationale | Verification and adequate decision evidence | Checklist rows |
|---|---|---|---|---|
| TAB-01 geometry | Default enabled targets in text, stacked icon+label, inline icon+label and icon-only rows: text/inline ≥48px high, stacked 64px, icons 24px, default usable width≥48px; centered icon/label, 8px inline gap and 2px stacked gap. Consumer style overrides and resized arbitrary icon descendants excluded. | Explicit MD3 specs/AndroidX/public docs; adequate touch targets/readability. | DOMRects, inner wrappers, hit tests + viewed image at DPR1 in 3 engines. ±0.5px; no dimension claim for unmeasured children. | Visual, touch, responsive, browser |
| TAB-02 layout | Fixed long label at 280–320px parent may truncate but stays inside its own target without covering sibling content; full label remains accessible. Scrollable row preserves long label and reveals focused/selected Tab without changing ancestor scroll. Icons/badges retain documented spacing (inline 4px, stacked overlap6px). | Explicit public docs + MD3 specs/guidelines, derived no-overlap and local scroll rationale. | Paired text/icon/badge/target/parent rects, scroll logs and viewed long/RTL images; real arrow and resize. Oversized arbitrary badge is consumer-owned; no arbitrary width maximum. | Layout, responsive, accessibility, RTL, integration |
| TAB-03 visual | Selected/inactive/unavailable, hover/press and keyboard focus are distinguishable in light/dark/brand schemes. Primary active content uses primary; secondary active content onSurface; label titleSmall. Focus remains visible inside target without obscuring content/indicator. | Explicit MD3/public docs; derived perceivability; contrast via applicable axe rules. | Computed token colors/type + viewed images of meaningful states, axe and forced-colors capability controls. No Figma/historic-video parity. | Visual, theme, accessibility |
| TAB-04 state | Tab aria-selected and active presentation correspond to parent selected value; enabled pointer/Enter/Space change to own string/number value once. Controlled value held unchanged must remain unchanged. Repeated activating already selected Tab need not emit selection change. | Explicit public contract/APG/Base UI, purpose. | Real input logs of click/change/focus and ARIA/panel state; controlled held case; exact event count for new selection, no count invented for automatic registration. | Functional, behavioral, keyboard, touch |
| TAB-05 interaction | On fresh keyboard-first and pointer-first pages, one sequential composite entry stop; Tab/Shift+Tab exit the row; manual arrows do not activate; Enter/Space activate focused Tab; disabled Tab never activates by pointer/keys, even if arrow-focusable. RTL follows physical logical direction. | APG/public docs, explicit/derived. Native WebKit ordinary Tab preference is controlled against bare button + Option+Tab before attribution. | Actual key/mouse/touch inputs, activeElement/tabIndex/selection logs before/after. No DOM focus call substitutes for entry/exit proof (focus may set a native sentinel). | Behavior, keyboard, RTL, browser |
| TAB-06 integration | Accepted native attributes/ref reach a BUTTON type=button; name, title, class/style/data attributes and callbacks survive. No surrounding form submit on selecting Tab. Hidden has ordinary native button visibility/hit/AX semantics; disabled fieldset blocks normal activation with first-legend exception. | Explicit public native-button contract; derived native HTML interoperability. | Equivalent bare buttons with matching attrs/fieldset positions, real input, ref log, form submit/FormData and visibility. No form-input reset imposed because Tab is type=button and parent owns value. No render prop accepted. | Functional, integration, accessibility |
| TAB-07 interaction/state | User onClick/onFocus prevention must prevent Base UI activation where public docs promise it; enabled Tab must remain usable afterwards. disableRipple removes optional effect without changing selection/focus. | Explicit public docs; cancellation and effect optionality. | Preventing controls versus ordinary enabled Tab, real inputs/event logs and transient effect DOM/animations; no claim from mere attribute presence. | Functional, behavioral, integration |
| TAB-08 motion/layout | Focus or selection (fixed uns crolled row with stable content) must not translate/resize target or label beyond0.5px. Rounded focus frame stays inside target, grows inward then rests; selected frame leaves indicator clearance4px primary/3px secondary. Reduced motion has no focus pulse/ripple/finite transitions. | Explicit documented focus web adaptation and MD3 focused state; derived stable content rationale. Historic recording unavailable → no video-calibration claim. | Shared recordMotion actual paired target/label/list rectangles, focus pseudo geometry plus native frame view, animation/state logs; focus pulse intermediate poses needed. Resize/intentional scroll excluded only from fixed-content bounds. | Motion, layout, visual, keyboard |
| TAB-09 motion/integration | On adjacent and rapid forward/back selection, parent indicator may translate/stretch/overshoot between endpoints but must stay inside owning row content boundary and bottom edge, with height3px primary/2px secondary. Stable endpoint under own label: primary width max(24,labelWidth−4), secondary full target width. Tab/label geometry stationary. | Explicit MD3/public indicator contract; derived visible attachment with usable row. No monotonicity imposed. | Shared motion/spatial rects + real-clock recording/native frames normal and reduced; paired row/indicator/Tab rects. At endpoint center and width±0.5px; midpoint need not point to a tab. No audit of all parent behaviors. | Motion, layout, integration |
| TAB-10 integration | Named Tab works inside constrained/scrolling container and nested Dialog/Popover with its own theme/direction; clicking does not dismiss overlay or affect independent outer selection. Resize/reveal must not scroll unrelated ancestors. | Public nested composition and local-reveal contract, derived operability rationale. | Nested real control interaction, hit tests/focus/event/scroll logs and viewed constrained/RTL images. Parent's own overlay trajectory outside Tab audit. | Integration, responsive, RTL, theme |
| TAB-11 integration | Explicit selected Tab server markup is available in production Next before hydration; post-hydration selection/relationships remain meaningful without console hydration errors. Tab may be a client entry; server-authored composition is allowed. CSS loads through built exports without source alias. | Public docs, architecture/AGENTS; explicit. | Production `/tabs` server HTML, real browser interaction/console + RSC route/module boundary inspection. SSR alone does not prove RSC purity; bare react-server Node is not framework oracle. | SSR/hydration, RSC, browser |

## Category coverage

| Geometry | Layout | Motion | Visual | State | Interaction | Integration |
|---|---|---|---|---|---|---|
| TAB-01/02 | TAB-02/08/09 | TAB-08/09 | TAB-01/03 | TAB-04/07 | TAB-05/06/07 | TAB-06/09/10/11 |

All seven categories apply. Polymorphic rendering, native input/reset, vertical tabs and panel swipe
are NOT APPLICABLE with public API evidence above. Physical touch/assistive-tech testing remains a
capability limit, not inferred success.

## Finite planned scenario matrix

1. Built Storybook main primary/secondary presentations, actual pointer/focus + screenshot.
2. Diagnostic public built-package harness, Chromium/Firefox/WebKit at1280×900: semantics/ref/attrs,
   label precedence, icons/badge, disabled, keyboard-first and pointer-first entry/exit, cancellation,
   control-held selection and form/fieldset/native hidden controls; axe.
3. Boundary: fixed long/localized labels at280px and larger text; scrollable row at320px; resize to
   320×700 and back; RTL arrow/reveal with ancestor scroll logs and hit testing.
4. Boundary: named icon-only disabled/selected controls and bare native fieldset/hidden controls.
5. Normal/reduced real-clock focus and adjacent/rapid reverse selection, shared paired-rect spatial
   analysis, native video frames actually viewed; one primary meaningful parent indicator integration.
6. Light/dark plus precomputed expressive/brand theme, RTL and forced-colors capability check.
7. Emulated mobile/touch (viewport meta + actual CSS viewport asserted), select and overflow reveal.
8. Nested overlay + constrained parent and independent outer Tabs; actual focus/hit/state checks.
9. Production Next `/tabs`: server/RSC-authored composition, hydration and actual activation.
10. After discovery/testing only: inspect Tab-related existing tests for coverage/oracle gaps.

No whole-family/Cartesian sweep, global tests/builds/formatters, baseline generation/signoff, fixes,
Issue posting or asset publication. Preserve invalid diagnostics and amend after observation only.

## Pre-test spatial envelopes

- Fixed Tab focus/selection: target/label x,y,width,height within their before-input values±0.5px;
  label contained by target. Focus frame lies inside target; no outer-page travel is allowed.
- Parent indicator selection: contained by row content rectangle; bottom attached to row bottom;
  width may vary and expressive overshoot is allowed inside that boundary. No no-overshoot rule.
  Height3px(primary)/2px(secondary); endpoints label/tab-associated as TAB-09. No envelope fitted to
  observed peaks. Local row scrolling may move all children together; use paired current row bounds.
- Ripple may expand inside target and fade; it must not move the target/label, block hits, or escape
  its visual clipping. disableRipple and reduced motion eliminate it.
- Resize/scroll exploration uses containment/locality rather than initial absolute x,y.

Open criteria: Figma nodes/historic focus videos inaccessible to this session; no parity claim.
Brand contrast and platform forced-color support require measured controls. SSR fallback/panel
registration timing is an explicit documented exception, not an assertion of association before mount.

Amendments: none before first UI observation. Append all later amendments to `report.md`; retain this file.
