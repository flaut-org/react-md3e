# SplitButton independent UI Invariant Discovery — v1, immutable

Saved 2026-11-28 19:59 UTC, before the first component UI check. Reviewer: independent `/root/qa_split_button`.
Worktree `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`, branch main; only pre-existing untracked `.github/ISSUE_TEMPLATE/` observed.
Original request: `../orchestration/original-user-request.md` (full catalog independent audit/backlog, no fixes); execution contract: `../orchestration/agent-brief.md`. Scope here is SplitButton and composition integration, not a second independent audit of Menu, Button or Dialog.

## Independence and access

No component browser, screenshot, trace or existing test was observed before this inventory. The design document's final “Sources and verification” section was inadvertently included in the first broad read and exposed implementer claims that existing Chromium tests covered listed cases. Those claims are not evidence and do not constrain this plan. Its public API and geometry descriptions are explicit local promises; official parity is a separate claim.

Read AGENTS.md, README.md, docs/architecture.md, docs/testing/ui-quality.md, report template, `.codex/agents/ui-qa.toml`, docs/components/split-button.md, public SplitButton/Button/Menu/ThemeProvider types and shared spatial/motion utility contracts. No product changes authorized. All diagnostic work remains in this directory.

## Six discovery bases

| Basis | Sources, access and resulting expectations |
|---|---|
| Official specification | On 2026-11-28, text browser opened `https://m3.material.io/components/split-button/overview`, `/specs`, `/guidelines`: all return “requires JavaScript”. Rendered-browser access is planned, cannot claim page visual parity yet. AndroidX pinned source `https://github.com/androidx/androidx/blob/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SplitButtonSmallTokens.kt` and raw equivalent returned cache-miss; numerical source independently unconfirmed. Figma not provided/accessed; no Figma parity. W3C APG menu-button and menubar pages accessible today: native button semantics, menu expanded state, keyboard opening, menu focus, Escape return. |
| Component purpose | A primary action must remain a one-step action, alternatives discoverable through a separate trailing action. Opening/choosing alternatives must not trigger the primary action. Changing application-owned primary choice is permitted. |
| Public contract | `docs/components/split-button.md` and public `split-button.types.ts` at audit HEAD: four variants; five sizes; mandatory trailing label; group attrs/ref; primary native form props/ref; independent disable; loading disables pair; Menu cancellation/controlled state; default bottom-end/4px collision-aware menu; two Tab stops in logical leading/trailing order. |
| Spatial relationships | Local documented 2px pair gap, size-dependent fixed heights and trailing widths, full outer corners, logical inner corner shapes, stable primary/trailing rectangles while open. Menu anchored to trailing button with viewport collision handling. Tiny parents cannot be assumed able to contain arbitrary unbreakable strings; fullWidth should nevertheless retain an operable trailing target and not silently hide ordinary multiword labels. |
| Expected interactions | Real mouse and touch activation, independent actions, Enter/Space; ArrowDown/Up on trailing; menu navigation, checkbox persistence, submenu Escape levels, click-away, repeated/rapid interruption, controlled cancellation. Native submit only from primary configured as submit. |
| General UI quality | W3C `https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/` and `/menubar/` accessed: focus/state semantics. `https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html` accessed: 24 CSS px AA target with exceptions; local API promises 48px hit area (may extend beyond visual small heights). `https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html` accessed: 200% resize without loss, at least one supported mechanism. Reflow page was requested; exact extracted content not relied on. Contrast/readability/focus, forced colors, no overlay clipping, and no console/hydration errors are derived UI rationale. |

All source revisions: local HEAD above; W3C current accessible on audit date, no frozen revision; official Material dynamic page content currently unavailable. Baseline snapshots and passing assertions are not oracles.

## Anatomy, state and journeys

Passive group owns layout, direction and group naming. Leading native Button owns primary activation; trailing native Button owns opening Menu; prescribed decorative chevron indicates expanded state. Menu owns focus, portal, item actions, checkbox/radio state and submenu layers. Application owns callbacks, controlled `open`, selected action label and submit handling. ThemeProvider owns CSS scope only.

States: resting/hover/focus-visible/held press; closed/open/opening/closing Menu; enabled/pair-disabled/loading/one-half disabled; uncontrolled/controlled/denied open/denied close. Inputs: mouse, keyboard, coarse emulated touch, prop changes, parent scroll/resize, direction/theme/reduced-motion changes.

