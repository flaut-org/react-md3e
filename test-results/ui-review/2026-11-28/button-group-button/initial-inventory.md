# ButtonGroupButton — initial independent UI Invariant Discovery

Saved mechanically: 2026-11-29T18:29:02Z (write completed before any library-component UI observation).
Reviewer: `/root/qa_button_group_button`; worktree `/Users/abriginets/react-md3e`, HEAD
`7d51532e4ab8785c9ccca063079a47de7272f435`. Scope: public ButtonGroupButton; audit/backlog only.
Original task and orchestration brief read; no component code, tests, results, screenshots or traces
examined. Design docs include implementation/verification claims (Button/architecture), which were
read for public promises but are not an oracle. No Figma access or parity claim.

## Six independent bases

| Basis | Consulted source, access and expectation |
|---|---|
| Official specification | Exact MD3 `/components/button-groups/specs`, `/guidelines`, `/overview` loaded in real Chromium over HTTPS200 at 18:28:34–48Z; live unversioned pages. Standard press/selection couples adjacent width, connected changes only own shape; group must not disrupt surroundings; labels and icons live inside visible button containers. AndroidX `ButtonGroup.kt` fetched HTTPS200 at revision `160825094a81825468a95b115bfb1b541e549856`; width growth/compression is bounded by neighboring padding and width. Web adapts dp to CSS px and explicit child composition. Full bodies local-only in `source-local/`. |
| Component purpose | A named action/choice within a related group must be understandable, actionable once, and unavailable when disabled/loading. Group owns selection. Standalone operation is **not documented**; isolated standalone is an exploratory hypothesis, not an assumed promise. |
| Public contract | `docs/components/button-group.md`, `button-group.types.ts`, `button.types.ts`, exports at this HEAD, plus Button doc API/loading sections. Required unique string value, Button props except component/href/variant/size/selected; native props/ref/events, icon adornments, loading/indicator, disableRipple, shape/fullWidth accepted. Native type defaults button; root's selection/cancellation and roving focus matter only for bounded integration. No hidden selection form input. Polymorphic/non-native render is explicitly omitted, hence N/A. |
| Spatial relationships | Label/icons/indicator inside button; hit area follows surface; focus visible outside rounded container without clipping; hidden has no hit area. Standard button expansion may move/shrink adjacent buttons but must conserve the bounded group footprint, leave gaps and labels usable, and not move outside neighbors. Connected shape change may not translate/resize adjacent buttons. |
| Expected interactions | Fresh pointer and keyboard entry, mouse click, Enter/Space, Tab/Shift+Tab exit; one callback per activation, onClick preventDefault, disabled/fieldset/first-legend exceptions, rapid/interrupted press, touch tap. Native form submit/reset types preserve ordinary outcome; reset does not invent group-selection form participation. |
| General UI quality | WHATWG HTML button and hidden sections (Living Standard updated 2026-11-27, web-accessible 2026-11-29); W3C WCAG22 Understanding Keyboard/Focus Visible accessed via web. Hidden accepted global attribute should be hidden absent consumer CSS override; names remain readable, focus visible, no trapped keyboard, accessible semantics and dark/light/RTL consistency. Automated axe is supplementary. |

## Anatomy, state, journeys and counterexamples

Anatomy: native button root/ref, visual label, optional decorative start/end icons, optional loading
indicator, state/ripple/focus layers; group context and adjacent sibling are the bounded integration.
State owner: consumer owns disabled/loading/native props; group owns selection; primitive owns press,
hover/focus. Inputs: pointer/touch, Enter/Space, Tab/arrows in group, native form action and interruption.
Successful journey: focus/press → one action → stable readable button; selection observed through group.
Unavailable journey: disabled/loading/disabled fieldset → no action or selection; first legend stays usable.
Boundary journeys: long/localized/enlarged content in constrained parent; hidden native prop; form submit
and reset with native control; pointer interruption/rapid repeat without stale press.

