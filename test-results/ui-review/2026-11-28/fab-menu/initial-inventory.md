# FabMenu independent UI QA — initial inventory v1

Saved: 2026-11-28T19:57:01Z. Reviewer: independent `/root/qa_fab_menu` agent.
Original task: comprehensive independent catalog QA and backlog, no fixes or baseline changes;
this agent audits ONLY FabMenu root. FabMenuItem is exercised as integration, independently owned elsewhere.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Concurrent uncommitted `.github/ISSUE_TEMPLATE/` is parent work. Diagnostic ownership is this directory only.
First product UI check: not yet executed. Initial version is immutable; amendments go in report.md.

## Discovery and independence

Read AGENTS.md, README.md, docs/architecture.md, docs/testing/ui-quality.md, report template,
`.codex/agents/ui-qa.toml`, docs/components/fab.md, docs/components/menu.md, public FabMenu/Menu types,
and shared motion.ts/spatial.ts tooling. The design documents contain implementation and verification
claims; those were necessarily visible with the contract and are disclosed here. No component source,
existing test outcomes, tests, product screenshots, or traces have been inspected. Their claims are
not correctness oracles. Source-access Chromium sandbox startup failed, retained in launch-failure.txt;
an authorized escalated browser succeeded on official external sources only, before product observation.

## Six bases / references and access

| Basis | Actual source, revision/access and implications |
| --- | --- |
| Official specification | Rendered official Material FAB menu specs/guidelines/accessibility in Chromium on 2026-11-28; full rendered text retained in sources.json. https://m3.material.io/components/fab-menu/specs ; /guidelines ; /accessibility. Initial web extraction returned JS shells. Current rendered site establishes 2–6 related actions, 56dp close, shared top trailing corner, RTL mirroring, scrolling in limited height and unobstructed close. Web explicitly delegates semantics to FAB + Menu. |
| Component purpose | Same official guidelines: reveal a compact related-action set from one prominent floating action; successful selection and escape must stay available when content/space changes. Derived reachability and stable ownership protect that task. |
| Public contract | docs/components/fab.md and fab-menu.types.ts at HEAD above. Root accepts regular/medium/large, 3 tone families, disabled, open/defaultOpen/cancelable callbacks, native wrapper props, fabProps, menuProps with container/offset/keepMounted/modal/finalFocus. Popup above trailing edge; original footprint reserved; close 56px, 20px icon. Menu docs/types provide exact web keyboard/dismissal/native event contract. These are explicit promises, not validation of code. |
| Spatial relationships | Official specs common corner + wrapper reservation; public docs 8px button/item gap, portal collision/scroll boundary, close outside scroll. AndroidX FloatingActionButtonMenu.kt at `33b3d2d28722bf91670634ab0e707192330de497`, downloaded 200 via browser request and retained sources.json: TopEnd default, scrolling layout, finite stagger. Native dp adapted to CSS px at default density; native focus is not copied to web. |
| Expected user interaction | https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/ and /menubar/ accessed with web tool today: menu-button semantics, Enter/Space initial focus, arrow navigation, disabled discoverability, Escape restoration and Tab dismissal. Public Menu's pointer opening focuses container; keyboard opening selects item. Cancellation and controlled ownership are explicit library promises. |
| General UI quality | https://www.w3.org/WAI/WCAG22/Understanding/reflow.html accessed today: no information/function loss at 320 CSS px without two-axis reading. Derived focus visibility, unclipped settled text, reachable controls and no unintended form submission. Theme contrast assessed with axe/manual images; no blanket accessibility certification. |

Unavailable: Figma nodes/kit not opened, so no Figma parity; official motion videos not decoded, so no
frame-for-frame timing parity. The official site gives native vs web variation; native initial close-button
focus does not override the documented web Menu adaptation. Current official specs recommend variable
web gaps; documented 8px is an intentional library/native-pill adaptation, not an official web deviation.

## Anatomy, state and input map

- Consumer wrapper reserves closed FAB size; native toggle and decorative icon change shape/name.
- Portalled Menu popup contains 2–6 flat action pills; menu semantics/focus and lifecycle belong to Menu.
- Root owns uncontrolled state or accepts consumer-controlled `open`; state requests can be canceled.
- States: closed, opening, open, closing, interrupted/reopened, disabled, controlled held open/closed,
  canceled opening/closing, short scrollable popup, retained hidden popup, disposed popup.