Journeys: execute primary; open alternatives and choose one; cancel with Escape/click-away; keep checkbox selection; enter/leave a submenu without losing root; submit primary within form without trailing submit; unavailable states; rapidly retarget entry; use edge-positioned/hidden-parent/nested Dialog/short viewport; use long localized label/fullWidth, increased typography, RTL.

Counterexamples challenged: Menu is intentionally portal-mounted and may escape parent clipping; keepMounted hidden DOM is valid if excluded from focus/accessibility. Expressive Menu/corner overshoot is permitted, not judged against a generic monotonic rule. Primary text may grow intrinsically; no universal arbitrary-string containment rule. Author-provided styles may override geometry; exact token checks use uncustomized fixtures. Disabled controls need not meet active contrast but must expose unavailable state. Pointer opening need not mimic keyboard focus styling. Controlled parents may ignore callbacks; rendered state must remain prop-owned.

## Categories and invariant contract

Tolerance chosen before observation: fixed CSS heights/gaps/edge alignment and stability ±0.5 CSS px for subpixel layout/rounding; readable content visual/hit criteria are qualitative plus measured intersections, not pixel-baseline matching. No arbitrary performance thresholds. rAF adequacy: nontruncated, monotonic time, paired samples ≥2 per asserted relationship, max gap ≤50ms during 350ms finite transitions (at least about seven opportunities), and actual intermediate poses. A larger gap leaves intermediate claims UNVERIFIED and requires native-video review; adequate cadence alone does not prove motion.

Each entry specifies scenario, expected outcome, exception, source class, verification and related checklist rows. None of seven categories is inapplicable.

### SB-G1 — geometry: fixed pair anatomy
Uncustomized text label, all five sizes/four variants, LTR/RTL. Heights [32,40,56,96,136]px; trailing widths icon+2×inset [48,48,56,96,136]px; visual gap 2px; vertical centers align within 0.5px. Primary uses documented insets, chevron icon [22,22,26,38,50]px. Neither border nor variant alters pair alignment. Exceptions: explicit author styles/theme shape roles. Explicit local contract; independent Android token parity remains hypothesis. Measure DOM boxes/styles and view size/color contact image. Fail only local promise violation; mark official parity UNVERIFIED. Rows: visual, layout, theme, RTL.

### SB-G2 — geometry/interaction: independent actual hit regions
Enabled extraSmall/small and default. Documented 48px hit height may exceed visual height, each tested outside-paint point must resolve to correct action; targets never accidentally invoke the neighbor. At minimum active target bounds meet WCAG24 requirement (separate from local48 promise). Exceptions: natural pair gap need not activate; author clipping may constrain extended touch zones. Explicit local hit promise + derived independence + W3C24. Coordinate hit test and real clicks/taps center and vertical fringe, event counts. Actual hit result required, pseudo styles alone inadequate. Rows: touch, accessibility, functional.

### SB-L1 — layout: content and constrained parent
FullWidth 240px and 180px parents, ordinary multiword localized/long label, start icon, RTL; 320px viewport; resize with menu open. Both controls and their accessible names remain available; fullWidth pair outer width equals available width ±0.5px; trailing target does not collapse; label must not paint over chevron or adjacent content. Content may wrap, intrinsic overflow may be valid without fullWidth when impossible to fit; arbitrary single tokens require investigation rather than automatic fail. Derived purpose and explicit fullWidth, WCAG resize rationale. Measure child overflow/text rects, view images, hit test/activate. Rows: responsive, visual, layout, RTL.

### SB-L2 — layout: open stability
Uncustomized resting group, any size, open/close/held trailing press. Primary and trailing rectangles retain x/y/width/height ±0.5px through entry/exit. Group keeps 2px gap; surroundings do not shift due to portal. Exceptions: explicit resize, font/content change. Explicit local promise. Shared recordMotion and spatial range/gap/relative checks on actual rectangles; paired coverage/cadence. Rows: motion, layout, behavioral.

### SB-M1 — motion: stable anchored menu envelope
Default bottom-end with enough viewport space. Popup may unfold/scale and expressive progress may overshoot size; no invented no-overshoot limit. Its anchor-side top/end edges remain attached to the trailing button’s bottom/end plus 4px offset ±0.5px throughout visible entry, keeping primary/trailing pair stable. Final popup must fit viewport with collision padding and be hit-test usable. Collision flip/shift legitimately changes side/alignment near viewport edges; those scenarios assert actual selected side and no unusable clipping rather than bottom-only. Source: explicit local placement + derived relationship; exact intermediate anchoring is derived, may need source discrimination if transform-origin behavior differs. Shared actual paired bounding rect spatial checks, native video frames, real item activation; no computed transform-only PASS. Rows motion/layout/integration/responsive.

