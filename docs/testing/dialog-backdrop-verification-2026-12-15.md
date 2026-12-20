# Dialog closed-backdrop verification, 2026-12-15

## Initial invariant discovery (v1, before browser execution)

Scope: release a closed Dialog's backdrop from hit testing without changing native motion,
viewport/focus behavior, controlled ownership or nested modal isolation. Worktree branch:
`fix/dialog-backdrop-pointer-events`, based on main `0f27ca4` (including #189).
The implementer has read the reported mechanism and existing tests, but has not run UI checks.
Independent QA preserves its own pre-test inventory under ignored `test-results/ui-review`.

Sources: the user's explicit transient-click regression contract; the public
[Dialog guide](../components/dialog.md#focus-dismissal-scrolling-and-motion) and
[slot contract](../slots/dialog.md); [ARIA modal pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
(linked reference; independent reviewer checks access). No Figma parity is claimed.
Base UI 1.9.0's shipped DialogBackdropDataAttributes and popupTransitionStateMapping confirm
`data-closed` means controlled closed, distinct from the entry-only `data-starting-style`.
These implementation facts select the adapter, not the correctness oracle.

| ID      | Category / derivation                                         | Predeclared outcome and verification                                                                                                                                                                                                                                                                                                                                                                           |
| ------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DLG-103 | Interaction/state, explicit user requirement                  | After accepted close, before popup unmount and while its native exit is running, hit testing reaches the original opener and a raw coordinate mouse click reopens the same connected paper. No locator actionability wait, force click, synthetic dispatch, CSS motion override or wait for unmount. Test both Escape and explicit close.                                                                      |
| DLG-104 | State/integration, public keepMounted contract                | Initially closed and settled closed retained backdrops are noninteractive; reopen preserves input DOM/value. Repeat normal/reduced motion; reduced motion need not interpolate.                                                                                                                                                                                                                                |
| DLG-105 | Integration/interaction, public nested-modal contract         | Closing a child immediately makes its parent opener usable during the child's exit, but the still-open parent continues shielding application content; raw click can reopen the child.                                                                                                                                                                                                                         |
| DLG-106 | State/interaction, controlled ownership                       | Ignored Escape/outside close requests keep the backdrop open and interactive; application opener remains shielded, editing focus/value remain usable. Entry must not become click-through.                                                                                                                                                                                                                     |
| DLG-M1  | Motion/geometry/layout, derived usability + documented motion | Native exit/reentry remains enabled in normal motion; observe intermediate opacity/transform and actual rectangles. Paper stays within viewport, backdrop covers all viewport edges (0.5 CSS px measurement tolerance), recorder untruncated with max rAF gap 100ms. Expressive overshoot within the viewport is allowed; no monotonic spatial rule. Reduced motion removes interpolation but preserves input. |
| DLG-V1  | Visual, derived usability                                     | View actual open, exit and reopened native frames for unchanged surface, readable title/actions, clipping, scrim layering and focus. No snapshot baseline changes.                                                                                                                                                                                                                                             |

Anatomy/state/input: consumer owns `open`; portal contains sibling backdrop and viewport/paper;
Base UI owns presence, focus and dismissal. Accepted close may retain painted DOM for exit;
rejected close must retain all modal behavior. Geometry uses the actual viewport, not an ancestor.
Cases: basic, keepMounted, nested and veto; normal and reduced motion; existing keyboard/theme/
RTL/accessibility/streaming checks. Boundary explorations: nested closing child and initially closed
keepMounted. Missing official interpolation details are not replaced with baseline assertions;
this is a web hit-testing fix, not a redesign or complete component conformance audit.

## Execution

### Implementation checks

- Open GitHub issues were checked before implementation (Dialog/backdrop/scrim/pointer terms).
  No matching open issue was found. #61/#189 concern focus veto and nested scrims, not this bug;
  their changes are preserved. No unrelated issue is closed by this fix.
- **RED:** all four DLG-103 cases failed against original CSS: paper connected, closed and ending,
  native animation running, but backdrop pointer-events `auto` and opener hit-test false.
  Cases cover standard/expressive motion, Escape immediately after close and Cancel after scrim
  opacity reaches zero. Raw mouse clicks do not use locator actionability or unmount waits.
  The baseline log and traces are retained under ignored `test-results/ui-review/dialog-red*`.
- **GREEN:** all 24 Dialog Chromium browser tests passed against production Next/Storybook with
  one worker and zero retries, including eight new cases. Shared spatial checks passed for recorded
  normal-motion exit/reentry with native interpolation, viewport containment and scrim edge coverage.
  DLG-104 also covers reduced motion and initially/settled closed keepMounted DOM/value retention;
  DLG-105 protects the parent's modality during child exit; DLG-106 protects controlled veto.
- Package build, production Next build, production Storybook build, full lint autofix, formatting
  check, workspace/tooling/NodeNext/Bundler consumer typechecks, package checks (CSS extraction,
  ESM/server boundaries), customization synchronization/drift and UI-contract validation passed.
  All 738 unit tests and all eight UI-contract utility tests passed.
- The review ran `npm exec -- playwright test --config test-results/dialog.playwright.config.ts`
  with an ignored local configuration, not a file in the checkout. It selected every Dialog
  `*.browser.spec.ts` file, one Chromium worker, zero retries, and production Next.js and Storybook
  servers. It used neither source aliases nor motion overrides.
- The implementer inspected the screenshot of the reopened expressive Dialog. The title, body,
  and actions were readable. The dialog was centered over its scrim without visible clipping.
  The independent review below covers intermediate frames.

To use the [standard runner](../../playwright.config.ts) instead, build the package, production
Next.js fixture, Storybook, and Vite fixture. Then run `npm run test:browser -- dialog`.
The standard runner also starts the Vite consumer.

### Test and recorder findings

The initial post-fix checks timed out because the modal hid background and parent elements from
role locators. The same happened after reopening the child. The corrected check captured element
handles before opening, without changing the interaction or waiting for unmount.

Rapid reopening canceled or redirected the native transition. The `finished` promise rejected with
`AbortError`. The helper now checks replacement animations until none are running instead of treating
cancellation as completion. The original assertions still require a closed, connected popup, running
motion, and a reachable target. All 24 cases then passed. Explicit handling of missing samples also
fixed the initial recorder type errors without lowering spatial coverage requirements.

## Independent QA

The independent `ui-qa` reviewer found no blocking component defects. The review recorded its
initial inventory and results in the ignored file
`test-results/ui-review/dialog-backdrop-independent-discovery-2026-12-15.md`.

- Actual raw-click reopening on the same connected paper during native exit, nested parent
  shielding, retained input identity/value, controlled veto and final keyboard focus restoration
  passed. Exploratory coverage included dark/compact/RTL/reduced motion, a hidden parent with
  resize, and emulated touch veto. No new console errors or clipping were observed.
- The reviewer inspected nine matrix images, including standard/expressive enter/open/exit,
  dark RTL retained state, nested dark and touch veto, plus final standard-control native frames.
  This is visual inspection, not screenshot-baseline approval or complete Material/Figma parity.
- Independent spatial constraints passed for viewport-contained paper and every scrim edge.
  Expressive recording: 90 frames, 84 paper samples, 24 intermediate-opacity samples, 70 distinct
  rectangles, maximum rAF gap 96.8ms. Final standard control: 92 frames, 87 paper samples,
  26 intermediate-opacity samples, 72 distinct rectangles, maximum gap 88.9ms; no truncation.
- The original independent standard recording had a 100.9ms cadence gap and remains **UNVERIFIED**
  as motion evidence; it had no geometry violation. An unchanged real-clock control provided the
  adequate standard recording above. Thresholds were not relaxed and the inadequate run is retained.
- Independent diagnostic mistakes (Storybook's hidden first buttons mistaken for the actual
  opener, and role locators for an inert parent) were isolated with real opener handles.
  Focus during active exit remains inside the still-mounted popup until Base UI presence cleanup;
  expecting earlier restoration was an invalid diagnostic assumption, not a component defect.
  Full accepted close restores the opener, and immediate pointer reopening remains usable.

Independent browser: Chromium 156.0.8078.4 on macOS. Independent SSR/RSC/axe, physical touch and
exhaustive native-video review remain **UNVERIFIED**; the implementation's existing production
fixture/axe/package checks are separate evidence. No baseline candidates generated or approved.

## Limits

The full `npm run check`, full bundler matrix, full browser-engine matrix, physical touch devices,
assistive technologies and Figma parity remain **UNVERIFIED**. Scoped passing checks are not a
claim of complete Dialog conformance. No transition/focus/viewport implementation or animation
duration changed; no runtime state/dependency/API was added. No npm publish or merge was performed.
