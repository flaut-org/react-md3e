# Accordion UI invariant discovery

Initial inventory: 2026-12-08, implementation reviewer /root, worktree
`add-accordion-component-to-react-md3e`. Recorded before implementation/results or UI checks.
Scope: original request for Accordion beyond Collapsible, M3E reference and MUI-compatible API.
Independent QA must create its own inventory before seeing implementation results.

## Sources and anatomy

All six discovery bases are considered: official WAI-ARIA APG accordion pattern (accessed today),
MUI v9.6.0 declaration files and public guide (accessed today), purpose of independently revealing
long-form sections, planned public contract in ../components/accordion.md, spatial block-flow
relationships, pointer/keyboard/touch interaction, and readable/operable responsive UI.
M3E reference live styles accessed today provide web geometry, not Google certification.
Official MD3 standalone Accordion/Figma/AndroidX parity is unavailable and UNVERIFIED.

Anatomy: root -> heading -> Summary button (label + optional decorative icon); then measured
transition -> named region -> Details and optional Actions. Base UI owns state. Transitions:
closed/open, controlled accept/reject, unavailable, interrupted/repeated, kept/unmounted content.
Different panels are independent unless a consumer coordinates expanded values.

## Pre-test invariants

| ID      | Category    | Preconditions / falsifiable expectation                                                                                                                                 | Basis, exceptions and verification                                                                                                                                                                           |
| ------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ACC-001 | state       | defaultExpanded initializes only once; expanded controls current accepted state; each activation invokes onChange(event, next) once                                     | Explicit MUI contract; controlled rejection leaves state unchanged. Browser pointer/keyboard plus type checks.                                                                                               |
| ACC-002 | interaction | Enter/Space on a summary toggles; focus remains on it; disabled summary never toggles; prevented summary click cancels                                                  | APG/native button + derived event-composition expectation; no required arrow navigation. Real input, event logs, focus.                                                                                      |
| ACC-003 | state       | Closed kept content remains in DOM but is not tabbable/accessible; default keeps input state; unmountOnExit removes content after exit                                  | MUI performance contract and APG; transient exit visibility allowed, but settled closed content cannot be focused. Keyboard and DOM checks.                                                                  |
| ACC-004 | integration | Summary id/aria-controls agree with region id/aria-labelledby before and after hydration, including deferred RSC JSX                                                    | APG + explicit MUI IDs contract; generated IDs when absent. Server HTML/Next and browser checks.                                                                                                             |
| ACC-005 | geometry    | At default text scale, summary is at least 48px closed/64px open, 48px for disableGutters; wrapping can grow, never clip label/icon                                     | M3E reference web adaptation; custom tokens may change minima. Bounding rects within 0.5px numeric tolerance; narrow/large text/image inspection.                                                            |
| ACC-006 | layout      | Heading, panel and following siblings share inline boundaries; panel begins after heading and following panel never overlaps the preceding root                         | Derived normal-flow usability; intentional expanded 16px gutters permitted, zero when disabled. Paired rectangles and shared spatial utility during motion.                                                  |
| ACC-007 | motion      | Region height may overshoot positively with expressive spring, but cannot cover heading/following panel or move horizontally; icon remains inside summary               | Shared spring + normal flow rationale; do not prohibit positive overshoot. Both directions, interruption, real-clock paired rAF, native intermediate images; missing cadence/interpolation means UNVERIFIED. |
| ACC-008 | visual      | Label/body remain readable in light/dark, RTL and forced colors; keyboard focus is visibly distinguishable; optional icon has no separate accessible name               | APG + WCAG/general quality, no exact Figma parity claim. Computed styles, axe and actually viewed screenshots.                                                                                               |
| ACC-009 | layout      | Actions remain reachable and wrap at compact widths; RTL moves icon and action alignment logically; long text does not cause page horizontal overflow                   | Derived responsive operability; intentional text wrapping permitted. 320px/desktop + enlarged font and hit testing.                                                                                          |
| ACC-010 | integration | Summary/Details/Actions root native props and slots compose refs, classes, styles/events; external classes/tokens override without important/hash selectors             | Explicit compatibility/customization contract. Browser custom styles, type tests, SSR/native event checks.                                                                                                   |
| ACC-011 | motion      | Reduced motion removes finite header/panel/icon/gutter transitions; both open/close remain usable                                                                       | Repository motion + reduced-motion accessibility. Real input in reduced context, computed durations, endpoint geometry.                                                                                      |
| ACC-012 | integration | Root/subpath consumer auto-loads only needed compiled CSS; root barrel stays directive-free; passive Details/Actions import from RSC; streaming has no hydration errors | Repository architecture. Build/package/type checks and production Next streaming fixture.                                                                                                                    |