Legitimate counterexamples: intentional group single-line overflow can require consumer scrolling rather
than wrapping; consumer inline styles can override defaults; selected round/square toggling and spatial
spring overshoot are permitted if relationships remain usable; icons are decorative and need no name;
macOS WebKit Tab policy must be compared with bare native controls/Option+Tab; no automatic reset of
group selection is promised because no hidden field exists. Loading is app-controlled, not a toggle.

## Falsifiable invariants and predeclared criteria

All geometric comparisons use CSS viewport coordinates; numeric tolerance **0.5 CSS px** for subpixel
layout/rounding. It does not forgive clipping, unreadable content or a wrong hit target. Normal-motion
rAF max gap **50ms**, at least **6 paired samples** per spatial rule, no truncation, monotonic timestamps;
native frames and real intermediate poses also required. Missing evidence leaves claims UNVERIFIED.
No source prescribes a universal press duration or forbids expressive overshoot; neither is invented.

| ID/category | Scenario and expected result | Exceptions/source/type | Verification and decision |
|---|---|---|---|
| BGB-01 state | Named action with default/type button: each enabled real mouse/Enter/Space/touch activation yields one onClick; disabled/loading yields none, no selection. Loading exposes busy and preserves accessible label. | Explicit inherited Button public API; none identified. Group selection is owned separately. | Event log, role/name, native disabled/busy, real inputs and before/after pressed state; exact event count/outcome. |
| BGB-02 interaction | Accepted native props/ref/type/fieldset behave like equivalent bare button. Default type never submits; explicit submit/reset does; disabled fieldset blocks action except native first-legend descendant. onClick preventDefault suppresses native default and group update when applicable. | Explicit native API + WHATWG. No hidden form input/automatic selection reset promised. Required value is group identity; submitter name/value investigation compares ordinary explicit native semantics. | FormData(submitter), native form events/defaultPrevented/order, direct DOM ref, real click and native controls. Attribute presence alone insufficient. |
| BGB-03 layout | `hidden` button has no rendered/hit rectangle or sequential focus, matching native hidden control. Long localized/enlarged labels and icons remain intelligible without overlapping each other; constrained parent has an accessible scrolling alternative if single-line width exceeds it. | Explicit accepted native hidden; derived purpose/readability. Consumer deliberate display override excluded. Group wrapping not required by MD3. | Rectangles/text ranges/hit tests + viewed images at 320px, 200% font, resize. Falsified by default visible hidden button or clipped label with no reveal path. |
| BGB-04 visual | Enabled/disabled/loading/selected/focus states remain distinguishable and label remains readable in light/dark, RTL, forced-colors where UA supports. Keyboard focus remains visibly indicated. | Explicit docs and WCAG focus; platform forced-color substitution needs native control. | Actually viewed state/contact images; style and axe/manual name/contrast evidence. No pixel/Figma parity. |
| BGB-05 geometry | Label/icons/indicator remain inside own button bounds, share logical order, and button center hit-tests to self/descendant. Loading on/off preserves own width and adjacent positions within 0.5px. | Explicit inherited loading contract + derived containment. Intentional outer focus ring/hit target may extend. | Paired rect/text geometry, center/edge hit tests, viewed loading/localized state. |
| BGB-06 motion | Own press/release/selected corner/state motion stays on own surface; no translate/size drift in isolated connected item. Normal mode shows actual intermediate corner/pose; reduced motion has same endpoint/input outcome without persistent motion. Rapid retarget/release settles with no stuck pressed ink or callback duplication. | Explicit CSS spring/reduced docs; expressive corner overshoot allowed within valid rounded surface; no velocity preservation promised. | Shared recordMotion + spatial actual rect analysis, native video frames, sampled radius/state/animation data; 50ms/6-pair/no-truncation adequacy. |
| BGB-07 motion (layout/integration) | One standard three-button action group: middle press may expand with adjacent compression; group's exterior, sibling-after marker and button y/height stay fixed; order and positive gap remain. Active and adjacent labels never overlap/clamp. Connected selection may change own shape only. | MD3 live specs/guidelines + pinned AndroidX; web-derived protected footprint and content. Padding may change and overshoot is allowed within available neighbor padding/content bounds. | Actual paired rect recording of group/buttons/sibling + gap/attachment/containment rules. No global zero-overshoot; bounds derive from baseline footprint and content, not spring endpoints. Native frames required. |
| BGB-08 interaction | Fresh keyboard-first and pointer-first group entry exposes usable named button; Tab/Shift+Tab can exit, arrows follow group orientation/RTL, Enter/Space action once; disabled skipped where primitive contract requires. | Group public Base UI contract, WCAG keyboard. WebKit ordinary Tab/native policy control is allowed. | Fresh pages, real inputs, focus/event log and keyboard screenshot. One bounded group scenario; root owner covers full navigation matrix. |
| BGB-09 integration | Button remains usable in nested Dialog/Popover, constrained/scrolling parent and live resize; theme/RTL inherited, no pointer leak to underlying page. | Derived nested user journey + public package integration. Ancestor intentional clipping can require scrolling. | One overlay nested action, hit/focus/console, real interaction, close/reopen/resize. Parent overlay mechanics not exhaustively re-audited. |
| BGB-10 integration | Built public package CSS loads and Next server-authored composition/streamed button hydrates with no component console/hydration error; client module boundary preserved. | AGENTS/architecture/Button client contract. Interactive ButtonGroupButton is not RSC-pure; bare `--conditions=react-server` is not Next transform. | Production Next `/essentials` and `/streaming`, server HTML/text-x-component, emitted boundary inspection, real action; no dev tree-shaking claim. |

