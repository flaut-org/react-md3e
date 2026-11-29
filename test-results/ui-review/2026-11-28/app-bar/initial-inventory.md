# AppBar independent UI QA — initial inventory v1

Saved: 2026-11-28 20:59:10 UTC, before first component UI observation. Reviewer: `/root/qa_app_bar`.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Scope: AppBar only, audit/backlog; no component, test, threshold, baseline or implementation-document edits.
Original requirements: `../orchestration/original-user-request.md`; execution contract: `../orchestration/agent-brief.md`.
Owned evidence directory: `test-results/ui-review/2026-11-28/app-bar/`.

Prior exposure: read README/architecture/component docs, including their descriptions of previous test coverage. Those claims were encountered as part of mandatory contract reading, not independently verified and not oracles. No implementer results, prior screenshots, traces or test source read. API types/exports read; component implementation not read. No component UI tested yet. Environment/browser startup descriptions from parent are not product evidence.

## Discovery sources and all six bases

| Basis | Consulted source, access and expectation |
| --- | --- |
| Official specification | `https://developer.android.com/develop/ui/compose/components/app-bars#scrolling`, accessed by web tool 2026-11-28: Expressive small/mediumFlexible/largeFlexible, multiline/centered improvements; pinned, enterAlways directional response, exitUntilCollapsed retained compact bar. Android reference is adapted to browser/native scrolling, not a requirement to copy nested-scroll physics. `https://m3.material.io/components/app-bars/specs` and `/guidelines` return JS-only text to web reader; rendered access not yet established. Pinned AndroidX token URLs at `89d9aa6a5b9fc6e4847002be42f3c6891b091c9e` failed web cache access, so numerical values below are explicit local web promises, not independently verified token parity. Figma not accessed; parity UNVERIFIED. |
| Component purpose | Persistent page identity plus navigation and actions, optional space recovery during content scrolling. Users must retain readable identity and operable controls; hidden enterAlways controls must reveal on keyboard entry. Derived rationale protects navigation and context. |
| Public contract | `docs/components/app-bar.md`, API/Measurements/Scroll/Search sections at current HEAD; `app-bar.types.ts`; root/subpath exports. Four variants, five positions, start/center alignment, React-node labels/custom children, native header props/ref, target/resolver, surface override, single label lifetime, measured growth, scroll frame and server fallback are explicit promises. No obsolete MD2 aliases. |
| Spatial relationships | Local contract: expanded min heights 64/112/120, subtitle 64/136/152 CSS px; first row at least 64; expanded label horizontal inset 16; search row64/search56/outer4/gap8. Native header follows owning fixed/sticky/flow reference. Automatic frame reserves expanded height; unused frame is pointer transparent. Labels and real controls must avoid clipping/overlap that obstructs meaning or activation. |
| Expected interactions | Real Tab/Shift+Tab/Enter/Space, pointer click, emulated touch tap, wheel/scroll and rapid reversal; focused input/actions preserve visible bar. Search/Popover/Dialog exercised as integration only, their complete semantics delegated to their owners. Collapse must retain a single title/input with IDs/state; replacing a target/behavior must stop old effects. |
| General quality | W3C WCAG22 Reflow (`https://www.w3.org/WAI/WCAG22/Understanding/reflow.html`) accessed: 320 CSS px and larger text without lost information/function. Focus Not Obscured Minimum (`https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html`) accessed: focus must not be entirely hidden. Native header is a landmark in appropriate page scope, consumer chooses heading/name. Axe plus manual focus/hit checks; visible focus, scheme contrast and forced-colors boundary. |

Repository instructions, full UI quality workflow, report template and `.codex/agents/ui-qa.toml` read. Shared `motion.ts`/`spatial.ts` read. Seed registry searched for AppBar: no matching AppBar requirements; local IDs used.

## Anatomy, state/input map and counterexamples

