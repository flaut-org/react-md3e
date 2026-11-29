# RangeCalendar — initial independent UI Invariant Discovery

Saved: 2026-11-28 20:33 UTC. Reviewer: independent `qa_range_calendar` session.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Scope: RangeCalendar only; Calendar/CalendarDay and overlays exercised as integration, separately audited by others.
Original task: `../orchestration/original-user-request.md`; execution contract: `../orchestration/agent-brief.md`.
Changes at entry: untracked `.github/ISSUE_TEMPLATE/` by parent. No implementation edits permitted.
First UI check: not yet executed. This inventory is immutable; later amendments belong in report.md.

Prior exposure: read required README, architecture, calendar/date-picker docs and public types/exports;
their closing verification descriptions include implementer coverage claims. No tests, outcomes,
screenshots, traces, implementation source or browser UI examined. Those claims are not an oracle.

## Six discovery bases and actual source access

| Basis | Sources, expectations, limitations |
| --- | --- |
| Official specification | Google `https://m3.material.io/components/date-pickers/specs` accessed 2026-11-28: JS-only response, no measurements available. `https://developer.android.com/develop/ui/compose/components/datepickers` readable: start/end range task and state ownership. AndroidX DatePickerModalTokens at `009564af4f3f92df06e213711cb5327ceabc4e47` raw URL returned cache miss; not independently inspected. Google's Figma kit not accessed; parity is out of scope. |
| Component purpose | Inline date-range choice, endpoint adjustment, navigation without accidental value changes; range needs to remain ordered and understandable across month/week boundaries. Derived rationale, not Android's modal layout. |
| Public contract | `docs/components/calendar.md` (HEAD, RangeCalendar API, appearance/motion/accessibility), `date-pickers.md` (integration), public `range-calendar.types.ts`, `calendar.types.ts`, exports. Explicit 1–3 panels, endpoint rules, one roving day stop, localized dates, readOnly/disabled, drag/touch, opaque paging, automatic CSS loading. MUI API v9.18 `https://mui.com/x/api/date-pickers/date-range-calendar/` accessed; behavior reference only, library differences win. |
| Spatial relationships | Same calendar doc: 360px panels, 12px padding, 48px day targets, 40px visuals/bands, six-week reservation, centered multi-panel headings, outer navigation, wrapping. Derived no occluded required controls. Adaptation: inline transparency and wrapping rather than Android modal list. |
| Expected interactions | APG `https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/` and `https://www.w3.org/WAI/ARIA/apg/patterns/grid/`, accessed 2026-11-28: roving day focus, keyboard navigation and live month names; dialog trap/dismissal applies only to overlay integration. Public contract defines endpoint callbacks and drag cancellation. |
| General UI quality | WCAG reflow `https://www.w3.org/WAI/WCAG22/Understanding/reflow.html` accessed: 320 CSS px with two-dimensional-layout exception; do not infer automatic WCAG failure from fixed grid alone. Target minimum `https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html` accessed; documented 48px library target is stronger in ordinary 360px layouts. Focus visibility, contrast, perceivable selected/disabled/current states and no duplicate events protect reliable date choice. |

## Anatomy, state and input map

Range root (native div/ref/attributes) owns value and active endpoint (controlled or uncontrolled), anchor
month and coordinated focused date. It composes 1–3 named Calendar grids: heading/live announcement,
outer previous/next controls, weekday headers, optional ISO week column, complete day rows, day buttons,
selection endpoint circles, continuous per-week range bands, hover preview. An outgoing inert/hidden
grid exists only during month transitions. Loading replaces days, retaining header. Slots decorate days.
Inputs: pointer/touch day taps; mouse/pen endpoint drag and pointerup/cancel; keyboard day/week/month/year
focus movement and Enter/Space; header navigation; controlled prop changes; locale/theme/direction/resize.

Journeys: choose start then end; adjust either endpoint; choose end before start; choose same day;
move focus across visible panel boundary; navigate away/back without value changes; consumer holds
controlled value/position; constrained/mobile layout; load/unavailable dates; nested modal selection.
Boundaries: leap February; year boundary; endpoint-specific disabled dates with disabled interior;
min=max; empty/reference pair; offscreen end; rapid next/previous; all days disabled.