All seven categories apply: geometry BGB-05/07; layout03/05/07; motion06/07; visual04;
state01; interaction02/08; integration09/10. None is dropped on static-part grounds.

## Finite scenario/environment matrix

1. Built Storybook smoke and one representative group/child action; Chromium/Firefox/WebKit.
2. Unique built-package diagnostic: action/default/type, disabled, loading, ref/events; native form,
   fieldset/legend and hidden controls; mouse and keyboard fresh entry in three engines.
3. Boundary A: 320px viewport + constrained scroll parent, long Cyrillic/Latin labels, 200% text,
   RTL icons, light/dark, resize. One emulated-touch context with viewport-meta/innerWidth checked.
4. Boundary B: native hidden and explicit submit/reset/cancelled reset semantics against bare controls.
   Selection-default native reset is N/A absent selection form participation/uncontrolled input API.
5. Real-clock normal/reduced own and one standard coupled middle-press/release/rapid interruption;
   shared actual paired rectangles, cadence, native video/frames; representative connected selection.
6. Axe + manual semantics/focus/target/contrast; forced-colors native-adjustment control.
7. One nested overlay action/resize; production SSR/hydration/true Next RSC streaming evidence.

## Pre-test spatial envelope

Own surface is anchored to its containing connected item: x/y/width/height baseline ±0.5px throughout
press/release; no requirement that corners interpolate monotonically. Ripple stays visually clipped to
the rounded button. Normal corner animation must contain a radius strictly between resting and pressed
values; reduced requires no such pose. Loading width/adjacent anchor unchanged.

Coupled standard press: use pre-action group rectangle as envelope, fixed top/height/outer edges and
marker y; group buttons remain inside it and ordered with signed gaps ≥0. Active width can grow and
overshoot; maximum total neighbor compression is their pre-action available inline padding while each
text/icon content box remains contained. Adjacent widths cannot become smaller than their content.
Gap may vary from resting MD3 spacing as part of web choreography; no negative gap/overlap permitted.
Connected selection keeps neighboring x/y/width/height baseline ±0.5px. In every path hit testing and
readability protect the action even where a spring permits overshoot. No numeric growth ratio is inferred.

Open hypotheses: standalone supported use is undocumented; exact Figma pixel parity unavailable;
Android density/minimum touch-target adaptation beyond this bounded child's inherited contract is
left to parent group inventory. Full parent variants/spacing matrix intentionally belongs to root owner.
