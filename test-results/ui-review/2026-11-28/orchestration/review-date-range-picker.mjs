import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

const root = 'test-results/ui-review/2026-11-28';
applyReviewedFindings('DateRangePicker', {
  'DRP-F01': {
    group: 'date-entry-cancelled-reset',
    note: 'ValidISOeditcancelresetChromium/WebKit; Firefoxalsochangeseditedrawafterpreventedtrustedreset butunfocusedfillcreatesinvalidsuffix, sodonotclaimvalidISOeditFF. Sameformbareinput/finalflags/noonChangeAccept/normalandcontrolledpositive. ExactDateEntryevent-ignorantresetmechanism actualpublicRangePickerpath, mergeonefamilytaskwithqualifiedengine/edit scope.',
  },
  'DRP-F02': {
    group: 'date-picker-calendar-fit',
    extraLabels: ['area: md3', 'area: a11y', 'area: styling'],
    note: 'ExactNEWRange320/360/390narrowBCR+0.5same-ownerhit/touchcontrols CHROMIUMONLY(readscripts); othercoreenginesnotnewlytargettested. Fullscreen320monthgrid296/day42.28 unique42–43 versus48positive360/390, noRangecircle-overlapclaim. SameactualsharedDatePickerPanel/usePickerMediaheight-onlymodalfit asDatePicker, accountingdifferentgutter/fullscreen sizes. Mergefitpolicy, preserveprimaryspecdeviationcategory/rawRangea11ycategory.',
  },
  'DRP-F03': {
    group: 'menu-late-callback-container',
    note: 'Staticpre-existingcallbackdarkhostpositiveall3; exactdynamiccommittedlatefirst/reopencomparisonCHROMIUMONLY(readfollowup/evidence scripts). Later-siblinginitialrefisvalidlatecasebutnotearlycontrol. Actualmodalancestry/colorssourceDialogcallbackomitsopen, sharedportalresolverexact. Mergeexistingtaskwithoutall3lateclaim; defaultdockedadditionalregressionnotassumedexecuted.',
  },
  'DRP-P01': {
    group: 'date-entry-unmasked-input',
    extraLabels: ['area: a11y'],
    note: 'Mandatorynative-sectionmask actualRangePickerentry/APIversusofficialpostentry/no-mask guidance; optionalunmasked/tolerant mode proposal, notregression/measuredAT-harm. Sameentry-mode design asDateField/DateRangeField; rawmissing-featurecategoryretained whileconsolidatedprimaryimprovementcategorychosen, noextraTaskforclassificationdifference.',
  },
});

