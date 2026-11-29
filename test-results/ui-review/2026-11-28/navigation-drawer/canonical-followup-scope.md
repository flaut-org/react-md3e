# NavigationDrawer canonical Linux follow-up — scope amendment

Recorded mechanically: 2026-11-29T22:56:12.761Z. Original-owner bounded follow-up, audit/backlog only.
Immutable initial contract: initial-inventory.md (2026-11-29T21:13:22.994Z), retained unchanged.
No new blind discovery is claimed. Parent disclosed that the pinned linux/amd64 Docker UI run
had 30/32 passing cases; ND-001 and ND-002 failed the existing 100ms maximum rAF-gap requirement,
at approximately 253ms and 251ms. Parent also disclosed that baseline SHA values were unchanged.
No canonical JSON, native video, PNG, trace or detailed log has yet been examined by this follow-up.

Scope: inspect only the two retained canonical drawer cases and exact tests/shared utilities;
classify actual geometry, cadence/coverage, native interpolation, recorder adequacy and plausible
measurement/environment mechanisms. Parent owns canonical outputs and consolidation. Write only
NavigationDrawer follow-up diagnostics and own report/summary. No fixes, product/test/threshold/
baseline edits, baseline approvals, suite/build reruns, host-server starts or new Issues.

## Contract reused and discovery bases

- Official sources: original independently accessed live MD3 drawer specs/guidelines/accessibility
  and pinned AndroidX source remain applicable. No source revision or new visual-conformance
  claim is introduced. Exact reference/access metadata remain in initial-inventory.md and
  source-access-control.json; Figma is outside claims.
- Purpose/public contract: modal drawer remains logical-start attached and operable through entry,
  exit and interruption; focus containment/restoration remains separate from spatial sampling.
- Spatial relationships: retain NDQ-06, LTR x in [-width,0], RTL x in
  [viewportWidth-width,viewportWidth], plus attached logical-start edge; nav/panel coupling where
  actual paired geometry exists. Width and viewport use each original case's declared scenario.
  Offscreen outward movement is allowed; inward detachment is not.
- Inputs: examine original trigger/keyboard/pointer interruption and native transitions without
  treating endpoints or successful neighboring assertions as interpolation evidence.
- General quality: unrecorded frames and inadequate timing remain UNVERIFIED. A rAF cadence
  failure is not itself a demonstrated geometry defect. Native video/PNG must actually be viewed;
  screenshot creation and passed assertions are not visual signoff.

Relevant seven categories: geometry and motion (NDQ-06); layout (edge/clipping/scroll relationship);
visual (native intermediate surface poses); state/interaction (original interruption/focus logs);
integration (canonical Chromium under pinned Linux amd64 Docker). The remainder of the existing
component audit is not being rerun or reapproved.

## Predeclared decision criteria and finite checks

Retain 0.5 CSS px spatial tolerance, maximum 100ms rAF gap, finite monotonic timestamps, paired
samples and nontruncation. Require actual intermediate poses for normal motion. No numeric criterion
is relaxed to fit the disclosed failures. Use the shared spatial analysis on original actual rects
and each test's original rules. Missing nav/other pairs remain an evidence limitation.

1. Inventory artifacts and exact invocation/environment/test/source identity; retain original errors.
2. Analyze sample times, missing pairs, truncation, intermediate position coverage, spatial violations,
   ancestor scroll/transform/animations/focus; locate gap intervals relative to entry/exit/input.
3. View original PNGs and useful unaltered native-video frames before/inside/after affected intervals.
   Distinguish video timing limits from rAF data and from true component discontinuities.
4. Inspect screenshot/clock/recorder code and log for contention/emulation/fixture mechanisms.
   Plausible explanations remain hypotheses unless discriminated by evidence.
5. Decide confirmed component defect versus inadequate recording versus unresolved anomaly.
   Request a single bounded unchanged-case control only if the original evidence cannot establish
   an important classification and the control can discriminate the competing explanations.

Existing host-browser evidence remains scoped to its executed macOS/browser matrix. Linux canonical
motion cannot inherit its PASS. This amendment preserves the original inventory and failures and
will be referenced in the appended report and summary.