## Predeclared measurement/decision policy

Geometry tolerance: 0.5 CSS px for pixel positions/dimensions (fractional layout/DOMRect rounding),
1 CSS px for screenshot-based border/antialias interpretation. No tolerance for wrong ISO date,
wrong callback count/state, disabled activation or missing accessible name. Documented dimensions
apply at ordinary 360px width/default typography; consumer width overrides can legitimately shrink
columns, but controls must remain readable and hit-testable. Reflow exception makes narrow-grid
usability an investigation until demonstrated information/function loss, rather than an automatic bug.
No performance budget invented: record event timing/console and hangs; timing conclusions limited.

Spatial recorder criteria set before run: actual paired DOMRects; tolerance 0.5px, at least 3 paired
samples per transient rule, max rAF gap 50ms, no truncation, finite monotonic timestamps. Normal motion
also requires at least 3 distinct actual intermediate positions plus native frame inspection. Gaps or
missing poses => UNVERIFIED motion, even if endpoints pass. Real-clock inputs; no fake animation clock.

## Invariant inventory

All entries use accessed HEAD docs/public types above unless an external URL is named. `E` = explicit,
`D` = independently derived UI rationale, `H` = open hypothesis. No exceptions beyond those recorded.

| ID / category | Scenario/preconditions and expected falsifiable outcome | Sources/classification; exceptions/counterexamples | Verification / adequate evidence / checklist rows |
| --- | --- | --- | --- |
| RC-S01 state | Empty uncontrolled range: first tap A emits exactly `[A,null],partial,day`, requests end; valid B≥A emits `[A,B],finish,day`, returns to start. Navigation/focus emits no selection. | E Range API. Existing end may be retained on new start≤end, so only empty case demands null. | Real click/keyboard + serialized event log and selected DOM. Functional/behavioral. |
| RC-S02 state | End before existing start starts `[earlier,null],partial`; start after existing end clears end; equal endpoints are valid and finish. | E Range API. Reversed external input rejected; internal selection never emits reversed complete tuple. | Boundary taps and event sequences; negative/one-day case evidence. |
| RC-S03 state | Controlled value held constant remains visibly/exposed selected after activation; callback proposes candidate only. Controlled endpoint likewise remains caller-owned. | E controlled props; D state ownership. Consumer may echo callbacks and then selection must update. | Held and echo consumers with logs/ARIA; no claim about untested invalid controlled runtime types. |
| RC-S04 state | One available endpoint finishes its edit immediately and never changes forbidden endpoint; endpoint-specific predicate disables only that endpoint; disabled interior does not invalidate an otherwise valid range. | E Range API + MUI reference. Empty available array may mean no editable endpoints (H exact fallback). | Start-only/end-only, asymmetric predicates and disabled-interior selection. |
| RC-S05 state | Inclusive min/max, today-based past/future and month/year predicates prevent selecting unavailable endpoints. readOnly allows focus/navigation with no edits; disabled blocks selection, navigation and preview. Loading has a named status and no active day edits. | E common/Range API. Selected disabled values may remain displayed; not assumed to be cleared. | Boundary/predicate cases, all disabled, state/event/hit-test/axe evidence. |
| RC-I01 interaction | Across entire multi-panel root exactly one enabled day is in sequential tab order when an enabled visible date exists. Cross-month arrow enters already-visible neighboring panel without window shift; header nav leaves reentry available. | E Range API; APG. Navigation buttons are separate tab stops; all-disabled/loading may have no day stop. | Tab traversal, activeElement/date/month log, DOM tab counts. Keyboard/a11y. |
| RC-I02 interaction | Arrows ±day/week, locale Home/End, PageUp/Down and Shift+PageUp/Down focus correct date; skip unavailable dates, mirrored horizontal keys in RTL. Enter/Space selects once; focus alone does not select; no inline focus trap. | E doc/APG. Month-end clamps where target day nonexistent. | Real keyboard and event/focus log; leap/month edge/RTL controls. |
| RC-I03 interaction | Mouse/pen endpoint drag changes only on pointerup, pointercancel restores prior value, crossing obeys ordered rules, disableDragEditing suppresses drag. Touch uses taps without unwanted drag/scroll interception. | E doc. Pointer move preview is allowed; unsupported pen hardware remains limited to emulation. | Real mouse and emulated pointer/touch, pre/up/cancel logs, screen capture. |
| RC-I04 interaction | Day slots receive state/refs/ARIA/tabIndex; preventDefault from slot handler vetoes built-in edit; slot cannot enable validation-disabled date. Native root attributes/ref reach real root. | E Calendar slot/Range inheritance. Consumer failing to forward supplied props is not library bug. | Proper forwarding custom slot and veto fixture; slot outputs/event log. Integration/API. |
| RC-G01 geometry | Ordinary default 360px panel: day target 48×48, circle/band height40, header control56; multi headings centered over each grid; only outer panels show previous/next at outer edges. No duplicate outside day buttons across multi-panel grids. | E appearance/Range docs. Single panel ordinary inline-start heading; forced colors may alter paint; widths overridden by consumer handled RC-L01. | DOMRects, screenshot visual/hit testing; dimensions 0.5px tolerance. Visual/layout/touch. |
| RC-G02 geometry | Selected range bands join within each week without unintended gaps; endpoints cap correct chronological ends; preview is continuous dashed per week at fractional widths. Today, selection, preview, focus remain distinguishable. | E appearance/preview docs; D clear interval interpretation. Week/month breaks intentionally disconnect; same-day uses one endpoint circle. | Default/fractional/RTL screenshots viewed, actual rectangles and hit points; pseudo paint requires image evidence. |
| RC-L01 layout | Panels wrap to available width; resizing does not lose dates/controls or cause panel overlap. Six-week view area holds height across February/31-day navigation; neighbors below remain stable. Long localized heading/control labels remain readable and operable. | E wrap/fixed reservation; D readability. Vertical scrolling/wrapping is allowed; 2D-grid reflow exception retained. | Width1080/720/360/320 and constrained parent, large text/locales; DOMRects and viewed screenshots. |
| RC-M01 motion | Normal next/previous: incoming/outgoing opaque frames adjacent with ≤0.5px seam; full width travel, no overshoot for documented monotonic page-slide; weekday/header/root and next sibling stay stationary. Only incoming accepts focus/hit events; outgoing aria-hidden+inert removed at finish. | E 375ms cubic-bezier paging exception in public doc, separate from expressive spring policy. Clipping at calendar viewport is intentional; other component animations not restricted. | Shared recordMotion/spatial paired actual boxes, min3 intermediate poses, native frames, both directions/RTL/rapid. Motion/layout/integration. |
| RC-M02 motion | prefers-reduced-motion OR reduceAnimations removes outgoing frame/transitions, preserves endpoint selection/focus/callback behavior and steady layout. Rapid navigation leaves one current grid per panel, no stuck inert/duplicate focus, correct final month. | E motion doc. Instant reduced updates need no intermediate-pose count. | Media/prop repeated inputs, recorder/spatial, intermediate/final image and focus logs. |
| RC-V01 visual | Light/dark/forced colors: primary endpoint vs interior vs today vs disabled states stay perceivable, focus visibly locatable; surface remains transparent. Text has adequate normal text contrast (4.5:1 unless large text qualifies3:1); meaningful nontext states should meet3:1 against adjacent colors where required. | E theme roles/forced-color doc; D/WCAG quality. Disabled text exempt from contrast requirement; alpha layering calculated if applicable. | Axe + manual screenshots/computed colors; screen reader announcement and exact Figma pixels not inferred. |
| RC-A01 interaction | Each grid has month-based name, rows/cells/weekday labels, localized full-date day names, accurate selected/current/disabled exposure and polite month announcement. Root aria-label forwarded. | E public Calendar contract/APG. Actual AT speech not established by DOM/axe. | Axe, ARIA snapshot/DOM, keyboard+visual focus; report AT limit. |
| RC-N01 integration | Locale/weekStartsOn/year boundary/week-number reflects Gregorian date, ISO week numbering, local digits; explicit/inherited RTL mirrors layout+arrows. Empty reference pair picks first non-null; explicit timezone Instant maps correct civil date. | E public date/localization contract. Other calendar systems intentionally normalized toISO. | en-US/uk-UA/ar-EG + fixed 2024-02-29 today/reference and UTC; selected date/labels/headers/RTL keyboard. |
| RC-N02 integration | In Surface and scrollable constrained ancestor and nested Dialog/Popover, dates remain usable; range interaction does not dismiss parent, focus remains in active overlay, escape belongs to parent; surrounding fields are preserved. | D composability; E date-picker integration contract. Standalone RangeCalendar does not own overlay trap. | Public-package harness plus production fixture, real input, focus/hit-test/event logs, theme inheritance. |
| RC-N03 integration | Built package imports style itself; production SSR includes range headings/dates and client hydration produces no mismatch/errors with fixed ISO today/reference; client component may be imported from server route without forcing root client. | E architecture/CSS/public docs. Temporal objects acrossRSC unsupported; nativeTemporal is runtime requirement. | BuiltStorybook, production Next HTML and browser console, emitted directive read; no global builds. RSC graph claim only to inspected boundary. |
| RC-N04 integration | Supported 3 installed engines execute core range journey, keyboard focus and styles under required nativeTemporal+Intl; failures isolated between missing runtime prerequisite and product regression. | E runtime contract; D browser interoperability. No bundled polyfill promised; physical mobile/AT not available. | Chromium/Firefox/WebKit version/capability record, same finite core case; narrower supported scope if prerequisite missing. |

