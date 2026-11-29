# ToolbarOverflow — initial UI Invariant Discovery v1

Audit date: 2026-11-29 (directory follows the parent audit's 2026-11-28 identity).
Task: independent audit/backlog only of the public ToolbarOverflow composition part; no product,
test, baseline, threshold or shared infrastructure changes. Reviewer: /root/qa_toolbar_overflow.
Worktree: /Users/abriginets/react-md3e; HEAD 7d51532e4ab8785c9ccca063079a47de7272f435.
Other untracked orchestration/issue-template files are present and outside this reviewer’s ownership.
Saved-at timestamp: see mechanically generated discovery-time.json (written after this inventory).
First library UI observation: not yet performed. Official-source browser consultation is distinct.

Independence limitation: reading the required toolbar design document exposed its prior owner-test
coverage/2026-11-26 validation claims and descriptions of internals. No previous rendered library UI,
snapshots, traces or actual test outcomes have been opened. Those claims do not establish correctness.

## Six discovery bases

| Basis | Consulted source / expectation / gap |
| --- | --- |
| Official specification | Exact live official MD3 toolbar guidelines/specs/accessibility URLs rendered in Chromium, HTTPS 200, 2026-11-29T21:50:06–18Z; no published revision. Guidelines say trailing actions can enter an overflow menu when space is limited, then return at larger breakpoints; accessible actions must remain available. Specs contain diagrams, so not all numerical details are available from text. W3C APG toolbar/menu-button pages loaded HTTPS 200 at 21:50:19–20Z; keyboard grouping, named menu button and menu semantics apply. Full Figma subtree not accessed; no parity claim. |
| Component purpose | A finite action collection remains usable as its allocated main-axis space changes, prioritizing frequent actions without duplicate accessible commands or losing their state. |
| Public contract | docs/components/toolbar.md “Overflow”; src/components/toolbar/toolbar.types.ts and index.ts at original HEAD. Explicit unique ids, auto/always/never, priority, stable declaration order, exactly one accessible representation, caller-shared state, measurement retention, local scrolling for never actions, native div props/ref, and existing Menu semantics. No controlled overflow/open prop, no independent form ownership, no polymorphic render API. |
| Spatial relationships | ToolbarOverflow’s available parent axis versus intrinsic control sizes; reserved 48px overflow trigger; hidden measurement nodes versus exposed controls; portal menu versus viewport/trigger/theme/dialog; local scroll versus page ancestors. Finite parent collapse/menu unfolding may move/clip intentionally. |
| Expected interactions | Pointer-first and keyboard-first fresh entry; Toolbar arrow navigation to trigger; Enter/Space open, menu arrows/Enter activate, Escape return, Tab/Shift+Tab exit; resize while closed/open/focused; repeated open/dismiss; disabled action; shared toggle state; remove action; emulated touch; logical RTL/vertical integration. |
| General UI quality | W3C WCAG 2.2 Understanding Reflow exact page loaded HTTPS 200 at 21:50:21Z; preserve available functions at 320 CSS px/large text while permitting deliberately local scrolling. Names, visible focus, nonduplicated commands, readable/nonoccluded content, hit testing, no console/hydration error and theme inheritance are derived user protections. Physical AT/touch and full conformance remain outside executed evidence. |

Sources: https://m3.material.io/components/toolbars/guidelines,
https://m3.material.io/components/toolbars/specs,
https://m3.material.io/components/toolbars/accessibility,
https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/,
https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/,
https://www.w3.org/WAI/WCAG22/Understanding/reflow.html.
Local contracts: AGENTS.md; README.md; docs/architecture.md; docs/motion.md;
docs/testing/ui-quality.md and report template; .codex/agents/ui-qa.toml.
Source-access-control.json stores sanitized reference metadata; source-local raw text is local-only.

## Anatomy, ownership and journey map

Parent Toolbar owns named keyboard group, orientation, collapse and optional local scrolling.
ToolbarOverflow owns an outer div, visible action controls, retained hidden measurement controls,
and an overflow trigger. Menu owns the portal surface/items, open state, navigation and dismissal.
Caller owns action ids, both action representations and their shared domain state/handlers.
Resize/action-size changes redistribute auto actions; always actions stay in menu; never actions
stay in local toolbar. User enters toolbar → reaches control or trigger → opens menu → activates or
cancels → returns/continues; shrinking and growing must preserve task access. Dynamic removal must
remove the action from both representations. Independent uncontrolled children need not share state.

Counterexamples admitted: always actions may be hidden with ample space; never actions may require
local scroll and exceed the visible viewport; caller-authored labels/disabled state may intentionally
differ; hidden controls may remain in DOM for measurement; action distribution need not animate;
expressive menu unfolding may overshoot up to the documented 1.05 progress; unrevealed rows can be
masked during entry. Browser platform keyboard preference can affect Tab and must be native-controlled.
Duplicate action ids violate caller preconditions and are not an obligatory recovery scenario.

## Invariant inventory

Numeric geometry tolerance is 0.5 CSS px for measured edges, accounting for fractional CSS layout;
no extra tolerance for discrete accessibility/events. Static screenshot visual review is qualitative,
not a new pixel baseline. Motion spatial runs use 0.5px, >=3 actual paired samples per rule, max rAF
gap 50ms, nontruncation, monotonic time. Normal entry additionally needs >=2 distinct intermediate
poses between resting endpoints and viewed native frames; cadence alone is insufficient.

| ID / category | Scenario and expected result | Exception / source kind | Verification and decision criteria |
| --- | --- | --- | --- |
| TO-01 state/layout | Wide/narrow/growing horizontal and vertical available parent axes: auto actions leave in ascending priority; equal-priority ties keep earlier declaration visible longer; visible controls retain declaration order; always only menu; never only toolbar. After settling every action is reachable in one exposed representation. | Retained inert/aria-hidden DOM is allowed; never controls may scroll. Explicit public docs/types; MD3 trailing overflow rationale. | Measure actual parent/control bounds; enumerate exposed controls and open-menu names at 520/300/180px and vertical 180px, compare authored action metadata. Any missing/duplicated/wrong-priority exposed action fails. |
| TO-02 geometry/layout | Overflow trigger reserves its documented 48px target; fitting visible controls and trigger do not intersect or escape the allocated region. Neighbor geometry remains stable when items cross overflow threshold. | Never-only subset can overflow into its own local scroll; parents smaller than one 48px control+padding are outside supported fit. Public docs explicit reserved slot; nonoverlap derived. | Actual rectangles/hit centers before/after threshold resize, fractional widths, screenshots. 0.5px edge tolerance; page ancestor scroll must not be needed for ordinary auto controls. |
| TO-03 state/interaction | Resize while a control/trigger/menu item is focused, dynamic remove/re-add, and repeated open/close leave focus on a connected usable control; removed actions vanish from menu; no focus remains in inert content. State and action callbacks fire once per actual activation. | Caller may move focus explicitly; no claim that hidden uncontrolled child state copies into menu. Public single representation/removal contract plus derived continuity rationale. | Focus/event log with real input, shrink/grow open-menu and removal controls, inspect accessibility snapshot/DOM inert ancestry; discrete outcome. |
| TO-04 interaction | Pointer-first and keyboard-first toolbar entry reaches overflow; Enter/Space opens a menu, arrows navigate and Enter activates; Escape restores trigger; Tab/Shift+Tab leave composite without entering hidden measurement controls. Disabled action cannot activate. | Optional Up/Down menu-button opening; platform native Tab preference handled with bare controls/Option+Tab. APG explicit, parent toolbar public adaptation. | Fresh pages and actual mouse/keyboard, activeElement/event counts, enabled/disabled semantic evidence. Menu full audit remains another owner. |
| TO-05 visual/accessibility | Named trigger exposes button/haspopup/expanded and open menu exposes menu/item names; each action is represented once to accessibility; focus is discernible, text and controls readable/unoccluded in light/dark, 200% text, RTL and emulated forced colors. | Consumer-provided malformed menuItem is outside normal valid fixture; actual UA forced-color substitution requires capability/native control. Derived readability + APG explicit. | axe plus manual semantics, native hidden div control, viewed screenshots and hit tests. No Figma/pixel parity or physical screen-reader claim. |
| TO-06 integration/layout | Portaled menu escapes a clipped/transformed constrained ancestor and works inside Dialog; resizing while open preserves visible, hit-testable enabled item and inherited theme/direction. Never controls reveal through local scroll without moving page ancestors. | Extremely small viewports may scroll menu locally; app owns multiple unrelated overlay z-index. Public portal/Menu composition and local-scroll docs; derived usable task rationale. | Bounded hidden parent/nested Dialog, real item activation, page/local scroll and hit test; narrow 320x568 and short viewport. |
| TO-07 motion/geometry | Overflow menu entry/exit normal/reduced: trigger remains stationary within 0.5px; actual visible popup remains in viewport; inner unfolding can scale within documented 0.001–1.05 eventual extent while anchored to its positioned surface; meaningful labels/icons stay readable, no stranded portal on interruption. | Entry mask may hide unrevealed rows; expressive overshoot up to 5% allowed if viewport usable; no own distribution animation required. docs/motion.md explicit mapping + derived anchor/viewport invariant. | recordMotion armed before real input, paired viewport/trigger/popup/item rectangles; shared analyzeSpatialConstraints, real-clock native video frames viewed. Bounds formula from settled W/H plus 5% published scale; do not infer allowable limits from observed peak. >=2 intermediate poses normal; reduced no interpolation requirement. |
| TO-08 integration/state | Shared selection handlers/controlled state remain consistent when action changes representation; native outer id/data/dir/ref/events/hidden semantics work like equivalent div. | Not a native input/form control; no reset/fieldset contract. No render prop or polymorphic function accepted. Explicit div attrs/ref/types and caller-owned state. | Consumer shared checkbox action, real toggling wide/narrow; hidden/reference div side-by-side and ref node verification. |
| TO-09 integration | Built package renders in production Next consumer, hydrates without mismatch/error; emitted ToolbarOverflow remains an intentional client boundary while server-authored parent accepts it. | ToolbarOverflow is interactive and not promised pure server-only. Native react-server Node import is not an RSC oracle. Public architecture explicit. | Actual production /toolbars server HTML + hydration console/browser interaction and Flight/module boundary inspection where accessible. Otherwise narrower results UNVERIFIED. |
| TO-10 integration | Core distribution/open/activate/dismiss and actual geometry agree across installed Chromium/Firefox/WebKit under normal and reduced representative contexts; runtime console has no component-attributable errors. | Engine unsupported intrinsic interpolation recorded honestly; physical Safari/iOS not claimed. General public modern-browser expectation, derived. | Same finite engine smoke cases/version capture, screenshots, console; browser-specific failure gets isolated native control where relevant. |

Seven-category coverage: geometry TO-02/07; layout TO-01/02/06; motion TO-07; visual TO-05;
state TO-01/03/08; interaction TO-03/04; integration TO-06/08/09/10. All seven apply.
Registry: no ToolbarOverflow requirement IDs found; use local TO IDs, recommend registry additions.

## Finite planned matrix

1. Built Storybook overflow story as published, normal motion, keyboard/mouse.
2. Fresh built-package harness horizontal at 520/300/180px, priority ties/always/never/disabled;
   boundary fractional width; grow and shrink while trigger/control/menu focused.
3. Boundary 90px never-only local scrolling, long translated action with 200% text at 320px viewport.
4. Dynamic action removal and controlled shared checkbox state across representations; native outer props/ref/hidden control.
5. Nested Dialog and transformed overflow-hidden container; resize open menu and hit test.
6. Vertical 180px allocation, RTL, light/dark/custom source theme, forced-colors native control.
7. Normal/reduced Menu parent integration, rapid open/close/reopen, paired motion rectangles/native frames.
8. Chromium/Firefox/WebKit representative harness; Chromium emulated mobile touch at actual 390px CSS viewport.
9. Production Next /toolbars SSR/hydration/RSC inspection; source/test audit after independent execution.

Predeclared motion envelope: menu is a small anchored popup, not a sheet; no required screen-edge
attachment. It may unfold/bounce relative to its positioning box up to 5% of eventual dimensions,
with viewport containment and fixed trigger/parent edges protected. No required monotonicity of
size/scale. Popup and item rectangles must be sampled in the same rAF. Resizing distribution may
change action visibility instantaneously; only completed reachable state is asserted there.

Open criteria: official Figma values unavailable; no universal arbitrary gap imposed between menu
and trigger; exact menu presentation belongs to Menu owner. Font zoom is modeled with authored
200% token values, distinct from device scale. Native video gaps remain a motion verification limit.
No amendments yet. Observations and amendments belong in report.md; preserve this initial file.
