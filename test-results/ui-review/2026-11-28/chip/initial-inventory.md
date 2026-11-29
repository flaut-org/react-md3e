# Chip — initial UI Invariant Discovery (immutable v1)

Saved at: 2026-11-29T21:30:09.497Z
Reviewer: independent agent /root/qa_chip. Scope: ONLY public Chip; ChipSet and Autocomplete used as integration hosts.
Task: comprehensive independent catalog audit/backlog, no product/test/baseline changes or approval.
Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435.
Initial git status: unrelated untracked .github/ISSUE_TEMPLATE and docs/testing/qa-audit checkpoint files.
First library UI check: not yet executed; mechanical timestamp will be recorded in report/summary.

## Independence and source access
No library UI, screenshots, traces, existing browser results or sibling reports were inspected.
Exposure limitation: required component/architecture docs include implementer verification claims and
a recorded Figma quota failure; these were read while collecting public contracts. They are not
correctness evidence. A broad file listing also exposed sibling artifact filenames, not contents.
Official-source browser consultation preceded this inventory and is NOT a library UI check.

| Discovery basis | Consulted source / independent expectation / gap |
| --- | --- |
| Official specification | MD3 chips overview/specs/guidelines rendered in Chromium at 2026-11-29T21:28:33–47Z (HTTP200, meaningful loaded text); exact URLs in source-access-control.json. Specs provide 32dp height, 8dp baseline corners, 18dp icons, 24dp avatar, spacing. Guidelines require minimum 48dp targets, explicitly 48×48 secondary targets independent of primary; min chip width88/label42 described. Pinned AndroidX token files revision4d63fdedaa182525b5db9d25976cfd638d2ec35b accessed HTTP200, version41.1.19. Android tokens mapped to CSS px as documented adaptation. Official Figma not accessed; parity unverified. |
| Component purpose | Four kinds expedite actions, filtering and discrete user-entered tokens. Labels identify task; primary selection and independent removal must remain understandable and operable. Pure tokens may be passive. |
| Public contract | docs/components/chip.md API/anatomy and chip.types.ts + exports read at HEAD. Controlled/uncontrolled filter/input selection, veto by false/new preventDefault, separate onDelete, readOnly input passivity, action button forms, native div/slot button props/ref, slots.deleteButton ElementType, max-width ellipsis. Native filter/input form value ownership explicitly absent. |
| Spatial relationships | Label/icon/avatar centered inside 32px surface; primary/remove siblings with independent hit regions; 48px vertical hit reach, 24px painted circular delete surface, logical spacing. Constrained label ellipsis must retain name and control visibility. Official48×48 delete guidance conflicts with compact documented horizontal adaptation; measure and report fidelity separately from basic operability. |
| Expected user interactions | Pointer/touch/Enter/Space activate focused action once; removable Backspace/Delete is separate; disabled/readOnly block meaningful changes; cancellation leaves state/focus intact. Native assist/suggestion default button versus explicit submit/reset/external form. ChipSet roving behavior only as integration context, not own exhaustive audit. |
| General UI quality | WAI APG button pattern https://www.w3.org/WAI/ARIA/apg/patterns/button/ accessed via web 2026-11-29: stable names, pressed state, keyboard activation/focus. Native HTML semantics (hidden/fieldset/reset) checked against bare controls. Readability/focus, no unintended neighbor actions, no console/hydration errors. Real screen reader and physical touch outside this run. |

## Anatomy, ownership, journey and counterexamples
Surface/root div owns native div props/ref and visual kind/shape/elevation/disabled/dragged state.
Label + optional decorative leading icon OR input avatar, optional decorative trailing icon.
Optional primary native button; filter always selectable, input selection opt-in, passive/readOnly input
has no primary. Optional independent remove action; app owns token removal; callback may retain token.
Selection: defaultSelected internal or selected consumer-owned; attempted changes may be vetoed.
Input: mouse, keyboard, emulated touch; focus within standalone and minimal ChipSet; action forms.
Meaningful states: enabled, disabled, selected/unselected, readOnly, hover/focus/pressed/dragged;
label-only/icon/avatar/remove/elevated/expressive; short/long/RTL text; narrow/hidden scroller; overlay.

Legitimate counterexamples: selected filter may add check and change intrinsic width; ellipsis inside
explicit max-width is allowed; removal naturally relayouts siblings; app-controlled selected may stay
fixed after attempted change; app may deliberately retain token; disabled fields in first legend retain
native exception; consumer CSS overriding own dimensions is not default defect; expressive corners/check
may overshoot within own reserved surface; no generic ban on overshoot; Chip does not implement
calendar/search/token editing/reordering business logic. Passive/readOnly input without trailing removal
is an intentional public web adaptation, not automatically an actionable missing feature.

