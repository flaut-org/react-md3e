# UI QA report

- Original requirements:
- Component purpose and public contract in scope:
- Commit or worktree, including relevant uncommitted changes:
- Reviewer and independent session:

## UI Invariant Discovery

Complete [discovery](ui-quality.md#ui-invariant-discovery-mandatory-before-testing) and save the dated
inventory before testing or reading implementation results. Preserve the initial version. Put observations
in the execution section.

- Initial version, saved path, date, and time:
- First UI check date and time, recorded during execution:
- Prior exposure to implementation claims, results, images, or traces and limits on independence:

For each source, record the exact URL, file, node, or section. Include the revision, date, platform,
access, and any web adaptation. Record gaps and conflicts. Existing implementations, snapshots,
and passing tests do not define correct behavior.

| Discovery basis                 | Sources consulted, expectations, and gaps |
| ------------------------------- | ----------------------------------------- |
| Official specification          |                                           |
| Component purpose               |                                           |
| Public contract                 |                                           |
| Spatial relationships           |                                           |
| Expected user interactions      |                                           |
| General UI quality requirements |                                           |

- Parts, state owners, transitions, and inputs:
- Core tasks, meaningful states, and boundary conditions:
- Supported variations that could invalidate a proposed invariant:

Assess all seven categories. Link specific invariants rather than describing test results.
For each inapplicable category, explain why it does not apply to this component.

| Invariant category | Invariant IDs, NOT APPLICABLE rationale, or unresolved gaps |
| ------------------ | ----------------------------------------------------------- |
| geometry           |                                                             |
| layout             |                                                             |
| motion             |                                                             |
| visual             |                                                             |
| state              |                                                             |
| interaction        |                                                             |
| integration        |                                                             |

### Invariant entry

Repeat this entry for each invariant. Use stable local IDs and link matching
[registry requirements](ui-requirements.json). Open hypotheses cannot establish PASS or confirm a defect.

- Local ID, primary category, related categories, and requirement IDs:
- Scenario, preconditions, affected elements, variants, states, and lifecycle phase:
- Content, viewport, theme, direction, and input:
- Expected bounds, reference geometry, visual criterion, or sequence of events and states:
- Tolerance, rationale, and measurement limits:
- Exceptions, conditions, and supporting source or rationale. Write "none identified" if none apply.
- Source and type. Choose explicit requirement, derived invariant, or open hypothesis.
- Consequence for the user:
- Verification method, planned cases, required evidence, and decision criteria:
- What would make the evidence inadequate:
- Applicable component checklist rows:

### Planned checks

- Scenarios and environments, including at least two boundary or exploratory cases:
- Open questions, source conflicts, and unrelated checks that can proceed:
- For each transition, list invariant IDs, allowed path and overshoot, reference viewport or parent,
  anchored edges, allowed gaps, overlaps, clipping, and coupled movement:

### Inventory amendments

Append each change. Mark criteria added after seeing results as **discovered after observation**.
Preserve the initial requirement and any failure. Justify corrections independently of observed behavior.

| Revision and timestamp | Affected IDs | Before testing or after observation, trigger | Source, rationale, and change | Original failure and checks to rerun |
| ---------------------- | ------------ | -------------------------------------------- | ----------------------------- | ------------------------------------ |

## Execution and invariant results

- Inventory version used for this run:
- Browser and OS versions, viewport, themes, input, and emulation:
- Commands and outcomes, including failures due to incorrect expectations or recorder errors:
- Images opened and inspected with vision tools:
- Source access or environment changes since discovery:

Compare observations with the declared invariants. Use PASS, FAIL, NOT APPLICABLE with a reason,
or UNVERIFIED. Do not infer untested behavior from passing assertions.

| Invariant ID and version | Status | Expected and observed behavior in scope | Method, command, artifacts, and images inspected | Evidence limits and anomaly IDs |
| ------------------------ | ------ | --------------------------------------- | ------------------------------------------------ | ------------------------------- |

For each applicable motion check, record the following:

- Violating frames and timestamps, maximum excursion, and sampled violation interval:
- Maximum frame gap, paired sample coverage, truncation, and intermediate positions:
- Native frames or video inspected and any limits on what the samples establish:

## Anomalies and investigation beyond assertions

Record each unexplained deviation, including one-off observations and anomalies outside passing
assertions. If you find none, list the evidence you examined.

- Anomaly ID and affected invariant IDs or discovery gap:
- Observation, conditions, potential user impact, and raw artifact paths:
- Assertion results and behavior the assertions do not cover:
- Competing explanations and uncertainty. Consider intended behavior, a component defect,
  an incorrect expectation, and fixture or measurement errors:
- Investigation performed, controls, results, and limits:
- Classification and evidence. Distinguish intended behavior, a confirmed defect, and an unconfirmed anomaly:
- Affected claim status, next check, fix, and independent re-verification:

Intended behavior requires a source or rationale and evidence. An unconfirmed anomaly leaves the
affected claim UNVERIFIED. A demonstrated violation remains FAIL even if the root cause is unknown.
If the test or recorder caused the anomaly, document the evidence, retain the original failure,
and rerun the corrected check. The correction alone does not establish PASS.

## Component checklist

Map invariants and anomalies to the [checklist](ui-quality.md#component-checklist). PASS requires
current evidence for the applicable scope. A confirmed violation makes the row FAIL even if other
checks remain UNVERIFIED. Unresolved anomalies prevent PASS. Explain each NOT APPLICABLE result.

| Category               | Status     | Invariant and anomaly IDs, evidence, reasons, and limits |
| ---------------------- | ---------- | -------------------------------------------------------- |
| Functional correctness | UNVERIFIED |                                                          |
| Behavioral correctness | UNVERIFIED |                                                          |
| Visual correctness     | UNVERIFIED |                                                          |
| Motion correctness     | UNVERIFIED |                                                          |
| Layout stability       | UNVERIFIED |                                                          |
| Accessibility          | UNVERIFIED |                                                          |
| Keyboard interaction   | UNVERIFIED |                                                          |
| Touch interaction      | UNVERIFIED |                                                          |
| Responsive behavior    | UNVERIFIED |                                                          |
| Integration            | UNVERIFIED |                                                          |
| Theme compatibility    | UNVERIFIED |                                                          |
| RTL                    | UNVERIFIED |                                                          |
| SSR and hydration      | UNVERIFIED |                                                          |
| RSC compatibility      | UNVERIFIED |                                                          |
| Browser compatibility  | UNVERIFIED |                                                          |

## Findings and handoff

For each confirmed defect, record severity, invariant or requirement IDs, reproduction steps or a
captured transient, expected and actual behavior, user impact, and artifacts. Identify the fix and
the independent re-verification outcome against the retained criteria. List unconfirmed anomalies separately.

- Missing or incorrect test criteria and regression requirements:
- Baseline candidates and human review of images and diffs: UNVERIFIED.
- [Signoff route](ui-quality.md#baseline-review), reviewer, review URL, and matching head commit:
  Label a PR-author **Comment** review as maintainer confirmation, not independent **Approve**.
- Remaining unverified requirements, unresolved anomalies, and consequences for merge or release:
