# UI quality assurance

Use this workflow for component audits and user-facing UI changes. Start with the original requirements
and the [component guide](../components/). The Storybook UI suites complement the production Next.js,
accessibility, HTTP, React Server Component (RSC), bundler, and package checks. Screenshot comparisons
cover Button, DatePicker, and DateRangePicker. Other components also have interaction and motion checks.

## UI Invariant Discovery (mandatory before testing)

Before running any UI check or reading implementation conclusions, test results, screenshots, or traces,
define how you will judge the component. An invariant is a requirement you can disprove under stated
conditions. It can allow wrapping, scrolling, or spring overshoot. A screenshot match,
a token name, or a passing test cannot establish the requirement.

1. Copy the [report template](ui-quality-report.template.md) into `test-results/ui-review/<review>/`.
   Record the date, time, reviewer, worktree, and scope. Disclose any results you have already seen.
2. Derive your own expectations from the six sources below. Map the parts, state owners, inputs,
   transitions, and neighboring components.
3. Write testable invariants for the applicable categories. Plan at least two boundary or exploratory cases.
4. Save the dated inventory before the first UI check. Record missing sources, unresolved criteria,
   and any limits on independence. Do not describe criteria derived after observation as pre-test criteria.

Repeat discovery for each audit or change in scope, even if regression tests exist. To verify a fix,
retain the original inventory and append any changes in scope or sources before rerunning affected checks.

### Derive expectations independently

Consult all six sources. Distinguish a public guarantee from a description of the implementation.

| Source                 | What to establish                                                                                                                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Official specification | Identify applicable parts, variants, states, dimensions, and behavior. Record the URL or node, revision, date, platform, and content you could access. Note web adaptations and inaccessible references, including Figma. |
| Component purpose      | Identify tasks that must remain possible and information that users need to understand. Explain what would prevent completion.                                                                                            |
| Public contract        | Check the original request, public docs, and types for props, defaults, native semantics, events, and controlled and uncontrolled behavior.                                                                               |
| Spatial relationships  | Identify what must align, contain, cover, avoid, or move together. Name the reference viewport or parent, clipping boundaries, layers, and hit regions.                                                                   |
| Expected interactions  | Check how keyboard, pointer, touch, cancellation, repetition, and interruption affect focus, state, events, and related components. Include disabled and unavailable states.                                              |
| General UI quality     | Consider readability, accessibility, perception, reflow, operability, and consistency. Cite standards or justify a derived requirement. Do not invent universal thresholds.                                               |

Walk through successful use, cancellation, errors, and unavailable states. Vary content, space,
theme, direction, and input. For each step, identify what must hold and what may change.
Challenge each invariant with a supported counterexample. For example, a fixed-height rule could
incorrectly prohibit wrapping. Refine the conditions and specify an observation that would disprove
the requirement. Cover each core task and meaningful state, not just the reported defect.

Label each expectation as an **explicit requirement**, a **derived UI invariant**, or an **open hypothesis**.
For a derived invariant, explain the user impact. An open hypothesis cannot establish PASS or a defect.
Record conflicts between sources, versions, and platforms. Follow the original task and documented web
adaptations, but report any conflict with official conformance claims. Identify a source or check that
could resolve the conflict. Leave the affected claims UNVERIFIED and continue unrelated checks.

### Classify and make each invariant testable

Consider all seven categories. Assign one primary category and link related categories as needed.
Explain why any category does not apply to this component.

| Category      | What to check                                                                                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `geometry`    | Dimensions, edges, alignment, containment, spacing, permitted overlap, and hit bounds in a defined coordinate system                                                                   |
| `layout`      | Wrapping, truncation, growth, zoom, enlarged text, reflow, scrolling, clipping, reserved space, and neighboring content                                                                |
| `motion`      | Intermediate positions, continuity, completion, interruption, retargeting, allowed overshoot, and reduced motion                                                                       |
| `visual`      | Typography, readability, color, contrast, shape, elevation, state layers, focus visibility, and distinct states across themes                                                          |
| `state`       | Value ownership, transitions, disabled, read-only, loading and error states, cancellation, persistence, reset, and agreement between visible and exposed state                         |
| `interaction` | Input, event counts and order, native semantics, keyboard paths, focus, dismissal, hit testing, and unintended activation                                                              |
| `integration` | Nested components, portals, constrained or transformed ancestors, scrolling, forms, themes, RTL, localization, browsers, server rendering, hydration, and server and client boundaries |