const path = `${root}/catalog/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(path));
const current = JSON.parse(fs.readFileSync(`${root}/catalog/consolidated-findings.json`));
const reset = overrides['date-entry-cancelled-reset'];
reset.component = 'DateField, DateRangeField, DatePicker, DateRangePicker';
reset.description += ' DateRangePicker independently confirms valid-edit loss in Chromium/WebKit and cancelled-reset loss of edited raw text in Firefox. The Firefox unfocused-fill composition/selection caveat is retained; no valid-ISO Firefox edit is invented. Its ordinary reset, bare same-form input and controlled-ownership controls discriminate the same event-ignorant DateEntry listener.';
reset.actual += ' DateRangePicker valid April5–10 edits return to February10–15 defaults in Chromium/WebKit; Firefox also loses edited raw text, with its driver-sensitive replacement caveat separately recorded.';
reset.evidenceImages.push(`${root}/date-range-picker/cancelled-reset.png`);
reset.environment = {
  source: '7d51532e4ab8785c9ccca063079a47de7272f435', host: 'macOS arm64, Node26.13.1, Playwright1.64.1',
  DateField: 'Capture/React valid-edit controls in Chromium156.0.8078.4, Firefox157.0, WebKit27.2; native cancellation controls retained per report.',
  DateRangeField: 'Single/multi valid/invalid draft cancellation controls and three-engine confirmation; exact cases in owner report.',
  DatePicker: 'React/native bubble/capture Chromium; native cancellation Firefox/WebKit.',
  DateRangePicker: 'Valid-edit proof Chromium/WebKit; Firefox edited-raw loss with unfocused-fill caveat, not newly asserted valid-ISO edit.',
};
reset.consolidationRationale += ' The fourth independent owner adds DateRangePicker’s own public form adapter, valid-edit Chromium/WebKit proof and explicitly qualified Firefox raw-edit proof. Same shared DateEntry native listener ignores cancellation; one lifecycle fix/task, preserving exact engine and controlled/default scopes.';

const fit = overrides['date-picker-calendar-fit'];
const originalFit = current.find((finding) => finding.group === 'date-picker-calendar-fit');
fit.component = 'DatePicker, DateRangePicker';
fit.description = originalFit.description + ' Independent DateRangePicker compact controls add the same shared fit-policy failure in Chromium: a320px fullscreen surface has a296px month grid and42.28px day cells with42–43px unique hit widths, while360/390px controls retain48px cells. No range-circle overlap is claimed, and this exact added RangePicker width/hit/touch matrix was Chromium-only.';
fit.actual = originalFit.actual + ' The range fullscreen variant differs: at320px its grid is296px and days42.28px;360/390px controls keep48px targets. Actual touch selection works but does not establish the documented target minimum.';
fit.rootCause = 'Both public pickers use DatePickerPanel and usePickerMedia. Modal calendar/gutter capability checks use height only, so available inline width and presentation gutters do not reject a calendar that cannot retain a complete360px month. The single-picker guttered calendar and fullscreen range grid compress to different observed widths; this is one shared presentation-fit policy defect, distinct from optional week-number column allocation.';
fit.environment = {
  source: '7d51532e4ab8785c9ccca063079a47de7272f435', host: 'macOS arm64; built public package; real CSS viewport gates',
  DatePicker: '320×700 default modal compression confirmed Chromium156, Firefox157, WebKit27.2; additional359/360/376 and320×640 controls Chromium.',
  DateRangePicker: 'Exact320/360/390 width and same-owner effective-hit controls Chromium156; actual320px emulated touch; other engines’ range width claims remain UNVERIFIED.',
};
fit.evidenceImages = [`${root}/date-picker/compact-320-targets.png`, `${root}/date-picker/cross-compact-contact.png`, `${root}/date-range-picker/narrow-320-effective-targets.png`, `${root}/date-range-picker/touch-320-narrow-target.png`];
fit.consolidationRationale = 'Independent single/range picker owners measure unrequested settled day-target compression using actual viewport, same-owner hit domains and real input, with roomy/width/short-input fallback controls. Source confirms the exact shared DatePickerPanel→usePickerMedia height-only modal fit decision. One available-size/presentation policy task covers both while preserving their different geometry, target/circle observations and exact engine scopes. Optional standalone week-number allocation has a distinct independent trigger/fix and stays separate.';
fit.acceptanceCriteria = [...originalFit.acceptanceCriteria, 'Range fullscreen320px switches to a usable input fallback when a full month cannot fit;360/390px positive calendar controls keep48px days. Account for actual visible panel count and fullscreen versus guttered presentation.'];

const portal = overrides['menu-late-callback-container'];
portal.component += ', DateRangePicker';
portal.description += ' DateRangePicker independently adds a Chromium committed-ref first/reopen failure versus static dark-host controls; its static-host callback positive is repeated in all three engines. The added late-host failure matrix is Chromium/modal only, not a claim of all-engine/docked repetition.';
portal.rootCause += ' DateRangePicker forwards the accepted callback through that same tested Dialog/DatePickerPanel route.';
portal.evidenceImages.push(`${root}/date-range-picker/container-static-comparison.png`, `${root}/date-range-picker/container-late-comparison.png`);
portal.environment = {
  source: '7d51532e4ab8785c9ccca063079a47de7272f435', host: 'macOS arm64; built public-package consumers',
  primary: 'Independent Menu/FabMenu early/late controls Chromium156, Firefox157, WebKit27.2. Exact additional owner/variant scopes are preserved in linked reports; Popover public timing caveat remains explicit.',
  DatePicker: 'Additional modal early/late first/reopen controls Chromium only; actual Dialog implementation route, no fresh standalone Dialog matrix.',
  DateRangePicker: 'Static-host callback positive in all three engines; committed-late modal first/reopen failure Chromium only.',
};
portal.consolidationRationale += ' DateRangePicker supplies an independently observed actual modal callback route, contrasting committed-late and static hosts. The exact shared resolver omission is source-confirmed. Its static three-engine control and Chromium-only late-host failure are distinguished, without another public-wrapper issue or speculative engine scope.';

const unmasked = overrides['date-entry-unmasked-input'];
unmasked.component = 'DateField, DateRangeField, DateRangePicker';
unmasked.description += ' DateRangePicker independently confirms the same mandatory masked entry path and absence of an alternative public input mode. Its raw record uses missing-feature categorization; the consolidated primary improvement category describes the same optional capability, with no separate ticket or claimed physical screen-reader defect.';
unmasked.consolidationRationale += ' DateRangePicker’s independently exercised entry/API path extends that same optional DateEntry mode design. Retain its raw missing-feature category and the primary improvement classification transparently; do not treat taxonomy as another actionable problem.';

const guards = overrides['upstream-webkit-focus-guards'];
guards.component += ', DateRangePicker';
guards.description += ' DateRangePicker additionally exposes two unnamed WebKit role-button compatibility guards in unfiltered axe/AX; paced native focus wraps pass while physical VoiceOver remains untested. This is matching integration evidence, not another confirmed accessibility defect.';
guards.additionalAffectedComponents.push('DateRangePicker');
guards.additionalAuditReports.push(`${root}/date-range-picker/report.md`);
guards.additionalInitialInventories.push(`${root}/date-range-picker/initial-inventory.md`);
guards.additionalEvidence.push(`${root}/date-range-picker/followup-v1-results.json`, `${root}/date-range-picker/discriminate-v1-results.json`);
guards.consolidationRationale += ' DateRangePicker independently routes its two unfiltered WebKit guards and pinned BaseUI1.9 VoiceOver rationale; actual AT effect remains UNVERIFIED and no raw duplicate finding is created.';

fs.writeFileSync(path, `${JSON.stringify(overrides, null, 2)}\n`);
