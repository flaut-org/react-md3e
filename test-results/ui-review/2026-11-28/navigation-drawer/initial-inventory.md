# NavigationDrawer — initial UI Invariant Discovery (immutable v1)

Saved mechanically: 2026-11-29T21:13:22.994Z. Reviewer: independent NavigationDrawer QA subagent.
First library-component UI observation: not yet executed. Worktree: /Users/abriginets/react-md3e;
HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Existing unrelated untracked .github/ISSUE_TEMPLATE/
and audit checkpoint files are outside ownership. Scope: public NavigationDrawer only; NavigationItem,
NavigationBar and NavigationRail have independent owners. No edits to product/tests/baselines.

Original requirements: orchestration/original-user-request.md, entire catalog independent evidence
and actionable backlog; orchestration/agent-brief.md supplies isolated commands/services.
Required AGENTS, README, architecture, UI workflow/template, ui-qa configuration, navigation design
and public NavigationDrawer/Navigation/Sheet/NavigationItem types and shared recorder/spatial
utilities were consulted. Independence limitation: architecture and navigation design include
implementation descriptions, claimed regression coverage and earlier source-access claims; these
were unavoidably exposed while reading the required design document. No component implementation,
existing test outcomes, library UI/screenshots/traces or sibling reports have been examined.
Those claims are not oracles. The edge envelope below also follows the independent physical
relationship between an edge-attached sheet and viewport.

## Six discovery bases

| Basis | Actually accessed sources and expectations |
| --- | --- |
| Official specification | Exact MD3 navigation-drawer specs/guidelines/accessibility pages loaded in Chromium with JavaScript; HTTP 200, visible content saved local-only. Live revision not exposed. Specs identify 360dp container, 336×56dp indicator, 24dp icon, logical end 16dp corners. Guidance says baseline drawer (expanded rail recommended for Expressive), logical-start anchoring, scrim, independent vertical scrolling, concise single-line labels (truncate rather than wrap/shrink). AndroidX NavigationDrawer.kt and NavigationDrawerTokens.kt accessed at 0fb269260ea4c1e7b27b58500699ab07cefdca83 (v0_210 tokens). Figma not accessed; parity excluded. |
| Purpose | Reach destinations and understand current location; modal drawer temporarily blocks the page and preserves its layout; standard drawer remains inline without trapping focus. |
| Public contract | docs/components/navigation.md Selection and Drawer/modal contract; source types only, not implementation. Default modal; standard requires variant. Named native nav; controlled/uncontrolled selection; no reselect notification; cancellable selection/dismissal; open callbacks, focus refs, keepMounted, swipe/Escape opt-outs, portal container, header/footer. Native nav props/ref accepted. |
| Spatial relationships | Modal sheet reaches viewport logical-start edge; scrim fills viewport behind it; children move with sheet. Width is 360 at normal space and leaves ≥56px exposed scrim compact. Standard participates in parent flex layout. Parent/portal theme and direction relationships must remain usable. |
| Interactions | Pointer/keyboard opening, modal Tab containment, Escape/outside/swipe close and restore focus; cancellation holds open. Drawer destinations Tab individually and arrows/Home/End move focus without selecting. Page remains stationary when drawer scrolls. Touch actions real emulated taps/swipe. |
| General UI quality | WAI APG dialog-modal and navigation landmark pages read through web; named modal, focus containment/restoration and inert outside content. Readability, focus and selected feedback, accessible long text, native hidden/ref/DOM props, no hydration errors. Responsive policy belongs to consumer, not automatic drawer replacement. |

Exact references: https://m3.material.io/components/navigation-drawer/specs ;
https://m3.material.io/components/navigation-drawer/guidelines ;
https://m3.material.io/components/navigation-drawer/accessibility ;
https://raw.githubusercontent.com/androidx/androidx/0fb269260ea4c1e7b27b58500699ab07cefdca83/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/NavigationDrawer.kt ;
same prefix tokens/NavigationDrawerTokens.kt ;
https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ ;
https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html .
Public-safe access metadata: source-access-control.json; wholesale source text/images in source-local/
are localOnlyDoNotPublish. Access dates are mechanically recorded there.