Record the following for each invariant:

- A stable local ID, category, affected elements, preconditions, variants, and states. Link a
  [registered requirement](ui-requirements.json) only when it matches.
- The expected result, reference geometry, lifecycle phase, or event sequence. Specify viewport, content,
  theme, direction, and input. Justify tolerances and measurement uncertainty before the run.
- Allowed exceptions, their conditions, and supporting sources. Write "none identified" if none apply.
  Never discard an unexpected sample as an exception without evidence.
- The source, location, revision, access, classification, and user impact.
- The scenarios, verification method, required evidence, and criteria for a violation or inadequate evidence.
  Separate endpoint checks from transient and intermediate states.

For example, test whether a [TextField](../components/text-field.md) label avoids the trailing controls
in a narrow RTL layout with enlarged text. Allow documented truncation while checking the accessible
name, text and control rectangles, images, and real activation. The outer width alone cannot reveal overlap.

For a controlled [Button](../components/button.md), keep `selected` unchanged in the consumer.
Activate the button and record events. Both `aria-pressed` and the visible state must still reflect the prop.

### Preserve the initial inventory

Start testing once each applicable expectation has a method and decision criteria, or an explicit gap.
Routine discovery and checks need no separate user approval. Do not derive bounds from the implementation,
snapshots, test defaults, or the developer's explanation.

If observation reveals a missing requirement or a mistaken assumption, append a dated revision.
Mark it **discovered after observation**. Record the trigger, new source or rationale, affected IDs,
and checks to rerun. Independently validate the revised expectation. Retain the original criteria and
failure, explain what was wrong, and rerun affected scenarios. Never change a threshold or add an
exception just to make a result pass.

## Investigate anomalies beyond assertions

Inspect unexpected geometry, clipping, visual discontinuities, unreadable text, inconsistent state or
events, focus changes, console messages, and interference with neighboring components. Investigate even
when assertions pass. If you find no anomaly, record what you examined.

1. Log a local anomaly ID, related invariants or gaps, conditions, raw evidence, and potential user impact.
2. Reproduce the original conditions. Keep evidence of a transient even if it does not recur.
   Compare states, variants, and environments. Check the fixture and recorder.
3. Review sources and predeclared exceptions. Consider intended behavior, a component defect, a wrong
   expectation, and a measurement error.
4. Run a check that distinguishes the explanations. Examples include paired hit tests, focus and event
   tracing, a minimal consumer, and native frames recorded with a real clock.
5. Record results, limits, and what remains unknown. Classify the observation and link the evidence.
   If the cause remains unclear, specify the next check and the affected claims.

| Classification      | Required evidence                                                                                                                                                               | Effect on the claim                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Intended behavior   | An accessible source or an independent UI rationale explains the observation and any applicable exception.                                                                      | May support PASS only for that invariant and tested scope.                                                         |
| Confirmed defect    | A reproduction or captured transient violates an explicit or justified derived invariant. Record expected and actual behavior and the impact. The root cause need not be known. | FAIL, even when assertions pass. Add a regression when feasible and obtain independent verification after the fix. |
| Unconfirmed anomaly | The expectation, evidence, reproducibility, or attribution remains uncertain. Identify which uncertainty matters.                                                               | UNVERIFIED unless a violation is already confirmed. Keep confirmed violations at FAIL.                             |

These classifications do not replace checklist statuses. Retain failed assertions, even if the test
or recorder was wrong. If you identify a measurement error, document the evidence and rerun the check.
Finding a test error does not prove the component correct. An unusual appearance alone does not prove a defect.

## Commands and environments

Use the Node version in [`.tool-versions`](../../.tool-versions). Run `npm ci` at the repository root.
Keep the Playwright version from the lockfile. For screenshot comparisons, use Docker and the Linux x64
container. Do not substitute macOS or Windows screenshots for Linux baselines.