All seven invariant categories apply: geometry RC-G*, layout RC-L01, motion RC-M*, visual RC-V01,
state RC-S*, interaction RC-I*/A01, integration RC-N*. No category excluded by assumption.

## Planned finite scenario/environment matrix

1. Built Storybook default and three-panel entry; primary evidence before custom harness.
2. Fixed Feb2024+Mar2024 two-panel empty/selected/controlled-held/echo; same-day/reversed/cross-panel.
3. Min=max, all disabled, endpoint predicate, readOnly/disabled/loading, single available endpoint.
4. Keyboard Tab and arrows/Home/End/Page/Shift+Page and Enter/Space; locale and RTL boundaries.
5. Mouse drag commit/cancel/crossing/disabled; emulated touch taps.
6. Normal next/previous/rapid paging with actual rectangles+native frames; reduced media and prop.
7. 1080/720/360/320 widths, 3→2→1 panel wrapping, fraction width347.5, large text/long labels.
8. Light/dark/forced colors, inherited ArabicRTL, Ukrainian Monday weeks, ISO week/year boundary.
9. Custom forwarded day slot veto and disabled override; surface/constrained scroll+Dialog integration.
10. Axe plus manual names/focus, production `/calendars` SSR/hydration/style boundary; core journey all3 engines.

Boundary/exploratory cases are2,3,4,7,8,9; not limited to stories. Unknown nativeTemporal support on
Firefox/WebKit will be measured, not assumed. FullFigma, physical touch keyboard/pen, real AT,
exhaustive locale/predicate space and production tree-shaking are outside finite evidence claims.

## Pre-test motion envelopes

RC-M01 per panel viewport V=(x,y,w,h): incoming x ranges[x-w,x+w] only on entry side to x,
outgoing x ranges[x-w,x+w] only from x to departure side; y/width/height fixed to their initial
same-kind frame values (allow row content shorter; viewport/sibling fixed). Incoming and outgoing
horizontal edges adjacent: gap0±0.5px, opacity1; no blank uncovered viewport interval while paired.
Header and weekday left/top/size stay fixed relative root, range band/day are children of same
grid frame and move together. Clip only at V; full frames may extend beyond V during paging.
RTL reverses travel; neither direction permits trajectory outside its two endpoint rectangles.
Rapid retargeting may replace outgoing frame (explicit contract), so continuity of old frame identity
is not required, but active accessible grid/current month/focus must settle correctly.
RC-M02: no travel required; fixed header/root/sibling and correct single interactive grid immediately.
