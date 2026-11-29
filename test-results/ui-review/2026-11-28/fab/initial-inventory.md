# Fab independent UI QA — initial inventory v1

Task: comprehensive independent catalog audit, audit/backlog only. Fab alone is owned by this reviewer; ExtendedFab and FabMenu are separate audits. Original request: `../orchestration/original-user-request.md`; execution contract: `../orchestration/agent-brief.md`.

Component purpose/public contract: one high-emphasis, icon-only primary action; passive Fab wrapper with native button or href link, named via aria-label/aria-labelledby, four sizes, seven color roles, lowered elevation, disabled and optional ripple. Consumer owns position and business state.

Worktree: `/Users/abriginets/react-md3e`; HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`; observed unrelated `.github/ISSUE_TEMPLATE/` untracked. Reviewer: independent `qa_fab` subagent. No component/test/baseline edits authorized.

## UI Invariant Discovery — completed before testing

Initial inventory saved: **2026-11-28 19:37 UTC**, version v1, this immutable file. First UI check: pending (record in report). No component UI, screenshots, traces or existing test outcomes have been examined. Required `docs/components/fab.md` includes implementation/verification claims in its provenance and final paragraphs; those claims were inadvertently exposed during full document reading. This is therefore an independently derived inventory with that exposure disclosed, not a fully blind source review. No assertion or claimed outcome is accepted as an oracle.

Sources read: repository AGENTS.md; README Component Support; docs/architecture.md; docs/testing/ui-quality.md; report template; .codex/agents/ui-qa.toml; docs/components/fab.md; docs/components/button.md; Fab public types/index and Button public types. Shared motion.ts/spatial.ts tooling inspected, not run. Sources accessed 2026-11-28 at current HEAD unless otherwise stated.

| Discovery basis | Accessible sources, derivation, gaps |
| --- | --- |
| Official specification | Android Developers FAB guide, https://developer.android.com/develop/ui/compose/components/fab (updated 2026-11-18, web read successful): high-emphasis single action, icon-only FAB, Expressive additional sizes/color choices and medium recommendation. Official MD3 overview/specs/accessibility URLs https://m3.material.io/components/floating-action-button/{overview,specs,accessibility} returned JavaScript-required shells through web access; no rendered MD3 measurement access yet. AndroidX revision 33b3d2d28722bf91670634ab0e707192330de497 source and token fetch attempts failed cache miss. No Figma node accessed; no Figma parity claimed. Numeric geometry comes from explicit package web contract, not inaccessible official details. |
| Component purpose | Android guide and package FAB contract: quickly identify/activate one primary command, recognizable unclipped icon, obvious focus/press/disabled state; position is consumer-owned. |
| Public contract | Fab types: size small/regular/medium/large; primaryContainer/secondaryContainer/tertiaryContainer/primary/secondary/tertiary/surface; required naming union; native button and href overloads with refs/events; disabled/lowered/disableRipple. docs/components/fab.md Buttons + Motion and boundaries; Button docs for inherited form/link/ripple semantics. |
| Spatial relationships | Fixed square control; centered size-specific icon must remain inside body; shape does not morph on press. In padded constrained layout, target must fit and remain hittable. Shadows/focus outlines may extend outside body; consumer positioning/intentional scrolling are valid. Dynamic size may move surrounding flow and overshoot within its generously padded dedicated frame; no invented no-overshoot rule. |
| Expected user interactions | WAI APG Button https://www.w3.org/WAI/ARIA/apg/patterns/button/ accessed: named button, Space/Enter activate; focus stays for in-context action; dialog trigger hands focus to dialog. Pointer/touch click once, cancel/drag off no command; disabled no activation. Href remains native link; form submit only when explicit. |
| General UI quality | WCAG 2.2 Understanding SC2.5.8 https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html and SC1.4.11 https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html accessed: >=24px target minimum subject to stated exceptions; meaningful enabled icon and focus indicator >=3:1 against adjacent background, inactive controls excepted. QA workflow requires real input, viewed visuals, motion, axe, browser matrix and honest limits. |

Anatomy/state/input map: root native button or anchor; decorative icon wrapper/content; bounded decorative ripple/state layer; visible focus indicator. Consumer owns action handlers, size/color/disabled props, navigation, dialog/popover state and position. Interactions: resting -> hover/focus -> pointer/key press -> release/cancel; disabled cancels/unavailable; explicit size/color/lowered updates; enable/disable during hold; unmount/re-mount; integration overlays. No selection/value state, roving arrows, menu, listbox, validation, loading API or automatic hide-on-scroll behavior belongs to Fab.

User journeys/boundaries: create command by mouse/Space/Enter/touch; unavailable command; named navigation action; native forms; repeated/rapid press/cancel; SVG and text/font icon content; all size/color roles and lowered; 320px compact/568px short and 1440px large; RTL; root 200% font; constrained/scroll/hidden/transformed parents; Tooltip/Popover/Dialog compositions; production Next SSR/hydration.

Legitimate counterexamples: legacy small is 40px, not a 48px visual-body requirement; body color need not itself be >=3:1 when the icon identifies the control; disabled contrast is exempt; decorative oversize arbitrary consumer children cannot establish intended icon geometry; wrapper shadows/outlines may escape bounds; parent smaller than minimum control can scroll/overflow intentionally; dynamic size updates legitimately change occupied space; Expressive spring overshoot is permitted inside usable spatial envelope; pointer activation need not show keyboard focus ring; logical placement is application-owned.

| Category | IDs / applicability |
| --- | --- |
| geometry | FAB-G01, FAB-G02 |
| layout | FAB-L01 |
| motion | FAB-M01, FAB-M02 |
| visual | FAB-V01, FAB-V02 |
| state | FAB-S01 |
| interaction | FAB-I01, FAB-I02 |
| integration | FAB-N01, FAB-N02, FAB-N03 |

All numeric geometry tolerances below are **0.5 CSS px** for DOM fractional rounding, established before observation. WCAG contrast uses exact unrounded >=3 ratio, no tolerance. Event counts exact integers. Static endpoints measured after native finite animations finish; motion separately sampled without disabling animations. Spatial recorder cadence <=50ms with >=5 paired samples per rule, no truncation; larger gaps require native-video investigation and affected temporal claims stay UNVERIFIED. Real time only; no clock fixture. Normal size motion requires actual intermediate root/icon geometry; press effect requires viewed intermediate native frames, not merely running animation counts. No exact duration/velocity parity claim.

### FAB-G01 — geometry (visual/layout)
- Scenario: enabled SVG-icon FAB all sizes, no consumer size overrides, light/dark, LTR/RTL, static settled endpoints.
- Expected: square root small40/regular56/medium80/large96 px; icon24/24/28/36px, centered on both axes; corner radius12/16/20/28px; default regular. Tolerance0.5px for dimensions/centers/radii.
- Exceptions: text/font icons have glyph ink narrower than their font em; verify their wrapper/font size and visual centering instead of ink size. Consumer style overrides excluded. None otherwise.
- Source: explicit docs/components/fab.md Buttons table and Fab public type values, revision HEAD. Android general size families corroborate, exact official token parity UNVERIFIED.
- Method: real built Storybook and public-package harness DOM rects/computed radii plus actually viewed endpoint images. Failure if any listed measurement differs or content not centered; browser measurement inability remains UNVERIFIED.
- Rows: Visual correctness, Layout stability, Browser compatibility.

### FAB-G02 — geometry (interaction/accessibility)
- Scenario: each enabled size in padded parent and touch page.
- Expected: center and interior edge sample points hit owning Fab; root body >=24x24px; icon contained within root. Minimum target criterion is WCAG24px, not Android48px body mandate.
- Exceptions: rounded extreme corners outside painted body; neighboring control not expected to be activated. Shadows and focus ring excluded from body containment.
- Source: explicit WCAG SC2.5.8, derived icon containment/hit semantics from primary action purpose.
- Method: actual bounding rectangles + elementFromPoint at center and 25% insets, actual click/tap with event log; viewed images. Exact event targeting; 0.5px containment.
- Rows: Accessibility, Touch interaction, Functional correctness.

### FAB-L01 — layout (geometry/integration)
- Scenario: constrained96px padded area containing regular Fab; scroll/hidden/transformed ancestor, 320x568 and 568x320 viewports, resize, root200% text, RTL.
- Expected: fixed body dimensions from G01 remain; supplied standard SVG/text icons stay visible/centered; target hittable in adequately sized parent; no component-created horizontal page overflow with a fitting parent. Parent intentionally scrolling is allowed; no automatic portal/positioning promise.
- Exceptions: parent deliberately smaller than body or ancestor clipping a focus outline is consumer layout; report evidence without attributing defect automatically. Arbitrary long text is misuse of icon-only API.
- Source: derived UI relationship and explicit consumer-owned placement in Fab docs.
- Method: widths, scrollWidth/clientWidth, hit test, real activation, screenshots, resize/scroll;0.5px geometric tolerance.
- Rows: Responsive behavior, Layout stability, Integration, RTL.

### FAB-M01 — motion (geometry/visual/state)
- Scenario: pointer/Space press-hold-release/cancel and repeated rapid press; normal, reduced and disableRipple; size/color stable.
- Expected: root x/y/w/h, radius and icon rect remain at resting geometry through press/release; no press shape morph. Ripple/feedback remains visually bounded by rounded body; cleanup completes, disabled/disableRipple/reduced have no expanding ripple. Focus ring remains possible with no ripple.
- Exceptions: hover elevation/shadow may extend; root moves only if ancestor/application moves. Ripple content may mathematically exceed clip but painted pixels cannot. Reduced static feedback need not interpolate.
- Source: explicit Fab no press morph + inherited bounded ripple/reduced-motion contract; derived no movement protects press target.
- Method: recordMotion before input, shared spatial containment/range/relative rules using same-frame rectangles with tolerance0.5px,50ms max gap,min5 samples; native screenshots/video viewed including in-flight press and release. Actual color/ripple intermediate poses required to establish motion; endpoints alone inadequate.
- Rows: Motion correctness, Layout stability, Behavioral correctness, Theme compatibility.

### FAB-M02 — motion (geometry/layout/integration)
- Scenario: consumer dynamically changes regular->large->regular and rapidly retargets size inside a fixed160x160 centered frame; normal and reduced, standard/Expressive schemes as accessible.
- Expected: settled endpoints match G01; root and icon stay inside160x160 parent each sampled frame, root square; icon stays contained and centers within root; neighbors outside frame unaffected. Size springs may overshoot endpoint dimensions within parent; no monotonic or zero-overshoot requirement. Reduced must reach same usable endpoint without native finite interpolation requirement.
- Exceptions: missing browser interpolate support may affect exact choreography but cannot make controls unusable; document compatibility limits. Exact timing/amplitude/physical velocity parity open and not graded.
- Source: explicit Fab fast-spatial size changes + shared motion contract; derived dedicated-parent containment, independent usable envelope.
- Method: record actual paired root/icon/frame rectangles, shared spatial constraints; >=5 paired samples, <=50ms gap,no truncation; identify nonendpoint intermediate poses for normal motion, view native frames/video and rapid retarget control; endpoint0.5px tolerance.
- Rows: Motion correctness, Layout stability, Browser compatibility, Theme compatibility.

### FAB-V01 — visual (accessibility/theme)
- Scenario: all7 colors, light/dark with and without ThemeProvider; SVG icons; resting/hover/focus/pressed/disabled/lowered.
- Expected: intended color pairs map to named theme roles; enabled icon against body >=3:1; recognizable unobscured icon and boundaries, visible keyboard focus at >=3:1 against adjacent surface; disabled visibly distinct; lowered resting elevation below default resting and hover above corresponding resting. Press/focus retain resting elevation per Fab docs.
- Exceptions: disabled icon contrast exempt, exact shadow blur may vary renderer; theme-provided color role mutation is excluded; no obligation for body-vs-page contrast when icon is sufficient.
- Source: explicit Fab color/elevation contract, WCAG SC1.4.11 and derived state visibility.
- Method: computed actual composited color contrast, role variables, screenshots opened in vision, compare hover/press/default/lowered shadow/state; axe supports but cannot replace icon contrast measurement. No inaccessible Figma comparison.
- Rows: Visual correctness, Accessibility, Theme compatibility.

### FAB-V02 — visual (interaction/accessibility)
- Scenario: keyboard Tab/ShiftTab and forced-colors emulation.
- Expected: keyboard focus indicator visible and control boundary/icon distinguishable; no ripple suppression removes focus; forced colors retain useful boundary/focus. Tab visits enabled controls; disabled excluded per inherited contract.
- Exceptions: pointer-only focus has browser-specific focus-visible; physical OS high-contrast/AT not emulated fully.
- Source: explicit Fab forced-colors contract, Button focus contract, WAI APG.
- Method: real Tab/ShiftTab and screenshots viewed, computed focus style and focus log, emulated forced-colors; native AT remains UNVERIFIED.
- Rows: Visual correctness, Keyboard interaction, Accessibility.

### FAB-S01 — state (interaction/integration)
- Scenario: enabled/default-disabled, disabled href, dynamic disabling while pressed, rapid repeats, unmount/remount.
- Expected: enabled click/Space/Enter/tap call handler exactly once per completed activation; canceled gesture zero; disabled handlers/navigation/submission zero; disabled native button/aria-disabled anchor exposed accurately; dynamic disabled cleans transient feedback without stuck visual state; aria-pressed absent on ordinary Fab.
- Exceptions: consumer explicit handlers can add business events; keyboard repeat may generate native repeated commands and will be logged rather than rejected as duplicates. No toggle/loading behavior promised.
- Source: explicit Fab/Button disabled and ripple contract, public omission of aria-pressed; WAI APG semantics.
- Method: event counters/state logs, native focus/href/disabled properties, actual pointer/key/touch, canceled pointer/drag controls; compare complete input counts; cleanup snapshot and console.
- Rows: Functional correctness, Behavioral correctness, Touch interaction, Keyboard interaction.

### FAB-I01 — interaction (accessibility/state)
- Scenario: aria-label and aria-labelledby, SVG title supplied; mouse/keyboard/touch and href.
- Expected: root role/native tag matches button/link; one accessible action name from explicit name, icon decorative and not extra named action; ref reaches native actionable node; keyboard Enter/Space buttons and Enter links operate, focus stays for in-context command; no nested focusable child introduced.
- Exceptions: externally invalid/missing label target is consumer error. Link Space scrolls by browser convention; do not assert button semantics for native link.
- Source: explicit Fab naming/native ref/link contract, WAI APG Button and native link rationale.
- Method: aria snapshot/name assertions, DOM, axe scan/manual keyboard/focus, ref identity/handler event targets. Exact state/event outcomes.
- Rows: Accessibility, Keyboard interaction, Functional correctness.

### FAB-I02 — interaction (integration/state)
- Scenario: form default Fab, explicit submit/reset with name/value; href with target/rel/download and preventDefault control.
- Expected: default type=button -> no submit; explicit submit submits once with correct submitter/value; reset participates natively; href node preserves native attrs and navigation behavior; disabled href removes href/tab order and cannot act.
- Exceptions: defaultPrevented navigation intentionally canceled by fixture; form validation may block submit so use valid inputs; browser download behavior not inferred from attributes alone.
- Source: explicit inherited Button form/link contract and Fab native props.
- Method: actual native form controls, submit/reset log/FormData, anchor attribute/ref and hash navigation with controlled fixture; browser downloads not exercised remain UNVERIFIED.
- Rows: Functional correctness, Integration, Keyboard interaction.

### FAB-N01 — integration (interaction/geometry)
- Scenario: Tooltip wrapper, Fab as Popover trigger inside constrained parent, Fab opens Dialog with nested Popover; escape/close, resize/RTL.
- Expected: Fab forwards native props/ref/events so composed trigger remains styled, named, focusable and operable; one action per gesture; dismiss returns focus to Fab where configured, nested dismissal doesn't corrupt outer action. Fab target stays usable; overlay internals covered only as composition.
- Exceptions: consumer missing finalFocus configuration not attributed as Fab bug without control. Overlay trajectory is not Fab contract.
- Source: Fab explicit separate Tooltip/native primitives contract; WAI APG dialog focus; derived integration expectation.
- Method: real trigger, content interaction, Escape, focus and click log, hit test, viewed nested screenshot, console.
- Rows: Integration, Behavioral correctness, Keyboard interaction, Responsive behavior.

### FAB-N02 — integration (visual/state)
- Scenario: built public root/subpath imports, no aggregate stylesheet; production Next /fabs if route available, native server export graph.
- Expected: CSS loads automatically; native server HTML has named Fab markup before JS; hydration retains appearance and exactly-once action; passive Fab module no own use-client directive, existing Button client dependency allowed; no hydration/console errors.
- Exceptions: interactive Button boundary explicitly allowed; no claim that native Node renders usable browser styles. Streaming unexecuted stays UNVERIFIED.
- Source: explicit architecture, AGENTS CSS/RSC boundary, Fab docs.
- Method: public package harness, HTTP HTML, actual Next page interaction/console and module header/manifest check after discovery. Global build/validation owned parent; don't infer its result.
- Rows: SSR and hydration, RSC compatibility, Integration.

### FAB-N03 — integration (all)
- Scenario: Chromium/Firefox/WebKit desktop macOS arm64, same relevant default/sizes/key/disabled/form/integration scenes; Chromium emulated touch/reduced; light/dark/RTL.
- Expected: all preceding common static/semantic/interaction invariants hold across tested engines; unsupported motion features reported explicitly. Console has no component-caused warnings/errors.
- Exceptions: screenshot pixels native renderer differ; no canonical Linux snapshot comparison, real iOS/physical touch/AT/untested platforms not claimed.
- Source: derived consistent public contract plus workflow multi-engine requirement.
- Method: versioned browsers, actual checks + screenshot review; isolated Firefox app-data workaround per orchestration brief; engine-specific observations retained.
- Rows: Browser compatibility, Touch interaction, Theme compatibility, RTL.

## Planned scenario/environment matrix

1. Built Storybook Default/Sizes/Colors/Disabled/Lowered/Link (actual IDs discovered after inventory); Chromium desktop light + dark/RTL controls.
2. Public-package harness all sizes/colors, glyph kinds, aria-labelledby, disabled native/link, refs, no-provider subpath control; forms submit/reset/default and input modes in three engines.
3. Boundary A: fitting96px constrained/hidden/transformed parent; root200% font; 320x568 ->568x320 resize; scroll and RTL, real hits.
4. Boundary B: rapid press/release/drag-cancel + disabled while held + re-enable; record cleanup and once-per-action counters.
5. Motion: press/release and size changes160x160 centered frame both directions/rapid retarget, actual shared motion/spatial recording plus native in-flight images/video; normal/reduced and both schemes when available.
6. Tooltip/Popover/Dialog+nested Popover compositions, focus restoration, content interaction, Escape and resize; axe+manual focus/name.
7. Production Next /fabs HTTP/server markup and hydration interaction; static built module directive/automatic CSS check. Streaming details only if accessible applicable route evidence.

Open criteria: direct MD3 rendered specs/AndroidX exact token access and Figma unavailable so exact official visual parity stays UNVERIFIED. Exact spring trajectory/velocity and screenshot baseline signoff are outside demonstrated evidence. Global full-suite/package validation owned parent, not inferred. Normal motion requires actual intermediate poses; inadequate cadence/video remains UNVERIFIED, not a defect absent violated usable contract.

Inventory amendments: none in v1. Append future amendments and retained failures only in report.md; do not rewrite this file.