## Anatomy, ownership, journeys and legitimate exceptions

Anatomy: trigger outside; modal dialog/scrim/viewport; native nav; optional header; vertical destination
block and footer. State: root open and destination controlled or internal; portal may unmount;
consumer owns route changes, close-after-navigation and final routed-heading focus. Meaningful
states: closed/open/entering/exiting/interrupted; selected/unselected/disabled; canceled events;
long scrollable content; compact/short and RTL; nested Popover; theme/direction/container scope.

Successful journey opens → focus inside → navigate/select → close → restore opener. Cancellation
must retain surface and selection as applicable. Standard journey enters each destination then exits
Tab order. Boundary journeys use 320px width/short viewport and oversized text/long list under a
constrained parent, followed by resize while modal open.

Counterexamples: standard may overflow an intentionally undersized authored parent, so do not impose
automatic breakpoint replacement or universal shrink-to-fit; modal portals should escape clipping.
Long drawer labels may truncate (official) but must keep full accessible text; rail wrapping guidance
is not drawer guidance. Header controls may legitimately take initial focus before items. Explicit
initialFocus/finalFocus may override defaults. Controlled state is consumer-owned. Return false
and newly preventDefault are cancellation signals; preexisting event prevention may have a different
documented meaning. Pure native nav hidden applies to standard; closed widget lifecycle is distinct.
Spring overshoot may occur internally or on free edges of other components; this drawer's attached
edge cannot reveal a background strip. No form/reset/polymorphic root test: root API is native nav,
not a form control and has no component/render API.

## Invariants and decision criteria

Numerical geometry tolerance: 0.5 CSS px for endpoint dimensions/alignment and shared actual-rect
spatial checks, allowing subpixel layout rounding without permitting visible ≥1px strips.
Motion cadence predeclared ≤100ms maximum rAF gap, ≥2 paired samples per rule, nontruncated,
finite monotonic times; normal entry additionally ≥3 actual distinct intermediate positions away
from both endpoints. Native video frames must be viewed; cadence failure limits full motion PASS.
Finite transition observation window 900ms after input (exceeds documented 500ms entry), with
settled screenshot after native finite animations finish; no fixture clock, altered timings or CSS.