### SB-M2 — motion: chevron and shape
Normal motion, standard and expressive themes, LTR/RTL. Chevron rotates inward to 180° state; default prescribed standard curve independently of theme; actual intermediate poses must exist. Its rotated glyph may change axis-aligned bounding box; remain centered within trailing action and not collide with primary, gap or content. Outer button shape remains full; inner interactive corners morph and open trailing shape becomes round, held press takes precedence. Expressive corner/menu overshoot permitted subject to no coupled-layout movement or clipping. Explicit local; curve formula equality alone not motion proof. Real-clock recorder + intermediate screenshot/native frames; inspect boxes/shape, source tokens only supporting. Rows motion/visual/theme/RTL.

### SB-M3 — motion: reduced and interruption
Reduced motion renders final meaningful state without finite transform/shape transitions; loading indicator may retain purposeful continuous indication if non-distracting (no broad prohibition). Rapid alternating open/close must end matching last accepted state, no ghost popup/focus loss/duplicate primary event. Explicit reduced local/AGENTS and derived usability. Repeat real inputs under emulateMedia reduce and normal with native animation state/event/focus logs. Rows motion/behavior/touch.

### SB-V1 — visual: readable distinct states
Four variants, light/dark/brand, disabled/loading, keyboard focus, forced colors, RTL. Enabled label/chevron and focus visible against actual background; boundaries visually separate two actions; no clipped text/icon/ripple or wrong loading positioning; open state identifiable through exposed and rendered state. Disabled contrast is allowed reduced. Local Button inheritance plus derived usability; contrast text≥4.5:1 (normal labels), control/focus ≥3:1 where WCAG applies, evaluate state only if source/model adequate. View screenshots and axe; inspect focus without assuming screenshot exists means viewed. Rows visual/a11y/theme.

### SB-S1 — state: action ownership and naming
Primary activation increments primary once and does not open Menu. Trailing and MenuItem activation never invoke primary; choice does not silently change primary label. Group plain-text name derived or explicit label; trailing required label retained and primary icon-only label forwarded. Explicit public contract. Event logs, DOM accessible names, real activation and axe. No exceptions. Rows functional/state/a11y.

### SB-S2 — state: unavailable states
Pair disabled/loading blocks both actions via pointer/keyboard; loading uses existing primary indicator and exposes busy state as applicable. Individual disabled primary leaves trailing usable; individual disabled trailing leaves primary usable. When already open becomes disabled/loading, open-state cleanup is an open hypothesis: menu must at least not permit forbidden primary action; source will decide whether alternatives remain usable. Explicit API pair disabling; derived ownership. Real event probes and state/ARIA/visual evidence. Rows functional/behavior/accessibility.

### SB-S3 — state: controlled/cancellable menu
Controlled open cannot drift if consumer ignores callback; cancelled opening/closing (false or preventDefault) retains prior state and no duplicate event; direct prop updates produce no synthetic user event. Explicit Menu contract and SplitButton forwarding. Harness modes controlled-locked/cancel-open/cancel-close, mouse/keys, log events. No exceptions. Rows functional/behavior.

### SB-I1 — interaction: keyboard and focus
Both enabled buttons are separate Tab stops primary→trailing in LTR/RTL; Enter/Space primary activates once; trailing Enter/Space/ArrowDown opens first menu focus, ArrowUp opens last as explicit/APG optional enabled contract. Escape closes active menu level then root, returning focus to invoking trailing; Tab leaves/dismisses without trap. Menu checkbox can remain open, selection persists; submenu navigation follows direction. Explicit local/APG. Real keys and activeElement/event/expanded logs after actual animation/focus handoff; pointer parked outside. Rows keyboard/behavior/a11y/RTL.

### SB-I2 — interaction: mouse/touch dismissal
Emulated coarse touch and mouse: trailing opens, item activates once, click-away/Escape dismisses, repeat sequence stable; disabled pair no callbacks. Keyboard focus need not look pointer-focused; emulated touch does not establish physical iOS. Explicit local, derived task. Real tap/click, hit test, event logging and images. Rows touch/functional/behavior/browser.

