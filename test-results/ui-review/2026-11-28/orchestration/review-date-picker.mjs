import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

const root = 'test-results/ui-review/2026-11-28';
applyReviewedFindings('DatePicker', {
  'DPK-F01': {
    group: 'date-entry-cancelled-reset',
    note: 'ActualaccepteduncontrolleddefaultValue/name form path UI+ISOresetdespitefinaltrustedprevented; barecomparatorretains. React/nativebubble/captureCHROMIUM; nativecancelFFWK actualconfirmed, nofullphaseengineCartesianclaim. SameDateEntry synchronousevent-ignorantlistener/pickerstate.reset, mergeonefamily task.',
  },
  'DPK-F02': {
    group: 'date-picker-calendar-fit',
    extraLabels: ['area: md3', 'area: a11y', 'area: styling'],
    note: 'OwnpreUIfull360calendar/48target/fallback expectation; all3actual320x700viewport272calendar/day35.42 uniquehit33–38.5 and40circlesoverlap. Chromiumwidth359/360/376andfullscreen320controls. Differentfromstandaloneweek-number42pxtrackcause: wrapperfitpolicyheightonlyletsunrequestedcompression. Footer40BCRallegationCLOSEDbyactual48.5hit/outsideBCRactivation, notbundledfalseissue. NoWCAG24minimumclaim.',
  },
  'DPK-F03': {
    group: 'menu-late-callback-container',
    note: 'TargetedCHROMIUMMODALearlyhostbeforePickerMount dark/insidePASS vsstablelatehostcommittedbeforefirst/reopen light/outsideFAIL; invalidoriginalsamecommitcontrolretainedandcorrected, originalimagepathreuseddisclosednotclaimedretained. RootSOURCEverifiedDialogdirectlyusePortalContainer(container)withoutopen; exactsame resolveromission, DatePickerforwardsacceptedcallback. OtherDatePickerengines/variantsnotnewlyhost-tested. Mergearchitecture portal task; no standaloneDialoghostmatrixclaim.',
  },
});

const path = `${root}/catalog/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(path));
const reset = overrides['date-entry-cancelled-reset'];
reset.component = 'DateField, DateRangeField, DatePicker';
reset.description += ' DatePicker independently confirms the same accepted uncontrolled name/defaultValue form path: all three engines reproduce prevented reset restoring the default. React/native bubble/capture phases are measured in Chromium, with native cancellation controls in Firefox/WebKit; ordinary reset and callback silence remain correct.';
reset.actual += ' DatePicker edited03/10/2024 silently returns to02/28/2024/default ISO while its bare same-form input retains03/10; the final trusted reset is prevented.';
reset.consolidationRationale += ' DatePicker adds its independently exercised public picker-state/DateEntry form path with same-form native comparator and exact phase/engine scope. The exact event-ignorant shared reset listener is source-correlated; no additional per-picker reset Issue.';
reset.evidenceImages.push(`${root}/date-picker/cancelled-reset-after.png`);

const portal = overrides['menu-late-callback-container'];
portal.component = 'Menu, FabMenu, Popover, Search, BottomSheet, SideSheet, MenuSubmenu, NavigationDrawer, Dialog, DatePicker';
portal.description += ' Targeted Chromium modal DatePicker integration independently adds the same callback failure: an earlier dark host is used, a stable host committed before opening stays unused/light on first open and reopen. This path directly renders Dialog with the unchanged accepted callback; source confirms its omitted resolver open argument. The new DatePicker host comparison is Chromium/modal only; it does not claim a fresh standalone Dialog or other-engine host matrix.';
portal.rootCause += ' Dialog also calls usePortalContainer(container) without open; modal DatePicker forwards its accepted container unchanged to that actual tested Dialog path.';
portal.additionalAffectedComponents = [...new Set([...(portal.additionalAffectedComponents ?? []), 'Dialog'])];
portal.additionalSources = [...(portal.additionalSources ?? []), {
  url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/dialog/dialog.component.tsx',
  note: 'Dialog caller omits the resolver open argument; actual modal DatePicker integration supplies independent early/late host evidence. No standalone Dialog matrix is implied.',
}];
portal.evidenceImages.push(`${root}/date-picker/container-early.png`, `${root}/date-picker/container-late.png`);
portal.acceptanceCriteria.push('Modal DatePicker and its Dialog integration honor stable early/late hosts on first open/reopen; run independently scoped Firefox/WebKit and standalone Dialog controls after the common fix rather than treating them as already executed.');
portal.consolidationRationale += ' DatePicker owner independently proves its actual Dialog route with a corrected early-ref/late-committed host comparison. Parent confirms the exact Dialog→usePortalContainer omission, so the shared lifecycle task includes both the public DatePicker consumer and its evidenced Dialog implementation route. Exact new host coverage remains Chromium/modal; no invented raw Dialog finding or direct standalone matrix.';

overrides['date-picker-calendar-fit'] = {
  primaryKey: 'DatePicker:DPK-F02',
  title: '[Date pickers] Preserve full-size calendar targets in compact presentations',
  additionalSources: [
    { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/internal/hooks/use-picker-media.hook.ts', note: 'modalCalendar/modalGutters capability checks use height only; compare available inline width including presentation gutters.' },
    { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/date-picker-panel/date-picker-panel.component.tsx', note: 'Shared picker-panel calendar fit decision; independent source inspection for common mechanism, not a correctness oracle.' },
  ],
};
fs.writeFileSync(path, `${JSON.stringify(overrides, null, 2)}\n`);
