# Dialog focus and nested scrim verification — 2026-12-12

## Scope and outcome

Fixes [#61](https://github.com/flaut-org/react-md3e/issues/61): an outside mouse press no longer
blurs an editing field before a controlled consumer accepts or rejects the close request.
The vetoed dialog remains open and receives continued typing; accepted dismissal still closes it.

Every nested Dialog now requests its own Base UI backdrop with `forceRender`. Base UI 1.9.0
intentionally suppresses nested backdrops by default; our Material wrapper supplies the scrim
above the parent and below the child. No matching open nested-scrim issue was found. Added
**Nested dialogs** and **Vetoed dismissal** Storybook examples.

No default focus-restoration departure from MUI/ARIA was reproduced. Closing the child restores
its invoker inside the parent; closing the parent restores the outer invoker. The original vague
feedback cannot be uniquely attributed to #61, which concerns focus retention while still open.

Sources and adaptations are recorded in the [Dialog guide](../components/dialog.md#sources-and-verification),
including official Material guidance, the ARIA modal pattern, MUI's default restore-focus policy
and the versioned Base UI backdrop source. Registry requirements **DLG-101** and **DLG-102** link
the new browser regressions to that contract. This branch contains no Snackbar or Tooltip changes.

## Evidence from the implementation review

Before implementation/UI checks, the component owner saved an initial invariant inventory; a
separate UI QA reviewer independently derived and saved another inventory before testing. The
reviewer disclosed prior exposure to reported findings and did not use passing tests as an oracle.

- The original combined review passed 50 Chromium component browser tests, 738 unit tests,
  package/Next/Storybook builds, typechecks, package validation, UI-contract validation and lint.
  These totals describe the earlier combined worktree, not an isolated-branch rerun.
- Independent Chromium 156 and WebKit 27.2 real-input checks passed nested Escape restoration,
  full-viewport scrim coverage/layering, vetoed outside dismissal with continued typing, accepted
  dismissal, dark/compact/RTL/reduced-motion controls and emulated-touch fullscreen nesting.
- State images and native intermediate entry frames were actually viewed. Corrected shared spatial
  constraints passed with maximum rAF gaps 91.1ms/93ms and no truncation. Recorder target mistakes
  were retained as fixture failures, isolated and rerun without weakening component constraints.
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
