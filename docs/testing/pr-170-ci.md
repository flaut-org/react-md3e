# Ripple geometry in PR #170

The review on 2026-12-04 covered [PR #170](https://github.com/flaut-org/react-md3e/pull/170)
at commit `8617d172f1732de06fda6bcbd71b43a9d19b7eaf`.
In [CI run 47389027045](https://github.com/flaut-org/react-md3e/actions/runs/47389027045),
the fourth Playwright shard for each bundler failed RIP-001. Both passed the other 150 tests.
Those failures caused the aggregate `check` job to fail. Dependency preparation, package validation,
builds, the other six browser shards, and the separate UI checks passed.

## Cause

The diameter assertion mixed visual and local layout coordinates. In the pinned Noble
container the button's fractional bounding width is `165.578125px`, while its feedback
layer's integer `clientWidth` is `166px`. A pointer `12px` from the visual left edge maps
to `12.030574690950269px` in the layer's layout coordinates. The farthest-corner radius
therefore gives diameter `310.525901850387px`; the old expectation used the fractional
visual width directly and produced `309.7498376336338px`.

The `0.776064216753241px` discrepancy matched both CI failures and the local Linux reproduction.
The reviewer measured pointer coordinates at native `pointerdown` and independently calculated
the distance to all four corners. The resulting diameter matched the rendered disk. The expected
value was wrong, not the component behavior.

CSSOM distinguishes integer layout dimensions from transformed visual rectangles; see
[CSSOM View](https://drafts.csswg.org/cssom-view/#dom-element-clientwidth). The documented
[ripple adaptation](../components/button.md#ripple) retains coordinate normalization for
scaled surfaces as described in [Motion](../motion.md). A changed container environment
exposed an assumption about geometry; these observations do not identify which font or
environment difference caused the fractional width.

## Correction

RIP-001 now expresses the pointer and diameter expectations in the same local layout
space and checks both origin axes. Its existing `<0.5px` precision, animation duration,
blur, growth, hold/release, click-count and stylesheet assertions remain. RIP-003 adds
fixed fractional width/height and nonuniform scaling, independently known layout
dimensions, native bounding-rectangle centers and release cleanup. The fixed geometry
makes the rounding case reproducible independently of platform font metrics.

The correction changed only tests and tooling documentation. It required no changeset and
left the package, workflow, baselines, and retry policy unchanged.

## Evidence

The dated initial inventory, original failing run, exact native measurements, downloaded
CI screenshot/trace and local browser artifacts are under
`test-results/ui-review/pr170-ripple/`. CI failure values were disclosed before discovery;
the inventory records that exposure and the independent contract/CSSOM expectations.

- **PASS:** corrected ripple behavior and reference suites in the pinned Linux x64
  container (12/12, 56.2s), including the new fractional/scaled regression.
- **PASS:** the same 12/12 checks using the production Turbopack artifact downloaded
  from the failing CI run (57.7s), and separately its Webpack artifact (56.5s).
- **PASS:** standard and expressive synchronized reference comparisons with all existing
  thresholds. Nine actual native images were opened and inspected: the original CI
  failure, normal/reduced-motion button crops, and intermediate/held/fading reference
  frames for both schemes. Exact viewed paths and scoped conclusions are in the local
  `test-results/ui-review/pr170-ripple/review.md`.
- **PASS:** `npm run build`, `npm run lint:fix` followed by `npm run format`, full
  `npm run typecheck`, `npm run check:ui-contract` (83 requirements, 8/8 validator tests),
  and `npm run check:package` (1872 packed files). Package validation used a writable
  temporary npm cache because the default cache is outside the sandbox's writable roots.

Full `npm run check`, a new remote CI run, unexecuted browser engines/physical devices
and a fresh complete native motion-cadence audit remain **UNVERIFIED**. This focused
test correction does not establish a new whole-component visual or motion audit.
No baseline candidates were generated or approved. The original local Next build was
restored after checking the two downloaded CI artifacts.
