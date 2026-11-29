# UI QA report — Popover

Original requirements: ../orchestration/original-user-request.md and agent-brief.md. Public Popover only; no fixes, baseline edits or issue publication. Independent reviewer /root/qa_popover. HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; macOS arm64.

## UI Invariant Discovery

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), mechanical timestamps in discovery-timing.json. All six bases and seven categories covered there; implementation/test claims incidentally present in public design doc disclosed there. No existing screenshots/results were viewed before discovery. This report appends observations and amendments without editing that version.

| Revision / timing | IDs | Trigger | Source / decision | Affected rerun |
|---|---|---|---|---|
| v1a, before first library UI; timestamp in discovery-timing.json | PO-V01/M01 | Exact MD3 source-only browser access completed | Token, color-role, shape-scale and motion pages each returned HTTP 200 and loaded relevant headings/content (source-access-control.json). Supports token adaptation; no standalone Popover geometry or amplitude added. | Existing matrix unchanged |
| v1b, before first library UI; timestamp in discovery-timing.json | PO-N03 (integration, hypothesis) | Parent deferred lead about stable container callback with delayed sibling host | Public callback container supports a current HTMLElement; whether it is promised to re-resolve after null is not explicit. Hypothesis: host supplied by stable callback after hydration should be honored on later opening. Discriminate stable vs changed callback identity, inspect ancestry and actual callback log; cannot confirm a specification violation from this hypothesis alone. | Delayed host/control in all engines; any unsupported refresh becomes a proposed improvement or documented API inconsistency only with independent support |
| v1c, before first library UI; timestamp in discovery-timing.json | PO-I03 | Parent deferred WebKit focus/ResizeObserver observations | No accepted conclusion from sibling audits. Measure actual outer opener focus, settled and rapid Escape order; equivalent bare controls and screenshot-free motion/native controls required before attribution. Native macOS Tab preferences remain a platform control. | Nested Dialog/Popover focus, console controls all engines |

## Execution and invariant results

Pending execution. First library UI observation will be mechanically recorded by audit.mts before Storybook navigation.

## Anomalies and investigation beyond assertions

Pending execution; raw outcomes, including fixture/oracle failures, will be retained.

## Component checklist

All fifteen rows are UNVERIFIED until executed. Final table and evidence will be appended.

## Findings and handoff

No baseline candidates generated or approved. Figma parity, physical touch, native screen-reader operation and Linux baseline parity outside available evidence.
