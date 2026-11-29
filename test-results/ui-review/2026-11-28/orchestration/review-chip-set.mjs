import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

applyReviewedFindings('ChipSet', {
  'CS-F01': {
    group: 'native-hidden-styling',
    note: 'All3 nativehidden forwarded toolbar displayflex48px/AX/clickfocus vsbarehiddenDIVnone. Exactdefaultdisplaycascade commonmechanism, no consumer override. Merge shared styling task; no own nativeform/reset API incorrectly imposed.',
  },
  'CS-F02': {
    group: 'inherited-direction-stale',
    extraLabels: ['area: a11y', 'area: styling'],
    note: 'Initialinventoryimmutable; parentlead/amendmentv1.1 before own live controls disclosed. All3 bothancestorchanges visual/nativeorderreactive butArrowwrongwrapAlpha→Delta versusexpectedGamma(skipdisabledBeta); freshstatic/liveexplicitcontrolsPASS. SourceexactsharedmountonlyuseInheritedDirection→DirectionProvider afterUI. Merge establishedhooklifecycle, notseparateChipSetkeyboardtask, no untestedothercallersadded.',
  },
});

const path = 'test-results/ui-review/2026-11-28/catalog/group-overrides.json';
const overrides = JSON.parse(fs.readFileSync(path));
const dir = overrides['inherited-direction-stale'];
dir.component = 'Tabs, TabList, SideSheet, ChipSet';
dir.description += ' Independent ChipSet controls add the same mount-only hook failure in all three engines and both ancestor-direction changes: visual/native order reverses while the next-arrow wraps Alpha to Delta instead of skipping disabled Beta to Gamma. Fresh static inherited and live explicit-dir controls work.';
dir.actual += ' ChipSet independently reproduces Alpha→Delta instead of Gamma after either live change, including disabled-neighbor controls, in all three engines.';
dir.rootCause += ' ChipSet supplies its Base UI DirectionProvider through the same hook and independently reproduces the cached-versus-CSS mismatch.';
dir.expected += ' ChipSet directional focus follows the current visual direction while skipping disabled chips and without selecting them.';
dir.suggestedSolution += ' Preserve ChipSet focus-only arrows and disabled-skip behavior when refreshing its effective direction.';
dir.acceptanceCriteria.push('ChipSet live ancestor changes in both directions move to the correct next enabled chip; fresh/static, explicit-dir and vertical controls stay correct, without selection callbacks.');
dir.evidenceImages.push('test-results/ui-review/2026-11-28/chip-set/artifacts/chromium-live-inherited-rtl.png');
dir.consolidationRationale += ' ChipSet independently establishes the exact shared useInheritedDirection→DirectionProvider lifecycle defect after a dated pre-check amendment and both-direction all-engine native/static/explicit controls. This extends the one evidenced shared-hook task; it does not make source-only claims about other callers.';
fs.writeFileSync(path, `${JSON.stringify(overrides, null, 2)}\n`);
