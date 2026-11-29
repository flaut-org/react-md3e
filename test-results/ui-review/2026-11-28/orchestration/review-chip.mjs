import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

applyReviewedFindings('Chip', {
  'CH-QA-001': {
    group: 'native-hidden-styling',
    note: 'All3 active and passive hidden32px roots versus absent bare nativeDIV; actualAXTabmouseSpace exposure/callback. Same default author-display overrides nativehidden cascade mechanism, no consumer CSS. Merge common styling architecture, preserve leaf nativeform/fieldset/reset positive controls.',
  },
  'CH-QA-002': {
    extraLabels: ['area: md3', 'area: a11y'],
    note: 'Exactofficialspec/guideline/accessibility independent48x48 requirement distinguished from suggested88px overall width and WCAG24 minimum. Corrected same-owner0.5px grids exclude neighboring action contamination; actualmouse/touchboundary routing confirms33–34px delete region in short/long/removeonly and24pxshortprimary. Documented compactadaptation retained asMD3deviation, not unknownregression. Distinctfromcalendarweektrack andrailfullrow mechanisms.',
  },
  'CH-QA-003': {
    extraLabels: ['area: a11y'],
    evidence: [
      'test-results/ui-review/2026-11-28/chip/raw/browser-results.json',
      'test-results/ui-review/2026-11-28/chip/raw/chromium-initial-ax.json',
      'test-results/ui-review/2026-11-28/chip/harness-v1.tsx',
    ],
    nonvisualRationale: 'This is a public slot-contract/documentation proposal. The native-button versus full primitive-replacement behavior is recorded in the linked event/AX consumer evidence; a screenshot of the ordinary remove face would not establish the replacement responsibility boundary.',
    note: 'Intentional full interaction primitive replacement, unlike Button/NavigationItem polymorphic adapter. Nativebuttonslot works; simple span does not provide role/keys/disabled, but caller responsibility makes this a lowP3 contract/defensiveproposal, not confirmed supported-input defect. Do not merge with custom-component-nativeButton inference bug. Removed unrelated default-hover PNG from this nonvisual proposal; retain raw consumer/eventAX evidence.',
  },
});