## Shared criteria fixed before run
At default100% font and no consumer geometry overrides: CSS-pixel numerical geometry tolerance0.5px
for stated dimensions/paired relations, to cover subpixel rounding; hit sampling0.5px inside boundaries.
Input/callback counts exact. Stable stationary root/label boxes allowed0.5px drift except documented
selection check expansion and app removal/reflow. Native real-clock rAF maximum gap50ms, at least10 paired
samples for350ms transitions, no truncation; inadequate coverage remains UNVERIFIED and requires native
video review. Normal motion must have actual intermediate native poses/color/corner values; transform
or endpoints alone insufficient. Reduced motion need not interpolate. Screenshots actually viewed.
No numeric performance/Figma pixel-parity oracle or universal contrast exemption invented.

## Seven categories
Geometry C01,C02,C04; layout C03,C09; motion C08; visual C01,C05,C08;
state C06,C07; interaction C04,C06,C07,C10; integration C09,C10,C11.
All seven applicable; feature-specific non-applicability is recorded below.

## Invariants
Every row is v1; none is inferred from existing implementation outcomes. Scope is defaults unless stated.
All exceptions not explicitly mentioned: none identified. Checklist mapping uses workflow row names.

| ID / category | Scenario/preconditions and expected falsifiable outcome | Source/type, exceptions/user consequence | Verification / adequate evidence / checklist |
| --- | --- | --- | --- |
| C01 geometry/visual | Four kinds baseline surface32px high; standard corners8px; supplied decorative icons18px, input avatar24px. Label center-aligned vertically and starts logically; no glyph scaling. | Explicit MD3 specs + public docs; consumer CSS overrides/larger text tested separately, not fixed-height fidelity oracle. Protect recognizable anatomy. | Computed + actual DOM rectangles±0.5, viewed light/dark image; visual/geometry themes browser rows. |
| C02 geometry | Standard no-icon assist/filter/suggestion text insets16px, icon-side8px, inter-element8px; input avatar-side4px. Remove paint circle24×24 around18 icon with logical text/edge separation and focus shape. | Explicit MD3/spec + public web circle contract. Pixel counting not needed for invisible target. | Rectangles and pseudo-element computed geometry, viewed hover/focus images LTR/RTL; visual/RTL/accessibility. |
| C03 layout | In explicit max-width160px and260px constrained parent, long label ellipsizes without overlapping/hiding primary/remove; full accessible label retained; no unrequested page horizontal overflow at320px viewport. 200% text may require reflow/scroll but actions remain reachable. | Explicit public ellipsis + derived task operability. Width expansion from selection permitted; content outside consumer overflow:hidden may intentionally clip, but active region must be reachable by parent scroll. | Actual text/control boxes, hit tests, resized viewed image, keyboard/touch and name evidence; responsive/layout/visual. |
| C04 interaction/geometry | Full chip primary and independent remove remain separately operable; mouse/touch in painted circle/removal48px vertical extension cannot activate primary. Official target fidelity separately demands48×48 effective secondary region and48 minimum chip target. | Explicit public separation + MD3 guidelines48×48. Public compact horizontal adaptation is recorded conflict, not silent official exception. | Hit-test grid + real clicks/taps in short and long removable chip; primary/delete event counts exact; compare official dimensions; touch/accessibility/specification. |
| C05 visual | Selected filters/input have non-color cue and aria-pressed correspondence; focus ring visible for keyboard; remove hover/pressed layer local circular24px, primary layer whole surface; labels/shape/readability remain distinct light/dark/brand/forced colors. | Explicit public contract + APG; selectedIcon is consumer-owned decorative slot. Forced-color unsupported engine must stay UNVERIFIED. | Viewed state screenshots, accessibility tree, computed pseudo-elements, forced-color native controls; visual/theme/accessibility/RTL. |
| C06 state | Uncontrolled filter toggles once per successful action; controlled held-selected does not mutate; false/new preventDefault/onClick preventDefault veto selection. Disabled primary/remove cause no state/callback; readOnly input remains passive even with callbacks; removal never invokes primary and app owns disappearance. | Explicit docs/types/APG; callback observes attempted selection even when vetoed, no promise to reset controlled state. | Real mouse/Space/Enter, event/state logs; disabled native comparison; functional/behavioral/keyboard. |
| C07 interaction/state | Enter/Space activate focused primary/remove exactly once; Backspace/Delete invokes focused removable chip removal once; retained/cancelled removal preserves focus/content; synchronous removed chip in ChipSet moves to next/preceding/empty focus context. | Explicit public keyboard/removal contract. Application async focus out of scope; ChipSet host not separately audited. | Fresh pointer-first and keyboard-first pages, Tab/Shift+Tab, events and activeElement; keyboard/behavior/accessibility. |
| C08 motion/layout | Selection/check/expressive shape, hover/press/ripple and rapid reverse complete without label scaling, root vertical travel, child detachment or control overlap. Check may grow within reserved/additional leading space; root width may add check; corners may overshoot but painted content remains inside root. Remove surface stays attached at trailing side. Reduced motion preserves endpoints/input without decorative persistent motion. | Explicit token/public contract + derived spatial operability; no global monotonic spring requirement, rounded-mask nuance requires viewed frames. | Shared recordMotion + paired spatial utility root height32±0.5, label height20±0.5, icon18±0.5, root y drift≤0.5, trailing relative attachment; actual native shape/check intermediate poses, normal/reduced/interruption video; motion/layout. |
| C09 integration/layout | Chip remains readable/operable in narrow, scrolling, transformed/hidden parent and nested Dialog/Popover; inherited RTL mirrors logical slots and does not mix action ordering; theme scopes preserved; change viewport while active. | Derived purpose + public native composition; container may intentionally scroll/clip whole tokens. | Harness hosts, actual action/focus hit checks, viewed RTL/narrow/overlay; integration/responsive/RTL/theme. |
| C10 integration/interaction | Assist/suggestion default typebutton never submits; explicit submit/reset/external form behave like equivalent bare native buttons; name/value/FormData + disabled fieldset and first legend follow native semantics. Hidden root absent from layout/AX/tab/input like bare div. Custom delete slot ref/DOM-prop-forwarding function rendering non-native element has coherent button semantics/keyboard/disabled like native-slot control. | Explicit public native attrs/slots ElementType + derived accepted native behavior. Input/filter are not fields; defaultSelected is toggle state, no native form reset promise, so uncontrolled native field reset/cancelled-reset protocols N/A for selection; action reset still compares cancelation. | Real submitter/reset event outcomes/native controls; hidden hit/tab/AX, function vs intrinsic slot activation; functional/accessibility/integration. |
| C11 integration | Production Next chips/server yields server-authored passive/readOnly selected chip HTML/CSS, hydration retains names/geometry and no console errors; active chips hydrate and interact; passive library path adds no own client references. | Explicit docs server dispatcher contract. Server HTML alone does not prove RSC; no bare Node mixed-barrel oracle. | Read route/source + production HTTP/Flight/emitted boundaries + JS-disabled then hydrated UI, server/client console; SSR/RSC/browser. |

