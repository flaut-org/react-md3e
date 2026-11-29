import fs from 'node:fs';

const dir = 'test-results/ui-review/2026-11-28/text-field';
const p = (name) => `${dir}/${name}`;
const read = (name) => JSON.parse(fs.readFileSync(p(name)));
const write = (name, value) => fs.writeFileSync(p(name), JSON.stringify(value, null, 2) + '\n');
const at = new Date().toISOString();
const findings = read('findings.json');
const spacing = findings.find((f) => f.id === 'TF-F06');
write('spacing-classification-before-adjudication.json', { savedAt: at, finding: spacing, reason: 'Preserve original confirmed numerical source-deviation classification before explicitly separating measured difference from unresolved intentional web-layout adaptation decision.' });
spacing.title = 'Reconcile documented TextField icon spacing with official MD3 measurements';
spacing.category = 'improvement';
spacing.confidence = 'proposal';
spacing.description += ' Final adjudication:16/12 is explicitly the documented web layout. The numerical divergence is established, but absent a documented platform rationale it is a low-priority reconcile/document decision rather than a functional defect. Measurements compare24px SVG frames with the actual field container border box; the circle paint inside each frame is18px and was not mistaken for the24px anatomy. No exact painted-glyph/Figma claim is made.';
spacing.expected = 'Resolve and document the contract/source difference: either adopt the current official12px icon-frame insets/16px text gaps under the existing CSS adaptation, or retain the explicit16/12 web design with a reasoned platform adaptation. The audit does not invent a functional failure from this spacing choice.';
spacing.actual = 'The documented web layout and all3 engines agree on16px frame insets/12px frame-to-input gaps. Current official geometry states12/16. Actual24px SVG frames and56px field height are correct; paint is smaller inside the SVG. Adaptation/conformance decision remains unresolved.';
spacing.suggestedSolution = 'Review the explicit web contract against the official icon-frame measurements. Document a justified retained adaptation or plan a scoped spacing correction; preserve existing text-input alignment and independently verify any changed prefix/label geometry.';
spacing.acceptanceCriteria = ['Choose and document the official-spacing adoption or retained web adaptation with a concrete rationale.', 'If geometry changes, separately verify icon-frame edge/gap rectangles, icon-free16px insets,56px height and label/prefix behavior.', 'Avoid claiming a new functional defect or exact Figma parity solely from the measured numerical difference.'];
const alert = findings.find((f) => f.id === 'TF-F07');
alert.description += ' Existing aria-describedby association is retained as a positive control. Platform-specific reactions to a description-text mutation may vary and were not tested with physical assistive technology; this issue does not claim that all readers fail to announce the change.';
alert.actual += ' The existing helper ID/aria-describedby association remains unchanged and correct. Platform description-mutation announcement behavior remains UNVERIFIED.';
write('findings.json', findings);

const source = read('source-access-control.json');
source.generatedAt = at;
source.records.find((r) => r.url.endsWith('/specs')).delta = 'Measured numerical source conflict: explicit documented web16px frame insets/12px gaps versus current official icon-specific12/16. TF-F06 is a low-priority reconcile/document proposal; a functional defect is not inferred from the difference.';
source.reconciliation.push({ id: 'TF-SOURCE-ICON-01 final adjudication', result: 'Measured24px SVG frame positions are distinct from18px circle paint. Existing web16/12 layout is explicitly documented; numerical source difference is established but adaptation/conformance resolution remains UNVERIFIED pending rationale or correction. Original measurements/criteria are preserved; no assertion threshold was relaxed.' });
source.delta += ' Final adjudication separates confirmed numeric icon-frame differences from a proposal to reconcile the intentional documented web layout.';
write('source-access-control.json', source);
const summary = read('summary.json');
summary.sourceDeltaControl.iconGeometry = 'Measured source conflict; low/P3 reconcile-document proposal, adaptation decision UNVERIFIED';
summary.findingsCount = findings.length;
summary.confirmedFindingsCount = findings.filter((f) => f.confidence === 'confirmed').length;
summary.proposalFindingsCount = findings.filter((f) => f.confidence === 'proposal').length;
summary.checklist['Visual correctness'].evidence = summary.checklist['Visual correctness'].evidence.replace('TF-F06 icon inset/gap source deviation and TF-F08 focused-error Primary override confirmed by fresh3-engine measurements/viewed images.', 'TF-F08 focused-error Primary override is confirmed by fresh3-engine measurements/viewed images. TF-F06 measured icon-frame source conflict is a low-priority reconcile/document proposal, not a functional failure.');
summary.unverified.push('Official icon12/16 versus explicit documented web16/12 adaptation/conformance decision; current measurements are verified, the design adjudication is not.');
write('summary.json', summary);
fs.appendFileSync(p('report.md'), `
### Final scope/source adjudication — ${at}

TF-F06 classification refined explicitly after reviewing the intentional documented web contract:
the measured16px edge/12px gap differs from current official12/16, but this is a low/P3
reconcile/document proposal (category improvement), not a demonstrated functional bug. Initial
classification retained in spacing-classification-before-adjudication.json and earlier report text.
No measurements, original expectations or thresholds were altered. SVG24px FRAME rectangles are
the comparison primitive, against the container border box; the circles paint18px inside those
frames and were not used as the frame-size oracle. Adaptation/conformance decision remains
UNVERIFIED until a concrete web rationale or scoped change resolves the source conflict.

TF-F07 remains a confirmed missing declared error alert/live semantic contract, with exact public
and official sources. Existing aria-describedby association is preserved. A platform may respond
to description mutations; no claim of universal screen-reader silence is made. Actual AT
announcement behavior remains UNVERIFIED, and no DOM assertion is treated as physical AT evidence.

TF-F08 remains a distinct confirmed visual defect: both outlined and filled invalid fields lose
Error label/border-or-indicator color on actual focus in all3 engines. Paired idle/focus values
and viewed images discriminate this from an intentional focus style; pinned ErrorFocus tokens
select Error. Native disabled-fieldset behavior remains PASS in its actual input/callback/form
scope, with first-legend and explicit-disabled exceptions; wrapper appearance is not a proxy oracle.

Current total8 actionable entries:4 confirmed defects (TF-F01/F05/F07/F08),4 proposals
(TF-F02/F03/F04/F06). This supersedes the earlier5-confirmed/3-proposal count only; evidence is retained.
Finite closure complete. No full-matrix rerun, implementation/test/baseline/GitHub changes.
`);
console.log(JSON.stringify({ findings: findings.length, confirmed: summary.confirmedFindingsCount, proposals: summary.proposalFindingsCount, sourceMetadata: p('source-access-control.json'), nativeMetadata: p('native-contract-control.json') }));