- Inputs: mouse, keyboard Enter/Space/arrows/Home/End/text/Escape/Tab, emulated touch, outside press,
  native callbacks, prop updates, viewport resize, document/ancestor scroll.
- Journeys: open → inspect/choose → one action/close/focus restoration; open → cancel/dismiss;
  disabled actions remain discoverable but inert; mobile/RTL/long text must preserve both choice and escape;
  nested dialog must retain parent and focus when menu closes.

Counterexamples considered: wrapping can increase row heights; viewport collision can legitimately change
popup side/alignment (must remain reachable and not cover close); portal is not constrained by wrapper clip;
spring overshoot is allowed if geometry remains usable and anchored; width-reveal clips text during entry;
scrolling may place offscreen items outside popup until user scrolls; consumer owns placement/margins;
controlled consumer may ignore state requests; `modal=false` allows outside activation; disabled items
receiving focus is intended. None invalidate the conditional contracts below.

## Categories and predeclared tolerances

All seven apply: geometry FM-01/02/03; layout FM-03/04/05; motion FM-06/07/08;
visual FM-09; state FM-10/11/12; interaction FM-13/14/15; integration FM-16/17/18.
No registry FAB requirement IDs currently exist in docs/testing/ui-requirements.json (search returned none);
local IDs protect newly audited contracts.

Geometry equality tolerance: 1 CSS px, to cover fractional layout/serialization; explicit token dimensions
tolerance 0.75 CSS px at default density. Text may wrap; no tolerance permits inaccessible settled text or
control occlusion. Spatial recording tolerance 1 CSS px, max rAF gap 50ms, min 8 paired samples per ongoing
normal transition; require at least 3 actual distinct intermediate poses (dimensions or relative positions)
between endpoint bands. For reduced motion at least 2 paired samples; interpolation not required. Recording
must not truncate. Native frames/video must be viewed; inadequate cadence remains UNVERIFIED. These limits
were chosen before observing implementation and will not be relaxed to pass. No exact timing oracle is claimed.

## Invariants

Every entry lists scenario, expected outcome, exceptions, provenance/classification, and adequate verification.

### FM-01 — geometry, layout: reserved footprint

For regular/medium/large closed → open → close in unconstrained consumers, wrapper reserves respectively
56/80/96 CSS px and adjacent in-flow markers do not shift by >1px. The toggle starts at that size; expanded
toggle settles 56×56. Exceptions: deliberate consumer layout/style changes or viewport reflow. Explicit public
FAB geometry/footprint, supported by official 56dp close. Measure wrapper/button/sibling rectangles before,
during and after; view images. Fail wrong dimensions or state-driven sibling displacement. Rows: visual,
layout, responsive, integration.

### FM-02 — geometry, motion: shared corner

For all sizes and directions, close button top and trailing edge stay attached to the original FAB top and
trailing edge (1px) throughout expansion/collapse. LTR right; RTL left. Wrapper may not translate due merely
to open state. Expressive width/shape overshoot is allowed toward the leading/bottom side while attachment
persists; available viewport bounds still apply. Explicit official specs + public docs. Paired actual bounds
via recordMotion + analyzeSpatialConstraints, endpoint images, hit probes. Rows: motion/layout/RTL.

### FM-03 — geometry, layout: popup and close separation

At settled open with adequate space, actions align at toggle trailing edge; button/item gap is 8px ±1px,
neighbor item gap 4px ±1px (integration observation only). All popup visible region bounds stay within the
viewport and close center hit reaches close. During motion items may reveal from zero width but must not
overlap/obstruct the close button; min signed popup-bottom→toggle-top gap 0. Collision shift/flip is allowed
when needed if selection/escape remain accessible. Explicit docs, derived non-obstruction from official
accessibility. Actual paired bounds, hit tests, real close and screenshots in ample and short layouts.
Rows: layout/motion/responsive/integration/accessibility.

### FM-04 — layout: constrained height/width and text