## Finite scenario matrix and evidence adequacy
1. All three engines: built Storybook Chip representative four-kind story, then immutable built-package
   harness v1 marker/viewport/no Vite overlay; light default anatomy/semantics and functional core.
2. All three engines: fresh pointer-first and fresh keyboard-first entry; selection/controlled/cancel,
   delete/button/Backspace, disabled/readOnly; native submit/reset/cancelled-reset and fieldset controls.
3. Boundary A: single-character and long removable chip hit-grid (official48×48 conflict), custom
   function delete slot vs native; root hidden vs native hidden; independent action counters.
4. Boundary B:320×640 viewport +160px max-width, RTL Arabic/long name, resize1280→320, larger text200%;
   constrained/scrolled/transformed parent; dark + alternate precomputed brand palette viewed.
5. Meaningful motion: expressive and standard schemes representative selection enter/exit, press/release
   and rapid reversal; all engines normal/reduced, paired rectangles + actual style intermediate values
   and native video frames; no Cartesian combination of every kind/shape/theme.
6. Minimal nested Dialog/Popover containing removable chip; touch context320px measured viewport;
   axe/manually inspected names/focus; inspect console/state geometry outside assertions.
7. Production Next /chips and /chips/server: JS-disabled rendering + hydration/interaction + Flight
   passive path/build directive evidence. Audit existing test source only AFTER inventory save.

Sources with unresolved criteria: no Figma access/parity; official guideline secondary target vs public
compact horizontal target adaptation; exact custom-slot consumer misuse boundary requires contract
check. These do not block independent functional checks. Physical devices, real AT, native Linux pixel
baselines, performance budgets/tree-shaking comparison and velocity preserving motion not claimed.

## Pre-test transition spatial contracts
- Hover/focus/press: surface fixed to parent; no translation/size animation except corner shape.
  Label/icon/avatar boxes unscaled and vertically centered. Ripple may spread only inside own clip.
- Selection add/remove check: root start edge/top remain anchored; width may grow/shrink to fit18px
  check plus8px gap, up to26px endpoint contribution plus1px rounding; expressive spring overshoot of
  internal check width is allowed if label/delete remain separated and hit regions do not overlap.
  Root height32; label20; icons18. No global width monotonicity constraint.
- Remove: painted circle24px centered on18 icon, stays trailing and inside surface, while vertical
  invisible target extends8px above/below32px surface. Root removal/reflow is app action, no mandated
  exit animation. Remaining chip's movement after synchronous deletion is legitimate layout.
- Reduced motion: same input, attachment, coverage and endpoint checks; interpolation not required.