Native header -> navigation slot / single title+subtitle or custom children / trailing actions. Automatic modes additionally have positioning frame and private subscription marker. Consumer owns child state, heading semantics, action handlers and app content offsets. AppBar owns measured collapse/hidden pose and automatic surface state unless `scrolled` explicitly overrides it. Browser owns selected scroll position; default nearest scroll ancestor or window; explicit target may be separate panel. Input: pointer/touch activates children, keyboard traverses them, scrolling changes pose, idle settling finishes partial positions, resize/font/content changes remeasure.

Journeys: read title, navigate/action once, scroll down/up/end/start, interrupt settling, focus a hidden control, search/query/dismiss/restore; change behavior/target/content and keep same child state; SSR before JS remains usable. Boundary cases: narrow 320px with unequal side controls/long localized title; 200% text and tall controls; nested/explicit scroll targets; constrained parent; fixed/transformed ancestor; repeated behavior switches; restored mid-scroll initialization.

Legitimate counterexamples: long labels may wrap and grow beyond nominal min height; compact height can exceed64 due to content. Centering may yield for unequal side controls at constrained widths. Static/relative bars may scroll out with document; sticky can move before/after its sticky constraint and fixed under a transformed ancestor uses that containing block. Fixed/absolute require consumer offset. EnterAlways may intentionally move outward above its frame; expanded bars may shrink. Expressive springs need not be globally monotonic: do not reject overshoot purely because it exists; reject only loss of coverage/containment/operability under the declared relationships. Search owns its own overlay geometry and custom children own their layout/typography. Hidden/inert or faded-out labels are not required to be readable, but they must not intercept unintended clicks.

## Invariant categories

| Category | IDs |
| --- | --- |
| geometry | AB-01, AB-02, AB-04, AB-08 |
| layout | AB-02, AB-05, AB-08, AB-09 |
| motion | AB-05, AB-06, AB-07 |
| visual | AB-01, AB-03, AB-09 |
| state | AB-04, AB-07, AB-10 |
| interaction | AB-07, AB-08, AB-10 |
| integration | AB-04, AB-08, AB-09, AB-10, AB-11, AB-12 |

All categories apply: default AppBar is passive, but opt-in scroll states and composed interactive children make state/motion/interaction applicable at the owner boundary.

## Falsifiable invariant inventory

Measurement tolerance predeclared: 0.5 CSS px for same-frame geometry and documented exact dimensions (browser fractional rounding), 1 CSS px for different-frame stable-reference comparisons (subpixel scrolling). No observed-output thresholds. Event counts exact. Motion recorder: real clock, nontruncated, >=2 paired samples per rule, max rAF gap100ms (shared utility adequacy ceiling); at least 3 distinct native intermediate poses between settled endpoints for claimed normal settling interpolation. Gaps/insufficient poses -> UNVERIFIED, native video/frame inspection and real-clock control; no retry-based PASS. No Figma or pixel equality claim.

Each entry below records scenario, expectation, exceptions, provenance/type, verification/decision and checklist coverage.

### AB-01 — geometry/visual, variant anatomy
All four variants at default root16px with ordinary short content in 640px width. Small/search >=64; medium >=112 or136 with subtitle; large >=120 or152 with subtitle; first action row >=64. Expanded ordinary label inset16. Search has a56px persistent surface inside64px row and documented outside spacing. React header props/ref target actual header; consumer heading appears once. Exceptions: larger/custom content can grow and custom children own typography; search ignores title/subtitle. Explicit local Measurements/Search/API contract; derived no-clipping rationale. Verify rectangles/computed typography/native semantics plus viewed screenshots in Storybook and custom consumer, all variants. Fail on undersized nominal layout or incorrect native target. Rows: functional, visual, responsive, integration.

### AB-02 — layout/geometry, readable content and side slots
320px parent/viewport, long multiword LTR/RTL labels, unequal1nav/2actions, all label variants, 200% typography and tall native control. Labels wrap/grow; visible text and controls stay inside header and no visible text/control intersection obscures either; no horizontal page overflow. Centering at wider widths balances header; narrower center may yield to actions. Long unbreakable/custom children are separately exploratory; do not assume automatic arbitrary custom layout. Explicit local growth/center contract + derived Reflow/readability. Range/client rectangles, scrollWidth, text/control hit tests and viewed enlarged/RTL images; exact overlap test excludes empty label-box area and justified row separation. Rows: layout, visual, responsive, RTL, a11y, integration.