| ID / categories | Scenario and expected outcome / exceptions | Source type and consequence | Verification/evidence adequacy |
| --- | --- | --- | --- |
| NDQ-01 geometry, visual | Default spacious standard/modal resting sheet 360px wide; modal leaves ≥56px scrim at 320/390px; 16px inward corners; baseline 56px rows, 24px icons and 12px outer indicator inset within 0.5px. Consumer width override excluded from defaults. | Explicit MD3 specs + documented web-safe sizing. Prevents oversized/offscreen navigation. | Rects/computed values + viewed screenshots in all engines. |
| NDQ-02 layout, integration | Long list scrolls within drawer; active final item and footer remain reachable at short viewport, page scroll unaffected by arrow reveal/wheel. Modal escapes overflow-hidden constrained ancestor; standard stays inline. Labels remain one line, truncate if needed and retain full name. | Explicit MD3 guidelines; derived no inaccessible destination. | Long-content 320×568 / 390×320, 200% root font, real wheel/End, text rect/name, clipping/hit checks + images. |
| NDQ-03 state | Uncontrolled selection updates once, current reactivation no callback; controlled value unchanged without consumer update; canceled root change retains current. Selected destination persists through modal close/reopen. | Explicit public docs/types; composition checks only, NavigationItem owner remains separate. | Actual click/key input, aria-current and event log/count. |
| NDQ-04 interaction, state | Trigger opens, Escape/outside closes once with reason; cancel onClose holds open; Escape opt-out and swipe opt-out keep surface. OpenChangeComplete follows finished open/close, repeated/rapid input leaves one coherent surface. | Explicit public modal contract; derived coherent lifecycle. | Real mouse/key/touch; callback logs, dialog counts, closed/focused state. |
| NDQ-05 interaction, accessibility | Named modal dialog contains named nav; focus moves inside, Tab/ShiftTab contained, closing restores opener or supplied finalFocus; outside page cannot activate while open. Standard has no modal/trap. | WAI APG explicit web behavior, public focus contract; header/default overrides allowed. | Fresh pointer-first and keyboard-first pages, focus logs, hit testing, AX snapshot + axe; native WebKit keyboard control if needed. |
| NDQ-06 motion, geometry | During entry/exit/interruption/swipe settlement, LTR sheet x∈[-width,0], RTL right∈[viewportWidth,viewportWidth+width]. Top/bottom attached to viewport and nav/panel paired offsets stable; visible scrim viewport-contained. Overshoot behind start edge permitted only within closed bound; no inward gap. | Derived edge coverage + public documented web envelope, not a global spring rule. Protects physical continuity and hit regions. | Shared recordMotion + analyze/expectSpatialConstraints actual paired rects, native video frames, entry/exit/reverse normal/reduced in representative direction/scheme/size across engines; inadequate cadence UNVERIFIED. |
| NDQ-07 visual, accessibility | Header/items/footer readable; selected indicator/current state distinct; keyboard focus visible; light/dark/forest and forced-colors preserve usable current/focus. No glyph scaling. | MD3 states/tokens; AGENTS; derived readable state feedback. | Viewed images + colors/names/axe/manual focus. Forced-colors platform support checked before attribution; no pixel/Figma claim. |
| NDQ-08 integration | Inherited RTL opens from right, logical end corners reverse, footer/header and labels retain direction; portal inherits nested theme unless custom container intentionally defines scope. Resize open modal retains visible controls and start anchoring. Nested Popover Escape closes top overlay before drawer, focus returns inside. | Explicit docs logical start/portal, APG nesting + derived usable integration. | Actual resize/RTL/nested overlay + screenshots/events/rects. |
| NDQ-09 integration, state | keepMounted preserves child input; ordinary lifecycle may reset child input but selection persists. Native nav id/data/style/ref and hidden forwarded meaningfully for standard and comparable bare nav. | Explicit public props; native nav contract; no polymorphic-root promise. | DOM ref/tag and hidden counterpart bounds/accessibility, actual input editing/reopen. |
| NDQ-10 integration | Standard is server-rendered in production Next without JS; hydrated route retains semantics/styles and no console mismatch; RSC-authored wrapper/static children stream with supported client boundary. UI CSS extracted, no runtime style insertion. | AGENTS/architecture explicit; SSR is not RSC purity. | Production /navigation HTML + actual browser/hydration, route source and built directives; unexecuted bundle/stream claims UNVERIFIED. |

All seven categories apply: geometry NDQ-01/06; layout NDQ-02; motion NDQ-06;
visual NDQ-01/07; state NDQ-03/04/09; interaction NDQ-04/05; integration NDQ-02/08/09/10.
Requirement registry mapping to be read after discovery; no forced match to known regression IDs.

## Planned finite scenario/environment matrix

1. Built Storybook drawer standard/modal: real Chromium observation, baseline dimensions and visuals.
2. Diagnostic public-built-package consumer in Chromium/Firefox/WebKit: default standard+modal,
pointer-first and fresh keyboard-first, destination persistence/cancellation, Tab/arrow exit,
named dialog/nav, event counts and axe.
3. Boundary A: 320×568 and short 390×320 modal, long list/long label/200% font, hidden constrained
ancestor, real End/wheel and resize to 1024×768.
4. Boundary B: nested dark forest RTL theme; nested Popover; controlled open/selection cancellation,
keepMounted child state; native standard hidden control.
5. Normal/reduced modal entry/exit and interruption with actual rect recorder and native video;
cover both directions and both precomputed motion schemes using a representative finite matrix,
with compact touch tap/short canceled swipe/full swipe/disableSwipe.
6. Production /navigation SSR/no-JS/hydration and route/framework boundary evidence.

Record first library UI access mechanically. Any fixture/compiler/cache failure is retained,
fixed by new immutable harness filename and rerun, with version/viewport/error-overlay gate.
No initial invariant will be rewritten; amendments go in report.md with time and reason.

Checklist before execution: all 15 workflow rows UNVERIFIED. No baseline candidates/signoff planned;
physical devices, real screen reader, full Figma parity and exact native kinetics outside evidence.
