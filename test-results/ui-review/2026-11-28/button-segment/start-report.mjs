import fs from 'node:fs/promises';
const now=new Date().toISOString();
const body=`# ButtonSegment UI QA report

Task / original requirements: independent catalog audit and backlog; no implementation/test/baseline edits. Original request and controls in ../orchestration/. Assigned scope ONLY ButtonSegment and representative owner integration.
Purpose/public contract: native outlined selection button in SegmentedButton; own icon/label/ref/native attributes/click veto, group-owned selection/form/roving semantics. Baseline MD3 intentionally remains separate from connected Expressive ButtonGroup.
Worktree: /Users/abriginets/react-md3e; HEAD7d51532e4ab8785c9ccca063079a47de7272f435. Shared diagnostics from other auditors present; no product edits by this reviewer.
Reviewer: independent subagent /root/qa_button_segment.

## UI Invariant Discovery — complete before testing
Initial immutable inventory v1: initial-inventory.md, saved2026-11-29T18:48:35.923Z. First library UI observation2026-11-29T18:52:29.429Z (first-ui-check.json). All six bases/seven categories,anatomy/state/input map,counterexamples,finite matrix and spatial envelope are in the inventory. Prior exposure was public docs/types and their test-coverage statement; no component UI, implementation/test bodies or test outcomes/images/traces before inventory. Exact official MD3 pages accessed by reference-probe.mjs before save; pinned AndroidX009564af4f3f92df06e213711cb5327ceabc4e47 fetchedHTTPS200. Source-local/ is local-only full reference payload, no Figma node accessed.

## Inventory amendments (append-only; initial file unchanged)
| Revision/date | Affected IDs | Timing/trigger | Independent source/rationale and correction | Retained original/affected reruns |
|---|---|---|---|---|
| A1 ${now} | BS-V1 | After observation: full-main axe flags intentional red/green forced-colors control buttons and inactive fieldset descendants | Predeclared inactive-controls contrast exemption is independently supported by WCAG1.4.3; intentional forcedcolors auto/none controls are diagnostic controls,not library presentation. Preserve unfiltered failure; inspect native disabled/AX state before filtering disabled contrast and rerun component-only axe. No thresholds changed. | raw/*-axe.json,raw-run.log preserved; targeted component axe and disabled semantics run below. |
| A2 ${now} | BS-L1,BS-M1,BS-N2 | After observation: mobile Chromium innerWidth327 vs clientWidth320 despite viewportmeta;normal select had55.2ms rAF gap;WebKit finalfocusBODY after mouse opener | Do not relax width/cadence/focus requirements. Isolate mobile CSS overflow,record native frames and rerun real-clock motion with original50ms limit;compare explicitly focused WebKit opener against equivalent native semantics to distinguish click-focus platform behavior. | All original failure evidence retained. Affected scope UNVERIFIED pending discriminating checks. |

## Execution and invariant results
Initial run: audit.mjs,actual Chromium156.0.8078.4,Firefox157.0,WebKit27.2; macOSarm64;Node26.13.1/Playwright1.64.1. Firefox uses isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-button-segment. Built Storybook6106,Vite6206 built-package consumer,productionNext3100. Commands use asdf exec and authorized escalated real browsers/loopback. raw-run.log and raw/audit-results.json preserve9 initial failed oracles/checks,including known fixture controls;zero warning/error/pageerror in desktop harness runs.

The remaining results, image-view log, anomaly dispositions and15-row checklist are appended after investigations; no interim PASS inferred for uncovered scope.
`;
await fs.writeFile(new URL('./report.md',import.meta.url),body,{flag:'wx'});
console.log(now);
