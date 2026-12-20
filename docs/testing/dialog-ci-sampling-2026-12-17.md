# Dialog CI sampling, 2026-12-17

## Initial inventory v1 (before local browser execution)

Scope: test harness only. No component, CSS, motion timing or public API changes.
The CI log and recorder source were inspected before this inventory; no local UI run has occurred.
Sources: the [Dialog contract](../components/dialog.md#focus-dismissal-scrolling-and-motion),
[DLG-103 discovery](dialog-backdrop-verification-2026-12-15.md), and the
[UI evidence policy](ui-quality.md#motion-and-integration-utilities).
These are explicit repository web contracts; no new official/Figma parity claim is made.

| ID                  | Category / rationale     | Constraint, exceptions and method                                                                                                                                                                                                                                                                                                               |
| ------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CI-D1 / DLG-103     | State, interaction       | Accepted Escape/Cancel releases hit testing during the connected paper's native exit. Raw input reopens the same paper. Check both schemes; no actionability wait for reopening. No exceptions.                                                                                                                                                 |
| CI-D2 / DLG-M1      | Geometry, layout, motion | Throughout exit/reentry the paper remains in the viewport and all scrim edges cover it, tolerance 0.5 CSS px for fractional measurement. Expressive overshoot is allowed within that envelope. Keep the 100ms maximum sample gap, untruncated evidence and intermediate opacity requirements.                                                   |
| CI-D3               | Motion evidence boundary | Start at the actual initiating input, in capture phase before consumer handlers. Include pre-change geometry and every subsequent frame through stop. Pre-input scheduler delay is not component motion. A gap after input must still make evidence inadequate. Verify with real pointer/keyboard input and a deliberate blocking-task control. |
| CI-D4 / DLG-104–106 | State, integration       | Retained input survives normal/reduced reopen; child exit releases parent opener but not application; veto retains editing focus and shielding. Preserve existing regressions.                                                                                                                                                                  |
| CI-D5               | Visual / usability       | Inspect actual CI and local native frames for scrim layering, readable surface/actions and clipping. No baselines updated. Full design conformance is outside this test-only scope.                                                                                                                                                             |

Anatomy: consumer controls open; Base UI owns presence/focus; sibling scrim and viewport/paper
inherit the theme. Recorder is test infrastructure only. Boundary controls: long idle task before
input (must not poison motion cadence), long task after input (must fail cadence). No fake clock,
paused animation, deleted frame or increased threshold is permitted.

## CI evidence and PR comparison

- [Failed job](https://github.com/flaut-org/react-md3e/actions/runs/50145130266/job/154630518242),
  commit `92f1134`: 221 passed, one failure in standard Cancel DLG-103.
- [PR #191](https://github.com/flaut-org/react-md3e/pull/191) added this test and closed-backdrop CSS;
  [#189](https://github.com/flaut-org/react-md3e/pull/189) added nested scrims/focus protection.
  [#190](https://github.com/flaut-org/react-md3e/pull/190) changed ProgressIndicator, not Dialog or recorder.
- Artifact `17158364867` contained 57 frames in `exit-reopen.json`. The only interval above
  100 ms was between frames 0 and 1. It lasted 179.9 ms, from 1092.7 ms to 1272.6 ms.
  Both frames showed opacity 1, the identity transform, and no running animations.
  Animation first appeared at frame 7, at 1367.4 ms. The recording included both exit and reentry.

The trace placed **Cancel** after recorder setup. The cadence assertion correctly rejected the
recording, but it did not establish a Dialog defect. The scheduling cause remained unconfirmed.
The correction starts new recordings at the initiating input. It does not trim the failed recording.

## Verification

- PASS: pinned Node 26.13.1, `npm ci`, package build, production Next/Turbopack and Storybook builds.
- PASS: scoped ESLint, tooling TypeScript, changed-file Prettier, `git diff --check`,
  `npm run check:ui-contract` (164 requirements and eight validator tests).
- PASS: The local command `npm exec -- playwright test --config test-results/dialog-ci.config.ts`
  used a temporary configuration outside the checkout's tracked files. All 24 Dialog tests and
  four recorder controls passed with one Chromium worker and zero retries. Both schemes and both
  close inputs passed the unchanged containment, edge, cadence, and intermediate-opacity checks.
  The run included retention, nesting, veto, RTL, reduced motion, accessibility, and streaming.
- PASS (harness boundary only): real pointer and key input retain pre-handler x=0 and post-handler
  x=100 after a 150ms idle task. A 150ms post-input block still reports sampling inadequate;
  stopping before input returns no evidence. No recorded frames are filtered.
- Viewed the original CI failure image and native trace frames at timestamps
  `1797538174580`, `1797538174679`, `1797538174835`: open, near-transparent exit and
  partial reentry. Surface/actions are readable when open, centered and unclipped; scrim fades
  with exit and returns during entry. This does not establish sub-frame or full visual conformance.
- Local runner setup initially failed before test execution: reporter path relative to the temporary
  config, then an inherited third Vite server without a build. Corrected only the ignored task-local
  config (explicit reporter path, working directory and server array); no production config changed.

UNVERIFIED: full `npm run check`, remote CI rerun, Webpack fixture rerun, other browser engines,
physical touch/AT, complete Figma parity and exhaustive native-frame review. No component changes
or baseline candidates/signoff; no Changeset required for this test-only correction.
