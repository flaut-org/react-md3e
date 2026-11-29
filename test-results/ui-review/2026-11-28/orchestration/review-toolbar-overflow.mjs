import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

const root = 'test-results/ui-review/2026-11-28';
applyReviewedFindings('ToolbarOverflow', {
  'TO-F01': {
    group: 'native-hidden-styling',
    note: 'All3 hidden250x48defaultdisplayflex pointeractionpositive vsbarenativehiddenDIVzero; ChrFFactualTabenters, WKTabskipplatformdifferenceexplicitpointerstillactivates. Sameauthor-displaycascade, nofalseall-engineTabclaim. Mergearchitecture nativehidden actualroot, notallToolbar(parenthiddenPASS).',
  },
  'TO-F02': {
    group: 'menu-ancestor-click-duplication',
    extraLabels: ['component: menu'],
    evidenceCaptions: {
      'test-results/ui-review/2026-11-28/toolbar-overflow/event-count-summary.png': 'Diagnostic summary of same-native-event callback logs in three engines; this is a data visualization, not a product screenshot.',
    },
    note: 'Stableaction/nonrerender counts andsameNativeEventidentity/time all3: authoredactiononce whileOverflowroot/ancestor2, barepublicMenuancestor2, sameThemeHostbareReactportal1. CredibleordinaryReactpropagationcontract confirmed; exactsharedrouting/upstreamcauseUnknown. OneMenu+Overflow task, not2issues. Do not merge MSub repeatedhover cancellation policy absentprovencommoncause; actioncallbacksnotduplicated.',
  },
});

const path = `${root}/catalog/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(path));
const guards = overrides['upstream-webkit-focus-guards'];
guards.component = 'Dialog, Popover, Tooltip, MenuSubmenu, NavigationDrawer, Menu, ToolbarOverflow';
guards.description += ' ToolbarOverflow independently adds matching Menu focus-guard comparisons: its unfiltered WebKit scan exposes six unnamed role-button guards, and bare Menu reproduces. Chromium/Firefox instead report aria-hidden-focus on six hidden tabindex0 sentinel spans; settled keyboard exits work. These automatic findings and intentional compatibility mechanisms do not establish harmful AT speech. Actual assistive-technology behavior remains unverified.';
guards.additionalAffectedComponents = [...new Set([...(guards.additionalAffectedComponents ?? []), 'Menu', 'ToolbarOverflow'])];
guards.additionalAuditReports.push(`${root}/toolbar-overflow/report.md`);
guards.additionalInitialInventories.push(`${root}/toolbar-overflow/initial-inventory.md`);
guards.additionalEvidence.push(`${root}/toolbar-overflow/main-results.json`, `${root}/toolbar-overflow/cross-browser-results.json`);
guards.consolidationRationale += ' ToolbarOverflow owner explicitly routes its matching guard branch and bare-Menu comparison without another raw finding. Add the public integration contexts and retain the Chromium/Firefox hidden-sentinel rule distinction; no new confirmed AT defect or upstream harm is inferred.';
fs.writeFileSync(path, `${JSON.stringify(overrides, null, 2)}\n`);
