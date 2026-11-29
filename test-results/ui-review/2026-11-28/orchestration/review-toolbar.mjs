import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

const root = 'test-results/ui-review/2026-11-28';
applyReviewedFindings('Toolbar', {
  'TB-F01': {
    extraLabels: ['area: styling'],
    note: 'All3 actual pairedFAB/root/sentinel normalexpressive peaks82.22vs80reserved andneighbor2.22px; sourceexplicitoutermaximumcrossaxisreservation. OWN100ms cadence max53/15/27 adequate/nativereviewed; standard~0.03/reduced0controls. Allowvisualfreeedgespringovershoot; defectpropagatingtoflowpromise, notglobalovershootban/formalCLS/performance. Keep distinct from sheetedgecoverage and ButtonGroup flexnormalization.',
  },
  'TB-F02': {
    extraLabels: ['area: styling', 'area: a11y'],
    note: 'OriginalpreUIverticalcontainedparent/local-scroll invariants. Supportedabsolute180x160pane fits48target+padding+externalmargins; outer112capped butsurface220client=scrollHeightno scroll, EndfocusThreeoutsideparent/centerhitfalseall3. Sourceexplicitconstrainedverticallocalscrollpromise; ordinary4IconButtonsexcludeButtonlabels/Overflowmechanism. Actualinnergeometryandinputreachability confirmed, notouterBCRonly.',
  },
});

const file = `${root}/catalog/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(file));
const label = overrides['button-constrained-labels'];
const summary = JSON.parse(fs.readFileSync(`${root}/toolbar/summary.json`));
const corroboration = summary.sharedFindingsOutsideOwner.find((finding) => finding.consolidationGroup === 'button-constrained-labels');

label.component = 'Button, SplitButton, PopoverClose, ButtonGroup, ButtonGroupButton, Toolbar';
label.title = '[Buttons] Keep constrained action labels readable in compact layouts and enlarged text';
label.description += ' Independent Toolbar controls additionally reproduce normal-font long-label overlap at a172px row content width: each53.7–56.7px Button contains about89.9–104.1px natural label width. Identical same-width ordinary Buttons in bare flex reproduce; roomy and nonshrinking/local-scroll controls remain readable. This adds a composition trigger and corroboration, not a separately proven Toolbar content-fitting defect.';
label.actual += ' In the normal-font Toolbar control, same-width ordinary Buttons reproduce the overlap exactly; a nonshrinking local-scroll composition reveals the last action without page scrolling.';
label.consolidationRationale += ' The independent Toolbar auditor matched label, width, state and flex context in bare ordinary Button controls in all three engines. The exact same shared centered-nowrap presentation reproduces. Add its integration evidence and public composition to this Button-policy task without creating or inventing another raw finding.';
label.acceptanceCriteria.push('The normal-font narrow Toolbar and matched ordinary Button controls preserve perceivable labels through the reviewed sizing/composition policy; nonshrinking local scroll remains usable without page scrolling.');
label.additionalAffectedComponents = [...new Set([...(label.additionalAffectedComponents ?? []), 'Toolbar'])];
label.additionalInvariantIds = [...new Set([...(label.additionalInvariantIds ?? []), 'TB-L1', 'TB-V1'])];
label.additionalAuditReports = [...new Set([...(label.additionalAuditReports ?? []), `${root}/toolbar/report.md`])];
label.additionalInitialInventories = [...new Set([...(label.additionalInitialInventories ?? []), `${root}/toolbar/initial-inventory.md`])];
label.additionalEvidence = [...new Set([...(label.additionalEvidence ?? []), ...corroboration.evidence.filter((path) => !/\.png$/i.test(path))])];
label.evidenceImages.push(`${root}/toolbar/chromium-v3-same-width.png`);
fs.writeFileSync(file, `${JSON.stringify(overrides, null, 2)}\n`);