At 320px width, 256px height, 6 items and long localized labels, popup fits available viewport; all commands
can be reached by scrolling/keyboard; settled labels wrap instead of silently truncating; close stays
outside scroll area and independently usable. Document must not gain horizontal overflow because of popup.
Long unbroken words may require wrap/overflow handling; arbitrary 1px-wide custom containers excluded.
Explicit docs + official guideline + derived WCAG reflow. Record client/scroll sizes and each focused item's
visible/hit bounds, scroll first/last, view images. Rows: responsive/layout/a11y/keyboard/touch.

### FM-05 — layout: resize and typography

Open 6-item popup resized between 1280×800, 320×568 and 568×256 and enlarged to 200% text must preserve
readable labels, reachable close/commands and alignment as possible after collision handling. Font wrapping
and vertical scroll are legitimate. Explicit adaptive purpose + derived reflow. Actual browser resize/font
scope, view images, real keyboard/action. Rows: responsive/layout/visual.

### FM-06 — motion: normal trajectory and glyph stability

Open/close normal transition must produce actual intermediate width/shape/visibility poses for toggle and
actions. Item content must not be geometrically scaled; SVG icon box remains 24×24 ±1px during width reveal.
Item width expands from trailing edge; glyph clipping/fade during transition is permitted. Root movement
envelope: reserved wrapper fixed; toggle attached FM-02; visible popup viewport-contained FM-03. Spring
overshoot allowed within these spatial relationships; no arbitrary monotonicity requirement. Explicit docs
and AndroidX stagger purpose. Shared recorder + spatial utility, actual intermediate rects, native frame/video
view; both directions/schemes. Rows: motion/visual/layout. Insufficient sampling or endpoint-only => UNVERIFIED.

### FM-07 — motion/state: stagger, completion and interruption

For 2 and 6 items, opening reveal order bottom→top, closing top→bottom; DOM remains until last exit completes;
rapid open/close/reopen converges to requested state without ghost interactive rows or stranded focus.
Reduced motion need not stagger. Explicit public docs/AndroidX finite-item contract. Native sequence, visibility,
running animation counts, hit-testing/event/focus logs and recorder. Rows: behavioral/motion/functional.

### FM-08 — motion: reduced motion

Under prefers-reduced-motion: reduce, same selection/cancellation/close paths work and no finite positional
transition remains running after two native frames plus scheduling allowance (100ms); transient pointer ripple
is considered separately. Explicit repository/public reduced-motion guarantee, derived prompt usability.
Actual emulation, animation API plus paired bounds and images. Timing is a finite transition suppression
criterion, not exact normal duration. Rows: motion/a11y/behavior.

### FM-09 — visual: themes, state perception and focus

Light/dark × primary/secondary/tertiary display readable labels and distinct close/button/icon boundaries,
matching family color roles; keyboard focus is visible. Forced colors preserves boundaries and focus.
Disabled toggle looks unavailable; lowered does not remove target. Explicit docs/official color families,
derived perceivability. View screenshots for each relevant state, computed roles, axe contrast and focused
hit bounds. Pixel-perfect Figma is excluded. Rows: visual/theme/accessibility.

### FM-10 — state: uncontrolled and callbacks

Each real toggle/item/dismiss operation requests expected state once and reports one close reason; expanded
ARIA and visible/hidden popup agree after settling. Direct controlled prop changes synthesize no request.
Native event objects remain available to callbacks. Explicit Menu/FabMenu contract. Event log with boolean,
reason, event type/constructor/defaultPrevented; actual input and exposure. Rows: functional/behavior/a11y.

### FM-11 — state: cancellation and controlled ownership

Return false or newly preventDefault from onOpenChange/onClose cancels request; frozen controlled open prop
does not mutate visually/ARIA without consumer update. Held closed ignores click until prop update; held
open remains after canceled close. Native callback cancellation does not invoke item action twice. Explicit
public contract. Purposeful custom consumer return-false/preventDefault/frozen controls. Real input/logs.
Rows: functional/behavior/integration.

### FM-12 — state: disabled and child boundaries

Disabled root cannot open from pointer/keyboard/touch or dispatch action; closed retained rows are absent
from interaction/a11y tree. Valid fragment/conditional 2–6 children remain navigable without missing items.
Invalid child count or nested unsupported controls may be rejected; no promise for out-of-contract children.
Explicit public API. Real inputs, snapshot roles, hit testing and child toggling. Rows: functional/a11y.

### FM-13 — interaction: keyboard and focus

