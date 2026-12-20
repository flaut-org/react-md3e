# Dialog focus and nested scrim verification, 2026-12-12

## Scope and outcome

The fix for [#61](https://github.com/flaut-org/react-md3e/issues/61) prevents an outside mouse
press from blurring an editing field before the consumer accepts or rejects the close request.
After a veto, typing continues in the field. Accepted dismissal still closes the dialog.

Base UI 1.9.0 suppresses nested backdrops by default. Each nested Dialog requests a backdrop with
`forceRender` to place a scrim above the parent and below the child. The review found no matching
open issue for nested scrims. The **Nested dialogs** and **Vetoed dismissal** stories cover both cases.

The review did not reproduce a departure from the MUI and ARIA focus restoration rules. Closing
the child restored its invoker inside the parent. Closing the parent restored the outer invoker.
The original feedback could not be attributed to #61 alone. That issue covered focus while open.

Sources and adaptations are recorded in the [Dialog guide](../components/dialog.md#sources-and-verification),
including official Material guidance, the ARIA modal pattern, MUI's default restore-focus policy
and the versioned Base UI backdrop source. Registry requirements **DLG-101** and **DLG-102** link
the browser regressions to that contract. The isolated change did not modify Snackbar or Tooltip.

## Evidence from the implementation review

The implementer saved an initial inventory before implementation and UI checks. An independent
reviewer recorded separate criteria before testing and disclosed prior exposure to findings.
Passing tests did not define the expected behavior.

- The original combined review passed 50 Chromium component browser tests, 738 unit tests,
  package/Next/Storybook builds, typechecks, package validation, UI-contract validation and lint.
  These totals describe the earlier combined worktree, not an isolated-branch rerun.
- Independent Chromium 156 and WebKit 27.2 real-input checks passed nested Escape restoration,
  full-viewport scrim coverage/layering, vetoed outside dismissal with continued typing, accepted
  dismissal, dark/compact/RTL/reduced-motion controls and emulated-touch fullscreen nesting.
- The reviewer inspected state images and native entry frames. The corrected spatial checks passed
  with maximum frame gaps of 91.1 ms and 93 ms and no truncation. The review retained failures
  caused by wrong recorder targets and reran the checks without relaxing component constraints.
- A separate source-only review found no concrete regression in slot-event composition, accepted
  dismissal or closed/keepMounted backdrop lifecycle. It does not replace visual evidence.

Local initial inventories, reproductions, screenshots and measurements remain under ignored
`test-results/ui-review/2026-12-12/dialog` and
`test-results/ui-review/2026-12-12-independent-components`. No visual baselines were generated
or approved.

## Isolated-branch checks

After splitting this change from Snackbar/Tooltip, package, production Next and production
Storybook builds passed. All **16 Dialog Chromium browser tests passed**, including both new
regressions, controlled dismissal, nested focus, custom slots/containers, finalFocus, SSR/streaming
and theme inheritance. Typecheck, scoped ESLint/Prettier, customization drift and UI-contract
validation with its 8 tests also passed.

The ignored task-local browser config initially discovered diagnostic source copies and nested
worktrees, causing module-collection errors before tests ran. Those logs were preserved; excluding
the diagnostic `test-results` tree fixed discovery. No real component tests were disabled or
weakened, and the successful run used zero retries. No component code changed for these errors.

## Limits

Full native exit/interruption motion, Firefox re-verification, physical devices and assistive
technologies, complete Figma parity, and the full `npm run check` remain **UNVERIFIED**.
The separate full cross-browser regression matrix remains **UNVERIFIED**; passing scoped WebKit
controls do not imply every existing browser test ran in that engine. Broader Dialog issues such
as #62/#63/#64/#65/#47 remain outside this change.