Counterexample challenge: wrapping and positive spring overshoot are legitimate, so minimum geometry
does not assert fixed heights or a globally monotonic trajectory. Independent sibling expansion is
MUI behavior, not the reference's single-open group default. No Arrow/Home/End behavior is required
by this standalone-panel contract. Programmatic controlled collapse while focus is inside must not
leave a usable-looking focus target in hidden content; investigate actual primitive behavior.

## Planned matrix and evidence adequacy

Desktop/320px, light/dark, LTR/RTL, normal/reduced, pointer/keyboard/emulated touch; independent and
consumer-controlled single-open siblings, custom IDs/heading, disabled, local input state, unmount,
rapid repeat/interruption, nested Dialog/Popover content, constrained/scrolling parent, browser
console, server markup/hydration and CSS customization. Spatial tolerances: 0.5 CSS px;
recording must be complete, paired, monotonic and <=100ms rAF gaps with actual intermediate
normal-motion poses. Capture/view native images; do not approve snapshots. Physical touch,
assistive technology, unexecuted engines and Figma parity stay UNVERIFIED.

Results and justified amendments are appended after this immutable initial inventory.

## First verification findings, 2026-12-08

The first production Chromium run passed seven of nine tests, including actual normal-motion
intermediate spatial relationships. Raw failures/images/traces were retained in
`test-results/ui-review/accordion-implementation/initial-browser/` before rerunning.

- ACC-003 test/locator artifact: getByRole excludes hidden content, so a negative focus assertion
  could not resolve its target after correct hiding. The original state/focus requirement is unchanged;
  use the native labeled input locator, additionally assert it remains attached, then check hidden,
  focus and retained value. This strengthens observation rather than relaxing a state requirement.
- ACC-008 confirmed fixture defect: the page went directly from h1 to the default h3 Accordion
  heading. Add a real h2 section heading to Next and Storybook examples. Default h3 remains MUI's
  documented default, with consumer-selectable heading level. Keep the complete axe assertion.

Independent QA will verify the corrected fixture; no baseline candidates were approved.

## Native image investigation amendment, 2026-12-08

Actually viewing initial compact-rtl.png revealed ACC-013: narrow action controls shrank below
their nowrap label widths, although document-overflow assertions passed because the measured
panel clipped the excess. This is a confirmed defect against ACC-009's readable/reachable actions.
The new regression asserts label bounds stay inside button bounds (0.5px tolerance). It failed
before the fix: label left 264.02px versus hitbox left 280px. Failure image/video/trace is retained in
`test-results/ui-review/accordion-implementation/action-before-fix/`.

The documented fallback keeps intrinsic control size, wraps between controls and locally scrolls
oversized controls with safe alignment. It permits intended scrolling, not labels outside controls.
Also correct fixture main-padding cascade and use concise visible overlay-trigger labels (unchanged
accessible names); retain a separate 160px action-row regression so fixture improvements cannot hide
the defect. Independent QA additionally reproduced horizontal fixture overflow at 320px/200% text;
allow the fixture's single-word h1 to wrap. Reverify images and keyboard/touch action access.

ACC-012 oracle correction: automatic CSS was present and real HTTP streaming passed, but the initial
CSS assertion required semantic root class strings inside CSS. The class contract requires them on
native DOM, not as selectors when a part has no structural selector. Extracted native-part rules
use private classes. Keep DOM/native computed-style checks and assert the three families' documented
consumed CSS tokens in fetched styles, plus exclusion of unrelated families. The original failing
run is retained in `test-results/ui-review/accordion-implementation/streaming-css-oracle/`.

## User-feedback discovery amendment — 2026-12-08, before new UI checks

Scope: the user's two supplied images and screen recording correct the earlier presentation oracle.
They show outer-only corner rounding on a contiguous run of closed panels, a fully rounded expanded
panel, no artificial grey separator/shadow band across closed joins, and no hover tint on an expanded
Summary. The supplied images were already visible in the user message; no new implementation UI
results have been examined for this amendment. The earlier broad visual PASS did not protect these
relationships and must not be reused as evidence for them.

Sources: user-provided Screenshot 2026-12-08 at 04.12.42.png, Screenshot 2026-12-08 at 04.11.38.png,
Screen Recording 2026-12-08 at 04.15.01.mov; original live M3E reference; APG semantics and existing
library motion/customization contracts. Original inventories/results remain above, not rewritten.