| Command                                                             | Purpose                                                                                          |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `npm run test:ui:container`                                         | Run Linux x64 screenshot comparisons and fast behavior checks.                                   |
| `npm run test:ui:container -- --grep DP-003`                        | Run one requirement, including its intermediate assertions.                                      |
| `npm run test:ui:container -- date-picker --project=chromium-light` | Filter by test file path and Playwright project.                                                 |
| `npm run test:ui:extended:container`                                | Run Chromium, Firefox, and WebKit with normal and reduced motion, plus Chromium touch emulation. |
| `npm run test:ui:mutations:container`                               | Check whether the date picker regressions detect browser-only faults.                            |
| `npm run test:ui:review -- --grep DP-003`                           | Run a local headed browser with one worker, traces, video, and frame attachments.                |
| `npm run check:ui-contract`                                         | Validate the requirement registry and test policy. Run the policy tests.                         |
| `npm exec -- playwright show-report playwright-report/ui`           | Inspect assertions, expected and actual images, and diffs from a fast run.                       |

### Local runs

Prepare the browser and built package before direct or headed runs:

1. Run `npm exec -- playwright install chromium`. For the extended suite, use
   `npm exec -- playwright install chromium firefox webkit` instead.
2. Run `npm run build` followed by `npm run build:storybook`.
3. Run `npm run test:ui` or `npm run test:ui:extended`. For headed review, use `npm run test:ui:review`.
   Direct screenshot comparisons require the matching baseline platform.

Playwright starts and stops the static Storybook server at `127.0.0.1:6106`. Do not run another suite
on that port at the same time. For exploratory work, run `npm run storybook` on port `6006`.
Keep component scenarios and baselines in the owning component's `tests` directory, outside the
published package. Shared helpers live in [the browser test utilities](../../packages/react-md3e/tests/browser/ui-quality/).

The [fast configuration](../../playwright.ui.config.ts) uses `en-US`, UTC, device scale 1, and no retries.
The [extended configuration](../../playwright.ui.extended.config.ts) inherits those defaults.
The [Storybook fixture](../../packages/react-md3e/tests/browser/ui-quality/storybook.ts) sets wall time
to `2024-02-29T12:00:00Z` with `page.clock.setFixedTime`. Native timers, `performance.now`, and
`requestAnimationFrame` continue to run. Provide `today`, `referenceDate`, values, and locale where needed.
A fixed `Date` does not replace `Temporal.Now`. The fixture waits for a visible story and the locally bundled
Roboto fonts. It blocks external HTTP and HTTPS requests and fails on browser errors and warnings.

### Container and mutation checks

The [container runner](../../scripts/ui-quality/run-container.mjs) builds the
[Docker image](../../scripts/ui-quality/Dockerfile) with digest-pinned Node 26.13.1 and Playwright
1.64.1 Noble. It mounts the workspace read-write for builds and diagnostics. A separate volume holds
`node_modules`. The container runs `npm ci`, builds the package and Storybook, then runs the selected suite.
On arm64 hosts, only the extended suite uses native Linux arm64 browsers and a separate dependency volume.
Screenshots and mutation checks stay on `linux/amd64` to match CI. The fixture reports browser, Node, OS,
and architecture details.