### SB-N1 — integration: forms and native attrs/ref
Configured primary type=submit/name/value submits exactly once with correct submitter data; trailing type remains button even inside form and never submits. Primary/trailing/div refs target expected native nodes; aria-label/style/direction forwarded appropriately. Native author preventDefault can cancel primary submit. Explicit types/docs. Real submit and ref logs; no exceptions. Rows functional/integration.

### SB-N2 — integration: portals/overlays/theme and edge parents
Hidden/scrolling/transformed parent, nested Dialog, viewport corners/short viewport/open resize. Menu stays reachable, themed, above correct enclosing surface; selecting/dismissing child does not accidentally close parent; focus restoration stays inside parent. Custom container intentionally inherits its own theme/clip limitations. Explicit Menu scope/portal contract plus derived operability. Actual hit tests, key/pointer action and viewed images; inspect console. Rows integration/theme/responsive/layout.

### SB-N3 — integration: production SSR/hydration/RSC/CSS
Root/subpath built package imports include needed CSS without manual imports; production Next server HTML contains primary/trailing named controls and hydrates without warnings; passive wrapper remains server-importable and interactive children preserve client boundaries. Console no unexplained errors/runtime CSS insertion. Explicit architecture. Inspect production route/server response and built public graph, browser hydration behavior; do not run global build. RSC streaming only PASS when exercised, otherwise UNVERIFIED. Rows SSR/RSC/integration/browser.

### SB-N4 — integration: engines
Current installed Chromium/Firefox/WebKit, macOS arm64. Basic primary/menu keyboard, pair geometry, edge menu and disabled behavior equivalent within geometry tolerance. Actual engine versions logged; cannot infer real iOS/Android/Windows/Linux. Derived web API support. Run same bounded core matrix in all engines; unsupported environment check remains UNVERIFIED. Rows browser.

## Planned bounded scenario matrix

1. Built Storybook default/all-states and size/color inventory; normal light/dark/RTL, actual screenshot view.
2. Public-built-package diagnostic harness: all five sizes×four variants; default action/event; form/refs; independent disabling/loading; controlled cancellation.
3. Boundary A: 180/240px fullWidth localized multiword label + start icon; RTL; doubled token typography; viewport320×640, resize open to640×320.
4. Boundary B: bottom/right viewport edge and hidden/scroll/transformed parent; short viewport long menu; nested Dialog with checkbox/submenu interaction.
5. Keyboard: Tab/ShiftTab, Enter/Space, Down/Up, Home/End, Escape submenu/root, Tab exit. Mouse parked clear while keyboard focus settles.
6. Emulated touch open/item/dismiss and small-size fringe hit targets.
7. Motion normal real clock open/close/hover/press, standard vs expressive, RTL; recordMotion actual rectangles + shared spatial analyzer; record native video + extract/view intermediate frames. Repeat reduced and rapid interruption.
8. Axe plus semantics/focus/manual state checks in light/dark/forced colors. Record console in all runs.
9. Same core in Chromium, Firefox (isolated CFFIXED_USER_HOME workaround per brief), WebKit. Production Next route/static boundary checks where available.
10. Audit existing test coverage only after this inventory, map gaps, no baseline updates and no code/test fixes.

## Pre-test transition envelopes

L2: primary/trailing/group fixed rectangles and 2px gap through all opening/closing/hover/press transitions. M2: chevron may rotate with changing bounding box within trailing control, inward 180° mirrored in RTL; shape overshoot allowed without changing layout. M1: popup unfolding can enlarge beyond its final dimensions; default bottom-end anchoring keeps top=end origin tied to trigger+4px; no bottom-only requirement in collision conditions. Interactive final commands must fit/hit within viewport; not every transient opacity-zero retained DOM rectangle is meaningful. No numeric arbitrary popup-size overshoot cap. M3: reduced motion final pose, no prolonged finite transform; rapid interruption must reach final accepted state. Lack of source support for a particular trajectory leaves that claim UNVERIFIED; observed behavior will not silently redefine this contract.

## Open criteria

Official visual/token parity pending rendered source access; Figma unavailable. Exact Menu transient envelope is derived and must be investigated if violated, not treated as a known implementation fact. Arbitrary oversized content, already-open disabled transition and native text resizing mechanisms need context before defect classification. Performance profiling and physical assistive-technology/device testing not planned; no claims will be inferred.