| ID      | Category           | Falsifiable expectation and exceptions                                                                                                                                                                                                                                                                | Verification                                                                                                                                                                                      |
| ------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ACC-014 | visual/layout      | Direct sibling panels have rounded run-start/run-end outside corners only; internal closed edges are square. Expanded panels are independently rounded. Collapsed outer-edge ownership does not change merely because a neighbor opens. Standalone panels stay fully rounded and square stays square. | Three-panel group in all closed/first/middle/last-open states; actual computed radii, viewed native images, RTL/custom shape.                                                                     |
| ACC-015 | visual/geometry    | Closed joins have no generated divider line and no adjacent elevation shadow painted across the other's surface. Matching outlined panels have one outside outline, not doubled shared edges. Normal stacking must not obscure labels or hit areas.                                                   | Native seam-pixel inspection versus adjacent surface, root pseudo-element styles, real hit testing and viewed images; preserve failing-before-fix evidence.                                       |
| ACC-016 | interaction/visual | Pointer hover on an expanded Summary never adds a tint; collapsed enabled summaries retain their normal hover feedback. Keyboard focus remains visible; actual pressed ripple is a distinct allowed state.                                                                                            | Real pointer enter/leave after ripple settles; state-layer computed opacity and native images in light/dark, normal/reduced.                                                                      |
| ACC-017 | motion/integration | Panel height, Summary minimum height, icon transform and gutters inherit the nearest theme's default spatial duration/easing; state-layer opacity inherits fast effects. Component transition-tail overrides take precedence and reduced motion still disables finite transitions.                    | Generated standard/expressive themes, nested scopes and explicit ancestor system/component overrides; native computed timing plus paired per-frame geometry/intermediate images and interruption. |

Motion envelope retained: positive size/gutter overshoot is allowed; no negative visible height,
heading/panel detachment, horizontal drift, following-root overlap or icon escape. 0.5 CSS px numeric
tolerance, complete paired recordings, <=100ms maximum rAF gap and actual intermediate poses. Corner
ownership is a state/adjacency rule, not a requirement to add a new corner animation. Clip only
shadow paint at closed shared edges, never an expanded body or a focus ring inside its hit area.
Verify both spring schemes, normal/reduced motion, RTL, outlined/square, keyboard and nested content.

Feedback follow-up investigation: all three visual regressions failed before the first correction.
After the first correction, native seam pixels still differed by 13 channels at a fractional y
boundary. Removing shadows or clipping only in diagnostic controls discriminated overlapping shadow
paint from root-mask antialiasing; a shadow-only transparent pseudo layer yielded exact flat colors
without masking the root background. Preserve the first after-run; do not loosen the 1-channel
seam threshold. The implementation now refines clipping to shadow paint only.

ACC-017's first run rejected an infinite upper bound before analyzing geometry. The shared utility
requires finite ordered bounds. Keep non-overlap minimum zero and derive the maximum from the
documented 16px gutter multiplied by the maximum displacement in the selected generated spring;
monotonic explicit easing overrides use 16px. Keep the original 0.5px tolerance and 100ms cadence.
This corrects recorder setup without changing the component's permitted trajectory or hiding a failure.

Independent QA observed an initial closing rAF before Base UI attaches ending-style markers while
the full panel body remains visible. No body clipping was observed, but root-marker timing is not
a sufficient oracle for settled shadow joins. Eligibility is refined to actual native panel
hidden/absent state before re-verification. Full shadow persists for any nonhidden panel, including
that initial frame; no JavaScript style state or observer is introduced.

ACC-018 discovery before press testing: the shared ripple contract in docs/motion.md requires a
native surface matching the host and no duplicate solid pressed layer while ink exists. CardActionArea
and MenuItemContent establish the shared surface's zero-outline geometry; Button suppresses duplicate
pressed feedback. Source review found these integration points missing in Summary. Add native
pointer-hold verification: nonzero full-header surface/ink, shared 450ms carrier, no stacked solid
pressed tint, and retained static feedback for disabled/reduced ripple. This is a library-inheritance
requirement, not a claim derived from an existing screenshot. Original scope results remain preserved.

Final-phase counterexample: independent QA moved true layout (not transform) to a half-pixel seam
and found one remaining shadow-ink row differing by 10 channels. Keep this FAIL/evidence and the
unchanged 1-channel bound. A one-CSS-pixel inward guard applies only to transparent shadow masks,
not background/layout/hitboxes; reverify integer, quarter and half-pixel true layout phases.
The hidden-lifecycle refinement also exposed a CSS constraint: nesting the peer's `:has()` inside
another `:has()` invalidates a selector. Express peer identity/visibility with separate predicates,
retaining the same lifecycle eligibility and all seam/outline assertions.

Independent outside-contour inspection at DPR 1/3 found that an across-the-width raster guard cut
the side elevation into tiny notches. Preserve this visual FAIL even though interior pixels passed.
Refine the shadow-only mask to guard the interior seam while retaining full outside-left/right
strips; the root surface and hitboxes still remain unmasked. Verify both flat interior pixels and
continuous outside elevation, rather than accepting either alone.

## Related verification records

The [initial verification](accordion-verification.md) and
[presentation review](accordion-feedback-verification.md) cover the inventory above.
The [controlled switch inventory](accordion-switch-invariants.md) supersedes the requirement to
retain full shadow until the closing panel hides. See the
[shared-edge transition results](accordion-switch-verification.md) for the timing checks.
