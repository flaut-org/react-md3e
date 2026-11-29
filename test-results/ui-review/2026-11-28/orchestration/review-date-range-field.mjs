import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

const root = 'test-results/ui-review/2026-11-28';
applyReviewedFindings('DateRangeField', {
  'DRF-001': {
    group: 'date-entry-cancelled-reset',
    note: 'Bothsingle/multi publicuncontrolleddefaults losevalid/invaliddraft/raw+ISOontrustedresetcancel; same-formnativecomparatorsretainedit, finalnativeeventtrueprevented+trusted. Capture/native/Reactcontrols and3engineconfirmation retained; originalmicrotasknotfinaloraclecorrectedv3, nohiddenfailure. ExactsameDateEntry noevent/check synchronousresetmechanism asDateField, onecommon task.',
  },
  'DRF-002': {
    group: 'field-focused-error-palette',
    extraLabels: ['area: styling'],
    note: 'TargetedCHROMIUMlightoutlinedreversedrange actualprimaryfocus/errorblur/helpererror withresolvedconsumerreference andpinnedAndroidXErrorFocus tokens. PostobsDRFV2beforefreshv2rerun. ExactTextFieldfocus-selectorprecedence alreadyindependentlyconfirmed; mergeprimarymedium/P2 preservingownrawlow/P2 andnewengine/variantlimits.',
  },
  'DRF-003': {
    group: 'date-entry-unmasked-input',
    extraLabels: ['area: a11y'],
    note: 'SameexplicitsectionmaskAPI/nooptout vsaccessibleMD3postentryformattingrecommendation sourceconflict, actualRangeFieldtyping/nativeframes. LowP3optionalcapability notregression/nomeasuredAT-harm. CombineoneDateEntry mode design task withDateField, preservebothrangeendpoints/formscope.',
  },
  'DRF-004': {
    group: 'field-label-placeholder-focus-overlap',
    extraLabels: ['area: styling'],
    note: 'CleanrealclockChromiumnativeframes repeatbriefglyphoverlap inRangeField ANDpublicTextFieldplaceholderconsumer. ComparatorisPUBLICTextField, NOTbareunadornedHTMLinput. Motionrectsadequatecannotdefineglyphreadabilitypermission/duration, soINVlowP3/notconfirmedbug. Keepseparatesettledwideprefixoverlap andmaskoptionalAPIproposal; needsindependenttemporaldesignoracle.',
  },
});

const path = `${root}/catalog/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(path));
const current = JSON.parse(fs.readFileSync(`${root}/catalog/consolidated-findings.json`));
const reset = overrides['date-entry-cancelled-reset'];
const originalReset = current.find((item) => item.group === 'date-entry-cancelled-reset');
reset.component = 'DateField, DateRangeField';
reset.description = originalReset.description + ' Independent DateRangeField single-input and multi-input consumers reproduce the same DateEntry cancellation failure, including valid and invalid drafts. Three engines confirm the defect; final event references, native same-form inputs, ordinary reset and controlled ownership are retained. Capture/native/React controls are documented per owner rather than an invented complete Cartesian matrix.';
reset.actual = originalReset.actual + ' DateRangeField single/multi layouts restore February29–March10 defaults instead of retaining March1–12 edits; native comparators retain edits and no synthetic range-change callback reports the reset.';
reset.rootCause = 'Shared DateEntry registers a native reset listener without receiving or checking the cancelable event, then synchronously updates raw editing/error state and invokes the consumer onReset. The independently evidenced DateField and DateRangeField adapters consequently restore uncontrolled defaults even when the reset is canceled. This differs from Search’s later trusted-event microtask race and from normal-reset stale-model defects.';
reset.evidenceImages = [`${root}/date-field/reset-discrimination-before.png`, `${root}/date-field/reset-discrimination-after.png`, `${root}/date-range-field/cancel-reset-comparison.png`];
reset.consolidationRationale = 'Independent single-date and single/multi range consumers reproduce ignored native reset cancellation with same-form native controls and final trusted/defaultPrevented references. Both paths traverse the exact DateEntry listener that does not inspect the event. One shared native reset lifecycle task covers them; preserve normal reset, controlled ownership and per-engine executed cancellation scope. Do not merge the distinct Search late-microtask or ordinary native reset/model divergence tasks.';

const palette = overrides['field-focused-error-palette'];
palette.description += ' DateRangeField independently adds a targeted Chromium outlined reversed-range control: focused invalid label/outline remain primary while blurred invalid/helper use the consumer-resolved error role. Its raw low/P2 rating and exact Chromium scope remain in the report; other engines are not claimed newly color-verified.';
palette.environment.DateRangeField = 'Additional exact focused-invalid color control Chromium156.0.8078.4, light outlined reversed range; no new Firefox/WebKit palette claim.';
palette.evidenceImages.push(`${root}/date-range-field/focused-invalid-range-v2.png`, `${root}/date-range-field/blurred-invalid-range-v2.png`);
palette.consolidationRationale += ' DateRangeField own DRF002 independently confirms the same TextField selector precedence through reversed-range validation and a fresh pinned-token/resolved-reference control. Its targeted Chromium/light/outlined coverage and raw low/P2 assessment are explicitly retained under the primary medium/P2 shared task.';

const unmasked = overrides['date-entry-unmasked-input'];
const originalUnmasked = current.find((item) => item.group === 'date-entry-unmasked-input');
unmasked.component = 'DateField, DateRangeField';
unmasked.description = originalUnmasked.description + ' Independent DateRangeField typing and public API review show the same mandatory section-mask/no-opt-out policy for both endpoints. One optional entry-mode design should preserve start/end distinction, invalid draft ownership and ISO range serialization; no measured assistive-technology harm is asserted.';
unmasked.consolidationRationale = 'Both independent field owners identify the same documented mandatory DateEntry section-mask policy versus the accessible official post-entry formatting recommendation. One optional input-mode/tolerant-delimiter design task covers single-date and range fields while retaining their different endpoint and form contracts. This is a proposal, not a declaration that the existing documented workflow regressed.';

overrides['field-label-placeholder-focus-overlap'] = {
  primaryKey: 'DateRangeField:DRF-004',
  title: '[TextField, DateRangeField] Investigate label and entry-hint overlap during focus motion',
  additionalAffectedComponents: ['TextField'],
  rootCause: 'Unknown. An equivalent public TextField placeholder consumer repeats the native-frame effect, suggesting shared label/hint visibility choreography; this is not a bare-HTML comparison and does not establish intendedness or a permitted overlap duration.',
};

fs.writeFileSync(path, `${JSON.stringify(overrides, null, 2)}\n`);