Enter/Space/Down opens with first item focus; Up may open last per Menu contract; arrows/Home/End/typeahead
navigate; disabled items may receive focus but never activate. Escape closes and restores toggle; Tab dismisses
and advances through consumer focus order without trap/hidden focus. Pointer may initially focus Menu container.
Explicit web adaptation/APG. Real key presses and focus log, Enter action. Rows: keyboard/behavior/a11y.

### FM-14 — interaction: pointer/touch and dismissal

One pointer/touch activation selects one command and closes unless canceled; close toggle is hit-testable in
short/scrolling scenes. Outside press dismisses subject to cancellation; modal=false lets outside action occur.
Emulation does not establish physical-device behavior. Explicit Menu contract + purpose. Actual mouse and
touchscreen tap/swipe-compatible scrolling; logs/hit tests. Rows: touch/functional/integration.

### FM-15 — interaction/accessibility: semantics/native button

Toggle role button has label when closed, closeLabel expanded, aria-haspopup=menu and accurate aria-expanded;
named popup role menu contains named menuitems. Toggle always type=button; opening/closing within form does not
submit. fabProps id/native title/ref preserved; wrapper native id/ref apply to wrapper; popup naming override
works. Decorative icon should not duplicate accessible names. Explicit types/docs/APG. DOM/role snapshots,
refs/events, actual form control. axe open/closed + manual focus. Rows: a11y/functional.

### FM-16 — integration: portals and containers

Default portalled popup inherits owning light/dark scope; overflow-hidden/transformed/scroll parent does not
clip popup or detach it after parent scroll. Custom container inherits target theme and keeps menu usable.
Consumer placing trigger fully offscreen is excluded. Explicit Menu portal contract + derived component purpose.
Purposeful constrained consumer, marker freshness, paired geometry and real activation. Rows: integration/theme.

### FM-17 — integration: nested overlay and focus return

Inside Dialog/Popover, Escape dismisses FabMenu before parent; action activation can open a consumer overlay
without lost focus or premature parent dismissal. Reopening works and backdrop order preserves close/action
hit targets. Explicit Menu tree contract; arbitrary consumer focus races excluded. Actual nested consumer,
focus/console logs/screenshots. Rows: integration/behavior/accessibility.

### FM-18 — integration: browsers and server delivery

Built public package renders/hydrates in production Next without console/hydration errors; server-importable
root keeps intended client FabMenu boundary. Chromium/Firefox/WebKit must preserve action/escape/usable layout;
unsupported intrinsic-width interpolation may be a documented browser limit but cannot be silently called
normal-motion PASS. Explicit architecture/public delivery; exact support scope is open where docs only claim
Chromium. Test actual engine versions, Next /fabs server HTML/browser and emitted directives. Broad package
validation/streaming beyond this component remains UNVERIFIED unless executed. Rows: SSR/RSC/browser.

## Planned finite scenario matrix and execution

1. Built Storybook FabMenu: inspect fresh index then normal/default and RTL/dark stories; actual pointer,
   keyboard, focus, console. No existing tests read until discovery saved.
2. Custom built-public-package harness v1 (immutable module): form, event logs, controlled/frozen/cancellation,
   sizes/colors/directions, 2/6 children and fragments, native refs. Data harness-version and actual props checked.
3. Boundary A: 320×256, 6 long labels incl. RTL and large text; scroll and close through keyboard/touch.
4. Boundary B: overflow-hidden/transformed/scroll parent and custom portal; resize while open.
5. Nested Dialog/Popover, rapid interrupted repeats, disabled root, canceled items (integration).
6. Chromium complete normal/reduced, light/dark, forced colors, emulated touch; Firefox/WebKit representative
   normal/reduced/RTL/short keyboard and mouse. Firefox isolated CFFIXED_USER_HOME per brief.
7. Motion: real clock only, record before input, actual paired rects, spatial envelopes above, screenshot/native
   video frame review. Preserve failed attempts and inadequate samples; rerun affected cases if fixture error.
8. Axe + manual semantics, Next SSR/hydration smoke, emitted client directive; inspect existing tests for gaps.

Status decision: confirmed invariant violation => FAIL; unresolved evidence/expectation => UNVERIFIED;
explicitly unsupported scenario => NOT APPLICABLE with rationale. No baseline updates/approvals. No source,
test or implementation-document edits. Findings delivered to parent; no issue creation here.
