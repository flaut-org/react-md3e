# Motion sampling and calendar screenshots in PR #169

The review on 2026-12-03 covered [PR #169](https://github.com/flaut-org/react-md3e/pull/169)
at commit `cb7a2db6c90999af11cb58ff0920502c2ee12ffd`. The
[original CI run](https://github.com/flaut-org/react-md3e/actions/runs/47104007935)
had two independent failures. Both affected the aggregate checks.

## Motion recording

The third Turbopack shard passed 143 of 144 tests. In the right-forwarding autofocus case,
SHS-003 recorded a 52.3 ms gap against the 50 ms limit. The recording showed intermediate travel,
no scrolling of the positioning viewport, and no sampled geometry violation. The gap overlapped
a 124.9 ms PNG capture while another browser worker was active. The evidence established inadequate
sampling under load, not which operation caused the delay.

The main browser configuration now follows Playwright's
[single-worker CI recommendation](https://playwright.dev/docs/ci#workers). The existing eight
bundler/shard jobs still run in parallel, while each CI runner measures motion without competing
browser tests. Local runs retain two workers. The sheet contract file uses default ordering and
builds its Vite fixture once per worker. Every scenario, native PNG capture, spatial bound,
interior-travel check and the 50ms cadence requirement is retained. There are no added retries or
failure-dependent skips. Component code and the shared recorder are unchanged.

A first 144/144 passing local control exposed an invalid isolation approach during log inspection:
current Playwright documentation describes an exclusive lock that pinned 1.64.1 treats as an ordinary
named lock. Its tests still overlapped. That approach was removed; passing tests alone were not
accepted as proof of isolated scheduling. The final configuration is verified separately below.

## Visual references

The Linux UI job passed 29/32 cases. The three failures were DP-005 in both themes and compact
RTL DP-014, corresponding to the calendar sizing fixes already independently reviewed during the
slot migration. Requested 320/335px range calendars now preserve the documented 360px minimum and
48px day targets. The 390px RTL picker uses fullscreen because a 360px calendar and the Dialog's
two 24px gutters cannot fit together. See [the picker contract](../components/date-pickers.md).

Five PNG candidates from the explicit canonical `test:ui:update` command are included for human
review: four constrained range previews and one compact RTL picker. All five originals, candidates
and differences were visually inspected during this investigation. The unchanged 360px reference
and other snapshots are retained. The comparison still allows zero differing pixels at the existing
0.1 per-pixel threshold. Agent inspection and successful comparisons do not approve these references.

The local before/candidate/diff gallery is
`test-results/all-slots/ui-baseline-review/review.html`; downloaded original CI traces, videos,
images and the dated discovery inventory are under `test-results/ci-pr169`.

Human review of the images and diffs was **UNVERIFIED** at the time of this record.
The [baseline review workflow](ui-quality.md#baseline-review) requires an independent human
**Approve** or the PR author's **Comment** as maintainer confirmation on the current head.
Agents must not submit either form of signoff.

## Verification

- **PASS:** rebuilt package and Storybook in the pinned Linux x64 container.
- **PASS:** `npm run test:ui:container -- --grep 'DP-005|DP-014'` (4/4), comparing candidates without
  update flags or changed tolerances.
- **PASS:** `CI=1 npm run test:browser -- --shard=3/4` (144/144, 2.9min), using native macOS arm64
  Chromium, the production fixtures and the final single-worker CI policy. All four sheet contract
  tests passed with their original assertions and PNG captures.
- **PASS:** three independent SHS-003 stability controls using `CI=1` and `--repeat-each=3` (3/3,
  35.7sec). Every control had to pass; configured retries remain zero.
- **PASS:** independent raw-frame review of all 51 sheet recordings (2046 frames). Maximum sampling
  gaps were 43.1ms in the full shard and 45.7ms in the stability controls, both below the unchanged
  50ms bound. Records were complete and monotonic, with no sampled attachment/envelope violation
  or positioning-viewport scroll; normal-motion records retained at least eight interior travel bins.
- **PASS:** `npm run lint:fix`, `npm run format`, full `npm run typecheck` including consumer types,
  and `npm run check:ui-contract` (58 requirements, 8 validator tests).
- **PASS:** independent visual inspection of 17 new native PNGs covering auto-height/default/
  forwarding entry, fixed-height entry/exit, all three interruption anchors and stability controls.
  Two original CI PNGs were also inspected; no additional unexplained anomaly was found. The
  dated inventory, amendments, exact viewed paths and numerical analysis are retained in
  `test-results/ci-pr169/independent-sheet-review.md`.
- **PASS:** final formatting and diff-whitespace checks.

Remote CI for the new changes, human baseline approval and unexecuted platform coverage remain
**UNVERIFIED**. The original run and the prior [slot verification report](../slots/verification.md)
remain historical evidence; the focused comparison does not claim a new full Linux UI run.
