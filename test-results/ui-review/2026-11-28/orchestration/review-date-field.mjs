import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

const root = 'test-results/ui-review/2026-11-28';
applyReviewedFindings('DateField', {
  'DateField-F01': {
    group: 'date-entry-cancelled-reset',
    note: 'Trusted final-defaultPrevented true/capture andReact all3, nativecancelcontrol also retained, editedUI+ISO restoreddefault whilebareinputretainsedit; normalresetandcontrolledownershippositive. Rootsourceconfirmed DateEntry synchronousresetlistener takesNOevent/check andDateField onResetrestoresdefault. DistinctfromSearch trustedlate-microtaskrace whosecapturecasePASSES andfromnormalnative-reset modeldivergence. FutureRange/Picker ownproofwilljoin exactDateEntrytask.',
  },
  'DateField-P01': {
    group: 'date-entry-unmasked-input',
    extraLabels: ['area: a11y'],
    note: 'ActualChromiumlocale nativepaste dash/dot/space invalid versusacceptedslash/digits andimmediatesectionmask; exactaccessibleMD3guidancepost-entryformat/no-mask/tolerantpunctuation versusexplicitdocumentedwebadaptation. LowP3 optionalAPIproposal, notsurpriseregression/nomeasuredAT-harm. Potentialdatefamilyintegrationonlyafterownactualproof.',
  },
});

const path = `${root}/catalog/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(path));
const current = JSON.parse(fs.readFileSync(`${root}/catalog/consolidated-findings.json`));
const summary = JSON.parse(fs.readFileSync(`${root}/date-field/summary.json`));
const unique = (values) => [...new Set(values)];
const addContext = (group, item) => {
  group.additionalAffectedComponents = unique([...(group.additionalAffectedComponents ?? []), 'DateField']);
  group.additionalInvariantIds = unique([...(group.additionalInvariantIds ?? []), ...item.invariantIds]);
  group.additionalAuditReports = unique([...(group.additionalAuditReports ?? []), `${root}/date-field/report.md`]);
  group.additionalInitialInventories = unique([...(group.additionalInitialInventories ?? []), `${root}/date-field/initial-inventory.md`]);
  group.additionalEvidence = unique([...(group.additionalEvidence ?? []), ...item.rawEvidence]);
  group.additionalSources = [...(group.additionalSources ?? []), {
    url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/date-pickers.md',
    note: 'DateField public TextField/native-input composition and date-entry contract at the audited commit; exact additional presentation controls are Chromium-only.',
  }];
};

const hiddenItem = summary.sharedFindingsOutsideOwner.find((item) => item.canonicalGroup === 'native-hidden-styling');
const hidden = overrides['native-hidden-styling'];
addContext(hidden, hiddenItem);
hidden.additionalCorroborations = [...(hidden.additionalCorroborations ?? []), {
  component: 'DateField',
  description: hiddenItem.supportedPropPath,
  actual: hiddenItem.observation,
  evidence: [...hiddenItem.imagesViewed, ...hiddenItem.rawEvidence],
  reviewNote: 'Chromium-only additional DateField textbox control. Accepted hidden is a native INPUT attribute; the claim is the rendered/focusable textbox, not disappearance of its surrounding wrapper or label. The same TextField display rule is independently evidenced; exact DateField Firefox/WebKit hidden controls were not executed. This is routed composition evidence without another raw finding.',
}];
hidden.consolidationRationale += ' DateField independently corroborates the native textbox branch through its accepted inherited input prop, with Chromium display/actual Tab/click versus bare-hidden control. Surrounding wrapper visibility is expressly outside the claim. Its additional report/inventory/raw/image evidence is retained in the shared index without inventing a raw finding or claiming all-engine DateField presentation coverage.';

const paletteItem = summary.sharedFindingsOutsideOwner.find((item) => item.canonicalGroup === 'field-focused-error-palette');
const palette = overrides['field-focused-error-palette'];
addContext(palette, paletteItem);
palette.title = '[Text fields] Preserve error colors while invalid fields are focused';
palette.description += ' DateField independently corroborates the same TextField focus-selector precedence in targeted Chromium invalid-date controls: settled focused label/outline are primary rgb(101,87,137), blurred error roles rgb(168,54,75), while error metadata and helper remain. Exact DateField presentation checks are Chromium-only, independently from its three-engine reset/core coverage.';
palette.environment.DateField = 'Additional settled invalid-date palette controls Chromium156.0.8078.4 only; exact Firefox/WebKit DateField color scope remains UNVERIFIED.';
palette.evidenceImages.push(`${root}/date-field/amended-DF08-focused-invalid.png`, `${root}/date-field/amended-DF08-blurred-invalid.png`);
palette.consolidationRationale += ' DateField public forwarding reproduces the same extracted TextField selector precedence with a real invalid date and settled focus/blur comparison. Add the composition and exact Chromium scope; no separate date-field palette cause or raw finding is fabricated.';

const prefixItem = summary.sharedFindingsOutsideOwner.find((item) => item.canonicalGroup === 'TextField:TF-F01');
const originalPrefix = current.find((item) => item.group === 'TextField:TF-F01');
const prefix = overrides['TextField:TF-F01'] ?? { primaryKey: 'TextField:TF-F01' };
addContext(prefix, prefixItem);
prefix.description = originalPrefix.description + ' DateField independently adds a settled Chromium composition with its accepted64px text startAdornment,220px RTL parent and enlarged typography. The empty resting label intersects the prefix by28×48px after650ms; the focused floating label is vertically disjoint. This is the same fixed icon-sized leading-offset mechanism, not a transient motion or merely intentional truncation claim. Exact DateField additional presentation is Chromium-only.';
prefix.evidenceImages = unique([...(prefix.evidenceImages ?? originalPrefix.evidence.filter((file) => /\.png$/i.test(file))), `${root}/date-field/narrow-resting-settled.png`, `${root}/date-field/narrow-focused-settled.png`]);
prefix.consolidationRationale = 'DateField independently verifies the same supported arbitrary leading-content versus fixed TextField icon-offset mechanism, after a dated DF13 amendment and settled resting/focused discrimination. Its accepted public InputProps composition and raw/image evidence extend the original TextField task without inventing a separate raw finding; exact DateField additional control is Chromium-only.';
overrides['TextField:TF-F01'] = prefix;

overrides['date-entry-cancelled-reset'] = {
  primaryKey: 'DateField:DateField-F01',
  title: '[Date inputs] Honor cancellation of native form resets',
  additionalSources: [
    { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/date-entry/date-entry.component.tsx', note: 'Shared DateEntry reset listener synchronously calls model reset without receiving/checking the cancelable event.' },
    { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/date-field/date-field.component.tsx', note: 'DateField onReset restores the uncontrolled default.' },
    { url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/date-pickers.md', note: 'Public native reset/default and no-synthetic-change contract.' },
  ],
};
overrides['date-entry-unmasked-input'] = {
  primaryKey: 'DateField:DateField-P01',
  title: '[Date inputs] Offer optional unmasked and delimiter-tolerant entry',
  additionalSources: [{ url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/date-pickers.md', note: 'Explicit intentional native section-mask adaptation; optional post-entry behavior is a proposal, not a regression.' }],
};

fs.writeFileSync(path, `${JSON.stringify(overrides, null, 2)}\n`);