Update the pinned Playwright version, matching image, and CI configuration together. Verify the full
matrix before upgrading. Firefox in Playwright 1.65.x reproduced an
[ARIA reflection crash](https://github.com/microsoft/playwright/issues/44135) on native arm64 and
emulated x64. Separating the DP-017 axe scan from DP-007 keyboard and dismissal checks did not reliably
prevent the crash. The pin retains both checks without disabling axe rules or ARIA attributes.

The [mutation runner](../../scripts/ui-quality/mutations.mjs) runs a healthy control and a matching
browser-only fault for each requirement from DP-001 through DP-005. Detection requires a passing control
and failure at the named assertion. Setup failures, missing baselines, and generic timeouts do not count.
Reports and images go to `test-results/ui-mutations/`. Injection leaves the source, build assets,
and baselines unchanged. It reproduces the failure mechanism, not a historical revision.

## Baseline review

Ordinary runs set `updateSnapshots: 'none'`. Missing or mismatched images fail. CI rejects update modes.
The threshold is 0.1 per pixel, with zero differing pixels allowed after that threshold. Static screenshots
finish finite animations and hide the caret. Motion captures leave native animations running with
`animations: 'allow'`. Never raise thresholds, add retries, or skip checks to hide failures.

1. Compare the expected image, actual image, and diff. Correct the implementation if needed.
2. Rerun the relevant functional, motion, and integration checks.
3. To generate candidates, run the explicit update command locally in the canonical container.
   Limit the run to affected tests, for example `npm run test:ui:update -- --grep DP-008`.
4. Inspect every candidate. Submit changed, added, renamed, or deleted images with the reason,
   original requirements, and evidence.
5. Obtain human image and diff review on the current PR head through one of the routes below.
   Agents must never submit either form of signoff on a person's behalf.
6. Rerun comparisons without update flags. Equality shows regression stability, not visual approval.

The [UI baseline approval workflow](../../.github/workflows/ui-baseline-approval.yml) checks PNG changes
under `tests/baselines`, including deletions and renames. The [approval check](../../scripts/ui-quality/baseline-approval.mjs)
accepts either route:

- **Independent review.** A human owner, member, or collaborator other than the PR author submits
  **Approve**. A later dismissal or request for changes by that reviewer invalidates the approval.
- **Maintainer confirmation.** After inspecting all images and diffs, the PR author opens **Files changed**,
  then **Review changes**. Enter only `/approve-ui-baselines` in the summary. Select **Comment**,
  then **Submit review**. GitHub must report `write` or `admin` access, including equivalent base
  permissions for custom roles. The latest submitted author review must meet these conditions.

GitHub [does not allow authors to approve their own PRs](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews).
Both routes bind the [review commit](https://docs.github.com/en/rest/pulls/reviews#create-a-review-for-a-pull-request)
to the current head. Every new push requires fresh signoff. To withdraw maintainer confirmation, remove
the command from the review or submit a later review without it. Drafts, conversation comments, bots,
outdated reviews, and read-only authors cannot supply maintainer confirmation. Report the actual route
from the check log. Maintainer confirmation is not independent approval.

For branch protection, require both **UI baseline approval** and **UI Quality Gate**.
[Review submissions, edits, and dismissals](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request_review)
rerun the read-only approval check, not the browser matrix. GitHub can verify the account, commit, and
[repository permissions](https://docs.github.com/en/rest/collaborators/collaborators#get-repository-permissions-for-a-user).
It cannot establish that a human viewed the images or distinguish an agent using that account.

## Interactive agent workflow

For substantial changes, use an independent [`ui-qa` reviewer](../../.codex/agents/ui-qa.toml) after
implementation. If a [custom agent](https://developers.openai.com/codex/subagents#custom-agents) is
unavailable, use a separate session with the same instructions. The agent inherits the session model,
reasoning effort, and permissions. The no-edit rule does not create a separate read-only sandbox.

1. Give the reviewer the original requirements, worktree identity, source links, and commands before
   sharing the implementation report. The reviewer writes only diagnostics and reports under
   `test-results/ui-review/`, not component code, tests, or baselines.
2. Complete [discovery](#ui-invariant-discovery-mandatory-before-testing). Select related stories and
   requirement IDs. Check whether existing tests cover the invariants and use valid criteria.
3. Run built Storybook in a real browser. Use keyboard, pointer, and touch input as applicable.
   Check the console, focus transfers, repeated interaction, and integration with other components.
4. Open screenshots and intermediate native frames with a vision tool such as `view_image`.
   Record which images you inspected. Check geometry, typography, colors, shapes, spacing, clipping,
   focus rings, hover, press feedback, and motion against accessible sources and web adaptations.
5. [Investigate anomalies](#investigate-anomalies-beyond-assertions), complete the
   [checklist](#component-checklist), and send findings to the implementer.
6. After fixes, rebuild Storybook and obtain independent re-verification. Keep the original inventory
   and justified amendments. Rerun affected checks and explore beyond the reported failure.

Discovery, testing, and investigation also apply to audits without code changes or motion.
A passing test or a captured file does not prove visual quality. If browser or vision tools are missing,
record affected checks as UNVERIFIED. Use the Playwright runner and local image tools, or an already
authorized [Playwright Interactive](https://github.com/openai/skills/blob/main/skills/.curated/playwright-interactive/SKILL.md)
session with persistent `js_repl` handles. Do not change sandbox settings or install the skill automatically.

## Motion and integration utilities

### Motion spatial constraints

Before reading implementation claims or recording motion, define the permitted path for each transition.
Name the reference viewport or parent, required edge coverage, and allowed gaps, overlaps, clipping,
relative offsets, overshoot, and undershoot. Use the component's purpose and accessible specifications.
If they do not prescribe a path, explain the derived web requirement. A transform, endpoint, spring
token, screenshot match, or zero layout shift cannot establish an intermediate path.

Use the [spatial helpers](../../packages/react-md3e/tests/browser/ui-quality/spatial.ts) on recorded
rectangles from the same frame:

| Rule          | Constraint                                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `range`       | Bounds `x`, `y`, `right`, `bottom`, `width`, or `height`. Permit overshoot only where the design allows it.                                                                    |
| `attachment`  | Compares an edge with the viewport or a recorded element. Set `allowOutside: true` to permit outward movement but reject inward detachment. Bound outward travel with `range`. |
| `containment` | Keeps the rectangle within its recorded viewport or parent.                                                                                                                    |
| `gap`         | Measures the distance from the target's end to the other element's start on `x` or `y`. Positive values mean separation and negative values mean overlap.                      |
| `relative`    | Bounds the difference between the same metric on two elements that move together.                                                                                              |

For example, a sheet entering from the left can attach to the left edge with outward travel and
`x` in `[-sheetWidth, 0]`. A right-edge sheet can use `[viewportWidth - sheetWidth, viewportWidth]`.
An elastic indicator may travel beyond its endpoints. Do not apply a global ban on overshoot.

### Record and inspect motion

1. Before input, call [`recordMotion(page, selectors)`](../../packages/react-md3e/tests/browser/ui-quality/motion.ts).
   To exclude idle setup, pass `360` as the frame limit and `'pointerdown'` or `'keydown'` as the fourth
   argument. A one-time capture listener samples before component handlers run. Stopping before that
   event yields no frames. Do not trim post-input stalls.
2. Trigger real input and record the entire transition. Call `stop(testInfo)` to attach the JSON.
   Use `captureFrames` for screenshots with animations enabled. The sequence is not a recording of every
   video frame. Headed review also retains video.
3. Run `expectSpatialConstraints(recording, rules, options)`. Check for truncation, nonmonotonic
   timestamps, insufficient paired samples, and excessive gaps. The defaults are 0.5 CSS px tolerance,
   two samples per rule, and a maximum frame gap of 100 ms. Set any stricter bounds before testing.
   A missing element can leave a frame unpaired. Check coverage over the required interval separately.
4. Inspect native frames and verify intermediate positions for normal motion. Neither two samples nor
   a regular `requestAnimationFrame` cadence proves interpolation. For reduced motion, repeat the same
   geometry and input checks without requiring interpolation.
5. Record the largest excursion, timestamps, and sampled violation interval. Use
   `analyzeSpatialConstraints` for violations by rule, time, value, and excess, sample counts, and
   the maximum frame gap. Samples cannot prove exact continuous duration or exclude sub-frame failures.

The recorder measures viewport and element rectangles, opacity, visibility, transforms, active animations,
focus, scroll offsets, ancestor clipping, and scrollbars. It can track elements mounted after recording
starts. It also records resize and focus events, and layout shifts where supported, including shifts
after input. Compare movement with transforms and scrolling to identify autofocus compensation.
Check rounded masks, shadows, and partial occlusion with native images and hit tests.

If the sample gaps exceed the contract, retain the failure and inspect video. Missing samples leave
motion UNVERIFIED, not proof that the component froze. If a simulated clock disagrees with native
painting, compare a real-clock control before attributing the discrepancy to the component.

For each motion defect, keep a failing regression before the fix. Run the same checks after the fix.
Cover entry, exit, interruption, repetition, both directions, applicable schemes, normal and reduced
motion, and representative dimensions. Independent QA must inspect intermediate frames and explore
additional relationships. Keep baseline approval separate.

### Exercise integration and input

Wait for the expected focus transfer or scroll event before sending the next input. An existing visible
state does not prove a pending event occurred. Measure final geometry after finite animations finish.
Keep separate assertions for the intermediate path.

Use [`expectUsableOverlay`](../../packages/react-md3e/tests/browser/ui-quality/assertions.ts) to check
viewport bounds, visibility, enabled state, and click targeting. Follow it with a real content interaction.
For a nonmodal popup, `interruptOpenClose` checks that native entry is running before pointer interruption.
Dismissal may be instant. Reduced motion does not require an animation. Do not pause, extend, or disable
motion through CSS to make a test pass.

The [`withUiStress` decorator](../../.storybook/ui-stress.decorator.tsx) accepts `parameters.uiQuality`
and URL globals. Use `qaLayout` with `normal`, `narrow`, `short`, `scroll`, or `hidden`. Set `qaEdge` for
a viewport corner, `qaDirection` for direction, and `qaFontScale` for text size.
[QA/DatePicker](../../stories/ui-quality/ui-quality.stories.tsx) includes localized labels, fixed dates,
nested Dialog and Popover examples, and dynamic content. Use `page.setViewportSize` while an overlay
is open. Test enlarged typography separately from viewport size and device scale.

## Component checklist

Map invariant IDs and anomaly findings to each applicable row in the [report template](ui-quality-report.template.md).
Record the project, command, artifacts, and limits. Use only the following statuses:

- PASS requires current evidence for all applicable invariants and no unresolved relevant anomalies.
- FAIL records a confirmed violation, even when other checks remain UNVERIFIED. Preserve those gaps.
- NOT APPLICABLE requires a component-specific reason.
- UNVERIFIED covers missing tools, time, platforms, evidence, or unresolved questions.

| Category               | Evidence                                                                       |
| ---------------------- | ------------------------------------------------------------------------------ |
| Functional correctness | Values, validation, events, controlled and uncontrolled state, forms           |
| Behavioral correctness | Focus transfers, interruption, cancellation, repeated interaction              |
| Visual correctness     | Inspected images, reviewed baseline diffs, accessible references               |
| Motion correctness     | Intermediate native frames, normal and reduced motion, expected trajectory     |
| Layout stability       | Per-frame dimensions, expected movement, clipping, overflow, scrollbars        |
| Accessibility          | Semantics, accessible names, axe results, applicable manual checks             |
| Keyboard interaction   | Tab, arrows, selection, dismissal, focus containment and restoration           |
| Touch interaction      | Emulated touch, clearly distinguished from physical devices and keyboards      |
| Responsive behavior    | Compact, large, and short viewports, orientation, resizing with open overlays  |
| Integration            | Constrained, scrolling, and hidden parents, nested Dialog and Popover          |
| Theme compatibility    | Light and dark modes, applicable brands and motion schemes                     |
| RTL                    | Directional navigation, logical alignment, localized content                   |
| SSR and hydration      | Production Next.js fixture, server HTML, hydration console                     |
| RSC compatibility      | Server and client module boundaries, streaming, package validation             |
| Browser compatibility  | Tested browser and OS versions, with emulation distinguished from real devices |

For each finding, record severity, invariant or requirement ID, reproduction, expected and actual
behavior, and evidence. Keep the original inventory, revisions, per-invariant results, and investigation
history. A single test or screenshot does not establish a checklist-wide PASS.

## Specification traceability

Before substantial changes, add significant requirements to [`ui-requirements.json`](ui-requirements.json).
Use unique IDs, descriptions, sources, categories, methods, exact test file paths, and literal test titles.
Leave registry statuses at UNVERIFIED. The QA reviewer records local IDs, not changes to the registry.
The implementer adds reusable requirements and regression tests. Do not limit discovery to registered
assertions or replace registry categories with the seven discovery categories.

`npm run check:ui-contract` validates registry fields, local source files, linked tests, and test policy.
It checks literal test registrations, not just IDs in source. It cannot establish the validity of a
criterion or whether discovery preceded testing.

The [Playwright reporter](../../packages/react-md3e/tests/browser/ui-quality/spec-reporter.ts) writes
`specification-coverage.json` and `specification-coverage.md` for each invocation. Each collected test
starts UNVERIFIED. A requirement needs passing evidence for every linked test and collected project
instance. Filtered-out tests supply no evidence. Skipped, interrupted, or unstarted tests cannot provide
PASS. A failure persists across retries. Skipped UI tests also fail the reporter's policy. Do not add
`skip`, `only`, `fixme`, or `fail` markers to UI checks. Candidate generation cannot establish visual
comparison PASS. Record manual review and external HTTP and RSC checks separately.

For each of the functional and behavioral categories, divide the number of passing requirements
by all applicable registered requirements. Count FAIL and UNVERIFIED in the denominator.
Exclude only justified NOT APPLICABLE entries. The percentages describe the registry and run scope,
not code coverage, full catalog coverage, visual fidelity, or Figma conformance.

## Web-specific design contracts

The [Android date picker guidance](https://developer.android.com/develop/ui/compose/components/datepickers)
describes the parts and modes. The [date picker guide](../components/date-pickers.md) records the web
adaptations and AndroidX revisions. Report any inaccessible Material pages or Figma nodes. These checks
do not establish full Figma parity.

- DP-001: Native textbox sections advance on numeric entry without typed separators. Deleting a section
  leaves the others intact. Android does not prescribe this DOM structure.
- DP-002: Activating the calendar icon on an empty field must not focus the input even briefly.
  The resting label must keep its geometry throughout opening.
- DP-003: The inert outgoing calendar view uses absolute positioning. The calendar must keep its height
  when year selection switches to a six-row day grid.
- DP-004 and DP-006: Docked overlays escape constrained or hidden ancestors, respect viewport gutters,
  and keep days clickable without grid scrollbars. If the calendar cannot fit, use modal input mode.
- DP-005: The range preview keeps uniform dashes and gaps across adjacent cells on both edges, including
  fractional widths. Check pixel runs and preview snapshots.
- DP-009 and DP-010: Localized controls remain operable with enlarged text, RTL, and nested portals.
  Allow intentional parent scrolling, not clipping of the active popup. Escape dismisses nested overlays in order.
- DP-016: Rapid close and reopen during docked entry must not lose focus, the value, or the current open
  state. Instant dismissal is allowed.

## Profile motion in Chromium

After `npm run build`, run the production benchmark separately from the browser tests:

```sh
REPEATS=3 npm run --silent benchmark:motion -- empty text form list > motion.jsonl
```

Omit the scenario names to include `side`, `drawer`, `slider`, `calendar`, `dialog`, `menu`, and `collapse`.
Each repeat starts a new page. The benchmark uses desktop and touch viewports at 1× and 4× CPU throttling.
The four BottomSheet scenarios run with and without `keepMounted`. Each line records one interaction.

- Times are in milliseconds from pointer or key down. `clickToRAF` starts at click instead.
  `firstDrawAfterStart` is the first Chromium draw after the motion event, not a pixel comparison.
- `intervals` lists the median, 95th percentile and maximum time between frame callbacks.
  `missed` estimates missed 60 Hz intervals. Compare it with Chromium's separate `DroppedFrame` events.
- `total` covers the input and observation window. `travel` starts with the first matching motion event.
  If `motionEnd` is null, the recording cannot establish completion.
  Trace entries pair a count with accumulated duration. `UpdateLayoutTree` includes style recalculation.
  A zero count can mean the browser did not emit that event.
- `commits` records React root commit times. `heap` reports used JavaScript heap in bytes, not graphics memory.

Compare the same browser build and machine under similar load. These measurements are not CI thresholds.

## CI and verification limits

[CI](../../.github/workflows/ci.yml) reuses the package and Storybook builds for **UI visual and interaction checks**.
**UI Quality Gate** requires that job to succeed. The [extended workflow](../../.github/workflows/ui-quality-extended.yml)
runs manually, weekly, and on label, synchronization, or reopening events for PRs with `ui-extended`.
It runs cross-browser, reduced-motion, touch, and mutation checks. Both workflows upload available
diagnostics even after failures. CI retains the UI reports for 14 days.

`npm run check` includes contract validation and the regular browser and bundler checks. Run the
separate UI commands for screenshot comparisons and extended coverage. Keep unexecuted CI jobs, physical
devices, assistive technologies, Figma parity, and untested browsers UNVERIFIED. For the original
tooling results, see the [2026-11-27 verification record](ui-quality-verification.md).
