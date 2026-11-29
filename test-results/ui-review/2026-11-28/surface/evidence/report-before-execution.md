# Surface UI QA report

Task: independent catalog audit; original requirements in `../orchestration/original-user-request.md`.
Reviewer: `/root/qa_surface`. Component: Surface only. HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.

## UI Invariant Discovery — complete before testing

Immutable v1: `initial-inventory.md`, saved 2026-11-28T21:01:00Z, before browser checks.
Six bases, seven categories, anatomy/state/input map, counterexamples, tolerances and planned cases are recorded there.
Prior exposure: documentation Verification claims, not used as correctness oracles; details retained in inventory.
First UI check: pending execution.

### Inventory amendments

| Revision / date-time | Affected IDs | Timing / trigger | Source / correction | Rerun |
| --- | --- | --- | --- | --- |
| v1.1 / 2026-11-28T21:07:00Z | SF-06 | Before first browser observation; added native specification support | HTML Living Standard last updated 2026-11-27 https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute accessed: hidden content should not render; CSS authors must preserve that behavior. Expected native hidden criterion unchanged. | Native hidden control in 3 engines. |
| v1.1 / 2026-11-28T21:07:00Z | SF-08 | Before first browser observation; source review prompted counterexample | The explicitly promised 1px border consumes 1px of border-box interior; an absolutely positioned child may legitimately move by that declared border inset. Root/parent geometry must stay fixed; marker relative offsets may vary by 0–1px with border. This bounds source-supported inset, not animation overshoot. | Paired spatial rules declare root x/y/width/height fixed and marker relative x/y in the 1px border range. |

## Execution and invariant results

Pending finite browser audit.