### AB-03 — visual, themes/surface
Resting/scrolled explicit and automatic in light/dark, alternate brand scope, forced colors. Header surface -> surfaceContainer and level2 for scrolled ordinary bars; search persistent surface surfaceContainer -> surfaceContainerHighest without search shadow. Title/nav onSurface, subtitle/trailing onSurfaceVariant. Explicit `scrolled=false/true` wins auto. Visible focus and forced-colors boundary remain perceivable. Local explicit contract; WCAG perceivability derived. Compare computed resolved CSS vars/colors with viewed images and axe/manual contrast where available; do not infer parity from token names. Rows visual/theme/a11y.

### AB-04 — state/integration, target isolation
None/pinned/exit/enter with window, nearest nested scroll parent and explicit separate panel/resolver; initial restored positions; switch behavior/target. None does not autonomously change scroll pose; pinned height stable and surface follows selected target; exit keeps compact control row while down, expands near start; enter collapses then hides down and reveals up. Unselected/nested scroll does not change selected target's state. Old target must stop affecting rerendered bar. Explicit local Scroll contract, Android directional source. Real wheel/scroll, settled state geometry/event logs, no private attr as sole oracle; selected scroll values captured. Rows functional/behavioral/integration/browser.

### AB-05 — motion/layout, reserve and attachment
Normal/reduced down/up/partial settle/reversal for sticky and fixed automatic bars. Frame's expanded height and content reference do not change when live header collapses/hides (at fixed selected scroll position); scroll range remains stable. Sticky top is attached to its frame/own scroll boundary while in stuck phase, inline edges remain attached. Real header may shrink and may travel outward for enterAlways; label/actions follow it without a detached surface gap or pointer interception by unused space. Exceptions: before/after sticky constraints, document scroll movement and explicit resize/content change can move frame; fixed containing block may be transformed. Local explicit frame/position contract and derived continuity. Shared recordMotion/analyzeSpatialConstraints with paired actual rectangles, scroll offsets and first-content reference; native intermediate screenshots/video. Rows motion/layout/integration.

### AB-06 — motion/geometry, permitted trajectory
Before run declare reference frame R, expanded natural height E, content-derived compact height C (at least64; tall/wrapped case grows); these are measured reference geometry, not numeric tolerance fitting. For pinned/exit while stuck: header top equals R.top; left/right equal R edges, visible controls contained in header; exit header never has less vertical room than its rendered controls. For enter: header.top-R.top in [-C,0] while the compact bar exits; right/left remain attached; visible controls coupled to live header. Settling may overshoot internal progress/typography if visible label/control containment and frame attachment remain valid; no blanket monotonic rule. Expanded E and compact C may change only on resize/content/font/theme updates. Local explicit row/focus/position promises, derived spatial integrity. Analyze native bounding rectangles with tolerance0.5, coupled controls, inspect native frames for clipping/occlusion. Partial idle settle requires actual intermediate poses in normal; reduced repeats final/input/spatial contract without interpolation demand. Full continuous physics/velocity not claimed. Rows motion/layout/visual/browser.

### AB-07 — interaction/state, focus visibility and identity
Scroll hidden enter bar then Tab/Shift+Tab into navigation/action/input; scroll with focus in header. Focused element remains visible and operable; entering reveals immediately without losing focus; a once-mounted title/heading/input ID and custom counter/input state survive collapse and behavior changes. Local explicit focus/single-label promises + WCAG Focus Not Obscured. Real keyboard, before/after DOM identity handles, counters/input values, focus events, hit-testing/viewed focus screenshot. No requirement for inert hidden child semantics beyond usable keyboard reveal. Rows functional/behavioral/keyboard/a11y.

### AB-08 — interaction/layout, reserved-space and pointer/touch
Collapsed bar with full expanded positioning frame. Clicking/tapping actual controls fires exactly once; clicking unused reserved region reaches content below instead of an invisible header frame. Mouse/touch coordinates use actual visible geometry; real mobile CSS viewport asserted. Local explicit pointer transparency + derived input integrity. elementFromPoint, real click/tap and event logs under collapsed/hidden state, no recursive child-button audit. Rows touch/behavior/integration.

### AB-09 — layout/integration, responsive direction/content
Resize wide->320->landscape and root font16->32, content short->long, RTL, normal/reduced and themes. Remeasure expanded/compact contents, keep controls usable, labels readable, side slots logically mirror, no duplicate label/new input state loss; expanded reserve updates to new natural size. Explicit local resize/logical-inset contract + Reflow. Paired geometry and actual resized/enlarged screenshots, state identity checks. Custom content can choose different typography but ordinary labels must grow. Rows responsive/RTL/theme/layout.

### AB-10 — state/interaction/integration, composed search and overlays
Search variant with Search persistent field, query/clear/back, scroll behavior; action opens nested Popover or Dialog. AppBar ignores ordinary title/subtitle, never adds second label row; Search query and child state survive collapse/dismiss/restore; focused child pins visible bar, child overlay remains operable above bar under library defaults; no new AppBar-induced focus trap or event duplication. App controls remain responsible for overlay stacking overrides. Explicit local Search/single-child/focus + derived owner integration. Real keyboard/pointer/touch open/type/Escape/close, query/focus logs and one inspected nested overlay image. Deep Search/overlay motion correctness out of scope. Rows integration/behavior/a11y.

### AB-11 — integration, SSR/RSC
Production Next fixture and native Node/react-server exports. Default static AppBar header/title/actions and optional expanded scroll fallback are present and usable with JS disabled; hydration produces no warning and subsequent scroll works. Root/AppBar/style modules have no new client boundary or style runtime, private scroll marker can hydrate. Explicit AGENTS/architecture/local contract. Production HTML + JS-disabled screenshot/semantics; hydrated real input and console; built emitted module graph inspect. No global build/test run, no claim on every bundler. Rows SSR/RSC/integration.

### AB-12 — integration, engine compatibility and diagnostics
Actual Chromium/Firefox/WebKit on macOS, ordinary and key boundary+scroll scenarios; inspect console/error events, usable styles and equivalent AppBar behavior. Finite tested matrix only; physical iOS/Android and assistive tech unverified. Local web contract + general operability rationale. Record actual browser versions, errors, geometry, relevant viewed image per engine, axe plus manual semantics. Firefox app-data env workaround is infrastructure, not product defect. Rows browser/a11y.

## Planned scenarios/environment matrix

1. Built Storybook ordinary small/center/flexible/search/scrolled inspection (actual story IDs discovered only after save).
2. Built public-package diagnostic consumer: 4 variants x subtitle presence where meaningful; start/center; explicit surface states; header DOM/ref.
3. Boundary B1: 320px long localized RTL title/subtitle +1nav/2actions, 200% text and tall control; compare wider/short control to isolate.
4. Boundary B2: nearest nested target vs separate panel/window, restored scroll state, change target/mode and preserve child counter/input.
5. Pinned/exit/enter: real wheel down/up/idle partial settle, reverse during settle; shared paired geometry and video/native frames, normal/reduced.
6. Hidden/focused/pointer-transparent frame: Tab reveal, focus locks visibility, clicks/taps reach underlying content and count once.
7. Search + nested overlay integration; narrow/orientation/RTL/theme resize while open; deep child audits excluded.
8. Light/dark + alternate brand, forced colors, enlarged font; axe/manual native header/name/focus.
9. Production Next `/app-bar-scroll` and relevant server route, JS-disabled fallback then hydrated behavior and emitted module boundary inspection.
10. Chromium main matrix; Firefox/WebKit representative ordinary/narrow-RTL/scroll/focus/reduced/search integration. Emulated touch separate context with viewport meta and asserted innerWidth. Real clocks, no clock fixture.

Decision: confirmed violated credible invariant -> FAIL. Inadequate recorder/source/engine evidence or unresolved attribution -> UNVERIFIED. Proposed nice-to-have must demonstrate a useful API gap and independent rationale. No baseline approval. All observations/amendments/results appended in report, initial inventory immutable.
