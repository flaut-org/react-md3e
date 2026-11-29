import fs from 'node:fs';

const dir = 'test-results/ui-review/2026-11-28/text-field';
const p = (name) => `${dir}/${name}`;
const read = (name) => JSON.parse(fs.readFileSync(p(name)));
const write = (name, value) => fs.writeFileSync(p(name), JSON.stringify(value, null, 2) + '\n');
const at = new Date().toISOString();
const commit = '7d51532e4ab8785c9ccca063079a47de7272f435';
const doc = `https://github.com/flaut-org/react-md3e/blob/${commit}/docs/components/text-field.md`;
const types = `https://github.com/flaut-org/react-md3e/blob/${commit}/packages/react-md3e/src/components/text-field/text-field.types.ts`;
const specs = 'https://m3.material.io/components/text-fields/specs';
const guidelines = 'https://m3.material.io/components/text-fields/guidelines';
const accessibility = 'https://m3.material.io/components/text-fields/accessibility';
const tokenURL = (variant) => `https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${variant}TextFieldTokens.kt`;
const official = read('official-source-control-raw.json');
const links = read('official-link-control.json');
const native = read('native-contract-control-raw.json');
const delta = read('source-delta-control.json');
const errorFocus = read('error-focus-control.json');
const factsFor = (url) => {
  if (url.endsWith('/overview')) return ['The component has filled and outlined variants.'];
  if (url.endsWith('/specs')) return ['Default field height is56dp; decorative icons are24dp.', 'With icons, side insets are12dp and icon/text gaps16dp.', 'Supporting text begins4dp below the field.'];
  if (url.endsWith('/guidelines')) return ['Prefixes/suffixes are supported anatomy; labels identify the requested input.', 'Limited-length entries should expose a used/total counter.', 'For web long responses, fixed-height scrolling textareas are recommended.', 'Concise fully visible labels are preferred over truncation.'];
  if (url.endsWith('/accessibility')) return ['Error messages are given alert semantics.', 'Keyboard Tab reaches enabled fields; interactive icons need meaningful names.', 'Label/support text associations communicate field purpose and instructions.'];
  return ['Pinned AndroidX token source confirms56dp height and extra-small corner roles.', 'Focused error label and outline/indicator use the Error color role.'];
};
const access = {
  component: 'TextField', generatedAt: at,
  method: 'Real Chromium direct exact article navigation + actual official in-site link clicks with article-specific main-content waits; pinned AndroidX files via direct authorized HTTPS.',
  status: 'AVAILABLE',
  records: official.records.map((r) => ({
    url: r.url, status: r.status, finalURL: r.finalURL, accessdate: r.accessdate,
    revision: r.url.includes('/androidx/') ? '89d9aa6a5b9fc6e4847002be42f3c6891b091c9e' : 'Live official page; no immutable revision exposed',
    articleReady: r.articleChars ? r.errors.length === 0 && r.articleChars > 600 : undefined,
    mainContentCharacters: r.articleChars,
    facts: factsFor(r.url),
    delta: r.url.endsWith('/specs') ? 'New source conflict: generic documented16px insets/12px gaps differ from icon-specific official12/16. TF-F06 confirmed after bounded3-engine remeasurement.' : r.url.endsWith('/guidelines') ? 'Prefix nonoverlap is independently supported; counter proposal has direct official support. Autosize remains optional application ergonomics, not a required missing MD3 web feature. Label ellipsis is an explicit library overflow adaptation preserving operability; full visual parity is not claimed.' : r.url.endsWith('/accessibility') ? 'Newly confirmed missing dynamic error-alert/live semantics TF-F07; real screen-reader announcement remains untested.' : r.url.includes('/androidx/') ? 'Original text-tool cache-miss availability claim superseded. Pinned ErrorFocus role confirms new focused-error CSS color defect TF-F08.' : 'Two-variant anatomy consistent with original scope.',
    limits: ['No Figma parity claim.', 'Web/native adaptations are distinguished; live-page revision differs from immutable AndroidX revision.'],
  })),
  linkedNavigationControl: links.records.map((r) => ({ url: r.url, finalURL: r.finalURL, accessdate: r.accessdate, articleReady: r.articleReady, clickedHref: r.clickedHref })),
  reconciliation: [
    { id: 'TF-01', result: 'Default56px container matches official56dp through existing CSS adaptation; icon-specific inset/gap mismatch is retained separately, not hidden by correct net input offset.' },
    { id: 'TF-02/TF-02a', result: 'Text prefix is official anatomy. Independently confirmed overprinted glyphs remain a defect. Long-label ellipsis is documented web overflow policy; the author is advised to use concise labels; this is not an exact-MD3 truncation PASS.' },
    { id: 'TF-05/TF-06', result: 'Native required/aria-invalid/label references are web-semantic choices; no literal spoken-asterisk requirement is imposed where native required semantics communicate obligation. Error live-role gap remains a separate finding.' },
    { id: 'TF-08/TF-F04', result: 'Fixed-row textarea fulfills a supported web pattern. Optional autosizing is a nice-to-have, not a conformance defect, and current official web guidance favors fixed textarea presentation.' },
    { id: 'TF-SOURCE-ERROR-VISUAL-01', result: 'Newly inspected normal-theme error fields change from Error to Primary on focus despite pinned ErrorFocus tokens;3-engine source-backed violation TF-F08.' },
  ],
  delta: 'Previously unavailable MD3/pinned-token sources are now available. Original inventory/source access history remains unchanged; new facts/criteria are explicitly post-observation amendments. No broad full-matrix rerun.',
  limits: ['Sanitized metadata/paraphrases only; wholesale official-* text/Kotlin files remain local and must not be published.', 'Only bounded new geometry/error/native cases executed; Figma, actual assistive technology and untested original matrices remain UNVERIFIED.'],
};
write('source-access-control.json', access);

const nativeImages = ['chromium', 'firefox', 'webkit'].flatMap((browser) => [`${browser}-native-hidden.png`, `${browser}-native-fieldset-disabled.png`]).map(p);
const sourceImages = ['chromium', 'firefox', 'webkit'].map((browser) => p(`${browser}-source-delta.png`));
const errorImages = ['chromium-error-idle.png', 'chromium-error-focused-outlined.png', 'chromium-error-focused-filled.png', 'firefox-error-focused-outlined.png', 'webkit-error-focused-outlined.png'].map(p);
const nativeControl = {
  component: 'TextField', scope: native.scope, generatedAt: at,
  precontrol: p('native-contract-precontrol.json'), criteriaSavedAt: read('native-contract-precontrol.json').savedAt,
  firstNativeUiCheckAt: native.firstNativeUiCheckAt, finished: native.finished,
  marker: 'TF-NATIVE-20261129-01', sourceHashes: native.hashes,
  invariantIds: ['TF-NATIVE-HIDDEN-01', 'TF-NATIVE-FIELDSET-01'],
  outcomes: native.cases.map((row) => {
    const disabledIds = ['fieldset-input-tf', 'fieldset-input-bare', 'fieldset-textarea-tf', 'fieldset-textarea-bare', 'second-legend-tf', 'second-legend-bare', 'first-legend-explicit-tf', 'first-legend-explicit-bare'];
    return {
      browser: row.browser, version: row.version, markers: [row.initial.marker, row.initial.runtimeMarker],
      hiddenNativeLeaf: { status: 'FAIL', disposition: 'Confirmed TF-F05; decorated root is not the oracle.',
        textFieldInputs: row.initial.fields.filter((f) => ['hidden-input-tf', 'hidden-textarea-tf'].includes(f.id)).map((f) => ({ id: f.id, tag: f.tag, hidden: f.hidden, display: f.display, clientRects: f.clientRects, rootHidden: f.rootHidden })),
        bareReceivers: row.initial.fields.filter((f) => ['hidden-input-bare', 'hidden-textarea-bare'].includes(f.id)).map((f) => ({ id: f.id, tag: f.tag, hidden: f.hidden, display: f.display, clientRects: f.clientRects })),
        actualTabSequence: row.hidden.tabSequence,
        pointerAndKeyboard: row.hidden.pointerAttempts.map((attempt) => ({ id: attempt.id, active: attempt.active, edited: attempt.afterValue !== (attempt.id.includes('textarea') ? 'hidden-textarea-initial' : 'hidden-input-initial'), callbacks: attempt.eventsForTarget.length })),
        bareFocusControls: row.hidden.focusAttempts.filter((attempt) => attempt.id.endsWith('-bare')).map((attempt) => ({ id: attempt.id, activeAfterFocus: attempt.focus.active, callbacks: attempt.eventsForTarget.length })),
        submissionNote: 'Global hidden by itself does not omit successful form values; both hidden bare controls and library controls are present in FormData. No omission requirement is imposed.',
      },
      disabledFieldset: {
        status: 'PASS', scope: 'Actual native leaf interaction/submission semantics only; no claim from data-disabled or appearance.',
        blocked: row.fieldset.pointerKeyboardAttempts.filter((attempt) => disabledIds.includes(attempt.id)).every((attempt) => attempt.effectiveDisabled && attempt.eventsForTarget.length === 0 && attempt.afterValue.endsWith('-initial')),
        disabledFieldsOmittedFromFormData: row.fieldset.disabledOutcome.formData.every(([key]) => !disabledIds.includes(key)),
        firstLegendAllowsEditing: row.fieldset.pointerKeyboardAttempts.filter((attempt) => ['first-legend-tf', 'first-legend-bare'].includes(attempt.id)).every((attempt) => !attempt.effectiveDisabled && attempt.eventsForTarget.length > 0),
        enablingAllowsLibraryAndBareInputTextarea: row.fieldset.enabledOutcome.fields.filter((f) => ['fieldset-input-tf', 'fieldset-input-bare', 'fieldset-textarea-tf', 'fieldset-textarea-bare'].includes(f.id)).every((f) => !f.effectiveDisabled && f.value === 'Enabled-control'),
        explicitDisabledSurvivesEnable: row.fieldset.enabledOutcome.fields.filter((f) => f.id.startsWith('fieldset-explicit')).every((f) => f.effectiveDisabled && f.value === 'fieldset-explicit-initial'),
      },
      pageErrors: row.errors,
    };
  }),
  notApplicable: ['Function-div action-root native activation lead: TextField is a native text-entry contract; no cast/rejected composition exercised.'],
  rawEvidence: [p('native-contract-control-raw.json'), p('native-contract-control.log'), p('native-contract-run.ts'), p('native-contract-20261129.html'), p('native-contract-20261129.tsx')],
  imagesViewed: nativeImages,
  limits: ['Real pointer/keyboard and headless3-engine evidence; no physical touch/AT.', 'Inherited disabled styling parity was not judged from wrapper appearance; ordinary native input task is verified.', 'Other native attributes were not re-audited.'],
};
write('native-contract-control.json', nativeControl);

const findings = read('findings.json');
const environment = 'Original HEAD '+commit+'; macOS27, Playwright1.64.1, Chromium156.0.8078.4/Firefox157.0/WebKit27.2, light default ThemeProvider, no caller input display/color overrides. Fresh immutable marker/hash-controlled fixtures. Native controls tested at1100×900; source geometry1000×800, error focus900×500; reduced motion used to isolate endpoint semantics. Not physical AT/iOS.';

findings.find((f) => f.id === 'TF-F01').sources.push({ url: guidelines, note: 'Actually read loaded official article in Chromium: prefix anatomy and clear visible field labels independently support the non-overprinting expectation. Sanitized access control recorded separately.' });
findings.find((f) => f.id === 'TF-F02').sources.push({ url: guidelines, note: 'Actually read official supporting-text guidance includes a used/limit counter for bounded entries. Still a missing built-in capability proposal, not a regression.' });
const autosize = findings.find((f) => f.id === 'TF-F04');
autosize.description += ' Source closure: current official MD3 web guidance favors fixed-height scrolling textareas for long responses; therefore this remains optional application ergonomics and is not a claimed missing mandatory MD3 feature.';
autosize.sources.push({ url: guidelines, note: 'Loaded official web guidance recommends fixed-height scrolling textarea presentation. Autosizing would be an optional platform adaptation requiring an explicit rationale.' });

findings.push({
  id: 'TF-F05', component: 'TextField', title: 'TextField native input and textarea remain visible and editable with hidden=true', category: 'bug', severity: 'medium', priority: 'P2', confidence: 'confirmed',
  description: 'Ordinary accepted hidden=true reaches the native input/textarea, but default library display:block overrides the browser hidden presentation. In all3 engines the native leaf is visibly rendered, receives Tab/pointer focus, accepts real keyboard edits and fires onChange. Equivalent bare input/textarea hidden=true are display:none, have no rendered rectangles and cannot receive focus/edit callbacks. This is a leaf-level native contract failure; the decorated root remaining visible is not the asserted defect. No consumer display override is involved.',
  steps: ['Render <TextField label="Hidden field" hidden defaultValue="hidden-initial" onChange={log} />; repeat with multiline.', 'Render an equivalent bare native input/textarea with hidden=true next to it, without author display overrides.', 'Observe the actual native receiver; Tab from the preceding button or click the rendered input and type a character.', 'Use native-contract-20261129.html with marker TF-NATIVE-20261129-01; native-contract-run.ts retains3-engine edit/callback/FormData evidence.'],
  expected: 'The accepted hidden attribute preserves ordinary native nonrendered/nonfocusable leaf behavior under default library styles. The surrounding label/helper/decorated root may have a separately documented visibility contract; no zero-size-root requirement is inferred. Hidden values may still submit natively.',
  actual: 'TextField native leaves are hidden=true but display:block with positive rectangles. Tab/pointer typing changes the value and invokes onChange. Bare receivers are display:none and uneditable; successful hidden form values remain submitted in both controls, as native semantics require.', environment, invariantIds: ['TF-NATIVE-HIDDEN-01'],
  sources: [{ url: doc, note: 'Native input attributes are passed to actual control; no hidden-specific override documented.' }, { url: types, note: 'TextFieldProps accepts native InputHTMLAttributes including hidden.' }, { url: 'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute', note: 'Ordinary hidden content is not rendered; intentional CSS overrides are possible but no caller override is present here.' }],
  evidence: [p('chromium-native-hidden.png'), p('firefox-native-hidden.png'), p('webkit-native-hidden.png'), p('native-contract-control.json'), p('native-contract-control-raw.json'), p('native-contract-run.ts'), p('native-contract-20261129.tsx')],
  rootCause: 'textFieldInput styles unconditionally author display:block on the actual input/textarea. That author rule overrides native user-agent hidden display:none; the hidden prop is not missing or misrouted.',
  suggestedSolution: 'Make the default native input/textarea presentation respect ordinary hidden state, preserving documented prop routing. Define any whole-decorated-field visibility behavior separately rather than silently treating an input attribute as a root promise.',
  acceptanceCriteria: ['Default hidden=true input and textarea leaves are not painted, hit-testable, tabbable or editable; equivalent bare native controls agree.', 'hidden=false restores the ordinary native control presentation.', 'Global hidden alone does not incorrectly remove successful values from FormData; disabled/first-legend semantics remain intact.', 'No caller CSS override is needed.'],
  regressionRecommendations: ['Add actual native receiver controls, real Tab/pointer/keyboard, event counts and FormData assertions in3 engines.', 'Keep leaf and wrapper visibility expectations distinct; include default styles and deliberately overridden styles as separate cases.'], affectedComponents: ['TextField'],
});
findings.push({
  id: 'TF-F06', component: 'TextField', title: 'TextField icon insets and text gaps differ from official MD3 measurements', category: 'specification deviation', severity: 'low', priority: 'P3', confidence: 'confirmed',
  description: 'Fresh default filled/outlined fields with24px decorative leading/trailing icons measure16px from container edge to icon and12px from icon to input in all3 engines. Current official MD3 measurement tables specify12dp icon-side padding and16dp icon/text spacing. The net text offset happens to match, which can hide the4px icon-position mismatch. The repository states generic16px insets but supplies no icon-specific adaptation rationale; this finding preserves that source conflict rather than silently redefining the original web-contract oracle.',
  steps: ['Render default filled and outlined TextField with24px decorative SVG startAdornment and endAdornment; no custom CSS.', 'Measure actual container, SVG and native input rectangles.', 'Compare icon-specific official TextField measurement table against source-delta-control.json and viewed source-delta screenshots.'],
  expected: 'For default MD3 icon anatomy, use12px icon-side insets and16px icon/text gaps under the existing dp→CSSpx web adaptation, or document an explicit justified platform deviation before claiming those measurements conform.',
  actual: 'Both variants in Chromium/Firefox/WebKit use16px edge insets and12px gaps;24px icons and56px field height are correct in the measured fixture.', environment, invariantIds: ['TF-SOURCE-ICON-01'],
  sources: [{ url: specs, note: 'Loaded actual official measurement sections for both variants, not just the JS shell.' }, { url: doc, note: 'Public appearance notes state generic16px insets; the conflict is retained, no explicit icon-spacing adaptation rationale found.' }],
  evidence: [p('chromium-source-delta.png'), p('firefox-source-delta.png'), p('webkit-source-delta.png'), p('source-delta-control.json'), p('source-access-control.json'), p('source-delta-20261129.tsx')],
  rootCause: 'textFieldContainer uses fixed paddingInline16 and gap12 for icon and icon-free fields alike. Actual measured icon position differs while total52px input offset remains unchanged.',
  suggestedSolution: 'Apply icon-aware MD3 spacing or deliberately document and justify a web adaptation. Keep text-prefix intrinsic-width layout and label motion independent of a blanket icon offset.',
  acceptanceCriteria: ['Default leading/trailing24px icon measurements match the chosen documented12/16 contract in both variants within1CSSpx rounding.', 'Icon-free16px insets and56px default field height remain correct.', 'Review prefix-label, narrow, RTL and enlarged typography behavior after spacing changes.'],
  regressionRecommendations: ['Assert icon edge and icon/text gaps separately; equal total input offset is insufficient.', 'Retain viewed fresh3-engine geometry evidence and link the exact official measurement section.'], affectedComponents: ['TextField'],
});
findings.push({
  id: 'TF-F07', component: 'TextField', title: 'Dynamic TextField error helper lacks alert or live-region semantics', category: 'accessibility', severity: 'medium', priority: 'P2', confidence: 'confirmed',
  description: 'When application validation sets error=true and replaces helperText while the input retains focus, the new error message remains an ordinary paragraph without role=alert, aria-live or a live ancestor. aria-invalid=true and aria-describedby are correctly present, but do not themselves expose a live error notification. This violates the documented error-role claim and explicit MD3 error-alert guidance. The finding establishes the DOM-semantic gap; actual screen-reader silence is not claimed without AT testing.',
  steps: ['Render a TextField with supporting text and consumer-controlled error/helperText.', 'Focus the input and trigger external validation without moving focus; source-delta fixture uses a native button with mousedown focus prevention.', 'Inspect the changed helper paragraph and ancestors, input aria-invalid and describedBy; compare the same-page native role=alert reference.', 'Use source-delta-20261129.html/source-delta-run.ts in3 engines.'],
  expected: 'Dynamically exposed validation errors use alert/live semantics or a documented equivalent notification mechanism, while preserving label/helper associations and application ownership of validation timing.',
  actual: 'Input remains focused and invalid, helper text changes, but helper role/aria-live/live ancestor are null in all3 engines. No equivalent notification mechanism is present in the component; the native alert reference remains correctly marked.', environment, invariantIds: ['TF-SOURCE-ERROR-01'],
  sources: [{ url: accessibility, note: 'Actually read official TextField error-message alert-role guidance.' }, { url: doc, note: 'helperText/error public contract claims error roles and aria-invalid.' }, { url: 'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html', note: 'Status/error changes without context changes need programmatically exposed notification semantics; physical AT evidence is still required for specific announcement claims.' }],
  evidence: [p('chromium-source-delta.png'), p('source-delta-control.json'), p('source-delta-20261129.tsx'), p('source-access-control.json')],
  rootCause: 'TextField renders helperText as an unconditional plain p element regardless of error; error is applied only to styling and input aria-invalid.',
  suggestedSolution: 'Provide an intentional dynamic validation announcement policy, such as error helper alert/live semantics with suitable transition behavior, avoiding noisy initial/every-keystroke announcements. If ownership is delegated, document and expose a supported caller mechanism and correct the current error-role claim.',
  acceptanceCriteria: ['A newly set external error exposes the chosen alert/live notification path without moving field focus.', 'Name/description/invalid semantics remain correct and supporting text is replaced rather than unnecessarily appended.', 'Manual supported screen-reader checks confirm useful announcements without duplicates; initial errors and cleared errors have documented behavior.'],
  regressionRecommendations: ['Add DOM semantic regression for focused dynamic validation and a manual AT matrix; aria-invalid alone must not earn live-announcement PASS.', 'Cover initial error, dynamic error, helper-only changes and error clear separately.'], affectedComponents: ['TextField'],
});
findings.push({
  id: 'TF-F08', component: 'TextField', title: 'Focusing an invalid TextField replaces error outline and label colors with primary', category: 'visual defect', severity: 'medium', priority: 'P2', confidence: 'confirmed',
  description: 'An error=true TextField correctly uses Error coloring at rest, but focusing it changes the label and outlined border or filled active indicator to Primary, while the helper stays Error and aria-invalid remains true. This is visible in both variants and all3 engines. Pinned AndroidX ErrorFocus tokens and official error-state guidance require the focused error presentation to retain Error roles. The earlier aria-invalid-only assertions missed this visual state combination.',
  steps: ['Render outlined and filled TextField with error=true, a populated value and an error helper.', 'Observe the error label/border/indicator while unfocused.', 'Focus each native input through a real click; compare the label and outline/indicator with the unchanged error helper.', 'Use immutable error-focus-20261129.html with marker TF-ERROR-FOCUS-20261129-01 and error-focus-run.ts; raw resolved colors are in error-focus-control.json.'],
  expected: 'Focused error label and outlined border/filled active indicator retain the Error color role; the consumer-selected error state must not be visually downgraded by focus.',
  actual: 'At rest label/outline/indicator match helper Error rgb(168,54,75). When focused, label and outlined border/filled indicator become Primary rgb(101,87,137), while helper remains Error and aria-invalid=true. Each engine reproduces the same state difference.', environment, invariantIds: ['TF-04', 'TF-SOURCE-ERROR-VISUAL-01'],
  sources: [{ url: specs, note: 'Loaded actual official focused error-state sections for both variants.' }, { url: tokenURL('Outlined'), note: 'Pinned ErrorFocusLabelColor and ErrorFocusOutlineColor reference Error.' }, { url: tokenURL('Filled'), note: 'Pinned ErrorFocusLabelColor and ErrorFocusActiveIndicatorColor reference Error.' }, { url: doc, note: 'Error applies error foreground/outline roles in public appearance contract.' }],
  evidence: [p('chromium-error-idle.png'), p('chromium-error-focused-outlined.png'), p('chromium-error-focused-filled.png'), p('firefox-error-focused-outlined.png'), p('webkit-error-focused-outlined.png'), p('error-focus-control.json'), p('error-focus-20261129.tsx'), p('source-access-control.json')],
  rootCause: 'Focus selectors using :has([data-md3-field-input]:focus) have higher specificity than the data-error selectors for shared label/outline variables. Filled focus selectors likewise override filled error indicator variables.',
  suggestedSolution: 'Give the error+focus state intentional precedence for label and border/active-indicator roles while preserving focus thickness and caret semantics; retain reduced-motion/forced-colors adaptations.',
  acceptanceCriteria: ['In default light/dark themes, both variants retain resolved Error label and border/indicator colors for focused error=true state.', 'error=false focused fields retain the intended Primary presentation.', 'Error set/clear while focused, blur/refocus and hover combinations preserve correct state precedence.'],
  regressionRecommendations: ['Check resolved colors and viewed error idle/focus images, not only aria-invalid or raw CSS variable names.', 'Exercise both variants in3 engines and dynamic error transitions; include normal/reduced and forced-colors where applicable after a fix.'], affectedComponents: ['TextField'],
});
write('findings.json', findings);

const summary = read('summary.json');
summary.findingsCount = findings.length;
summary.sourceAccessControl = { status: 'AVAILABLE', artifact: p('source-access-control.json'), directArticleReads: 4, realArticleLinkClicks: 3, pinnedTokenHTTP200: 2, limits: 'Full source snapshots remain local only; no Figma parity inferred.' };
summary.nativeContractControl = { artifact: p('native-contract-control.json'), hidden: 'FAIL', disabledFieldsetNativeSemantics: 'PASS', actionRootPolymorphism: 'NOT APPLICABLE', firstNativeUiCheckAt: native.firstNativeUiCheckAt };
summary.sourceDeltaControl = { artifact: p('source-delta-control.json'), iconGeometry: 'FAIL', dynamicErrorAlertSemantics: 'FAIL', errorFocusColor: 'FAIL', errorFocusArtifact: p('error-focus-control.json') };
summary.checklist['Functional correctness'] = { status: 'FAIL', evidence: 'Original90 baseline checks remain valid in their scope. TF-F05: actual hidden native input/textarea leaves still accept pointer/keyboard edits and callbacks in3 engines. Disabled-fieldset/first-legend/explicit-disabled/enabling/FormData controls match bare native receivers.' };
summary.checklist['Behavioral correctness'] = { status: 'FAIL', evidence: 'TF-F05: hidden leaves remain operable; original visible-field and motion behavior checks retained. No defect inferred from decorated root visibility.' };
summary.checklist['Visual correctness'].evidence += ' TF-F06 icon inset/gap source deviation and TF-F08 focused-error Primary override confirmed by fresh3-engine measurements/viewed images.';
summary.checklist['Accessibility'] = { status: 'FAIL', evidence: 'TF-F07: focused dynamic error helper lacks specified alert/live semantics; TF-F05 hidden leaves enter focus/edit paths. Original axe scans remain clean but do not cover these contracts. Physical AT announcements remain UNVERIFIED.' };
summary.checklist['Keyboard interaction'] = { status: 'FAIL', evidence: 'TF-F05 hidden TextField input/textarea enter actual Tab sequence and accept typing; bare hidden receivers do not. Disabled-fieldset cases correctly reject editing and are omitted from submission, with first-legend exception respected.' };
summary.checklist['Touch interaction'] = { status: 'UNVERIFIED', evidence: 'Original visible-field Chromium touch-emulation checks remain PASS for their scope; new hidden/native cases were pointer/keyboard only, physical touch not executed.' };
summary.checklist['Integration'] = { status: 'FAIL', evidence: 'TF-F05 accepted hidden native leaf semantics differ from bare receivers under default library styles. Native disabled-fieldset interaction/submission/first-legend controls PASS in3 engines. Other original hidden/scroll/transformed-parent/ref/streaming limits remain UNVERIFIED.' };
summary.checklist['Theme compatibility'] = { status: 'FAIL', evidence: 'TF-F08 default light-theme focused-error label and border/indicator lose Error role to Primary in both variants/all3 engines. Prior light/dark/forest imagery retained; exhaustive custom themes and new dark/forced-color controls UNVERIFIED.' };
summary.unverified = summary.unverified.map((item) => item.startsWith('Exact Figma/MD3') ? 'Full Figma/MD3 visual parity remains unverified; official MD3 articles and pinned AndroidX tokens are NOW accessible and bounded source reconciliation is complete.' : item);
summary.unverified.push('Physical AT behavior for dynamically changed errors; source-backed missing alert/live DOM semantics is confirmed separately.');
summary.methodologyGaps.push('Text-tool JavaScript shell and web cache miss are insufficient grounds for declaring an official source unavailable; real Chromium articles and direct pinned-source HTTPS both succeeded. Original oracle access limits are preserved and source-derived changes explicitly post-observation.');
summary.methodologyGaps.push('Native prop presence is not semantic equivalence: compare actual input/textarea leaves and real edit/callback/FormData outcomes with bare native controls; decorated root visibility and data-disabled alone are not oracles.');
summary.methodologyGaps.push('A green aria-invalid/axe result did not cover focused error color state precedence or dynamic error-alert semantics; source/state combination coverage must be explicit.');
summary.imagesViewed.push(...nativeImages, ...sourceImages, ...errorImages);
write('summary.json', summary);

fs.appendFileSync(p('report.md'), `
## Focused native/source closure results — appended ${at}

No original inventory/source-access history rewritten. Pre-control criteria mechanically saved
${read('native-contract-precontrol.json').savedAt}; first new native UI observation
${native.firstNativeUiCheckAt}. Source-derived criteria saved before their affected new minimal runs;
prior observation exposure was explicitly recorded. Existing broad matrices were not repeated.

### Official source access and reconciliation

Sanitized public-safe metadata/facts/deltas: source-access-control.json. Exact official TextField
overview/specs/guidelines/accessibility loaded HTTP200 in real Chromium with actual main-content waits.
Actual in-site Specs→Guidelines→Accessibility links also clicked with article-specific ready criteria;
official-link-control.json records final URLs/access times. Both pinned AndroidX TextField token URLs
at89d9aa6a5b9fc6e4847002be42f3c6891b091c9e returned HTTPS200. Earlier text-tool JS-shell/cache-miss
availability claims are superseded; they remain historical exposure in original inventory.
Full official-* downloaded text/Kotlin files are LOCAL ONLY and must not be published as artifacts.

Source reconciliation preserves original native/web adaptations:56px default height matches source;
prefix anatomy strengthens TF-F01; long-label ellipsis is the documented responsive operability
adaptation, not an exact source-conformance claim; native required semantics need not literally speak
an asterisk. Fixed-height textarea is an official web pattern, so TF-F04 remains optional ergonomics,
not a missing mandatory MD3 feature. Counter proposal TF-F02 now has a direct official rationale.

Three newly source-backed issues were measured in bounded fresh fixtures rather than inferred from
source alone: TF-F06 icon-specific insets/gaps; TF-F07 dynamic error helper notification semantics;
TF-F08 focus+error color precedence. Original generic16px web inset contract is retained as a source
conflict, not silently changed to12px. Current official source and pinned token expectations are cited
separately from implementation contract. No unavailable Figma parity is claimed.

### Native controls

native-contract-control.json contains scope/outcomes/IDs/raw and viewed evidence.
Immutable marker TF-NATIVE-20261129-01 and source hashes protect fixture identity.

- TF-NATIVE-HIDDEN-01: FAIL, confirmed TF-F05 in Chromium/Firefox/WebKit. Ordinary hidden=true is
  on the native input/textarea, but default display:block leaves it rendered, Tab/pointer focusable,
  editable through real keys and emitting onChange. Bare hidden native receivers are display:none,
  have no rendered rectangles and cannot focus/edit. Root decoration may remain visible and is NOT
  the defect oracle. Global hidden does not itself omit successful form values; FormData controls
  preserve that fact. Caller display overrides/hidden-until-found are outside this test.
- TF-NATIVE-FIELDSET-01: PASS for actual native interaction/submission in all3 engines. Effective
  :disabled input/textarea cannot edit or fire callbacks through pointer+keyboard and are omitted
  from FormData. First-legend descendants legitimately edit/submit; explicit-disabled descendants
  stay disabled even there; second legend is not exempt. Enabling the outer fieldset restores edits
  for library and bare receivers, while explicit disabled remains blocked. Wrapper data-disabled=false
  and enabled-looking decoration do not turn correct native control behavior into a proxy defect.
- Arbitrary function-div action-root lead: NOT APPLICABLE to TextField native textbox contract.
  No cast or rejected composition probe was used.

### Source-backed measurements and anomaly investigation

TF-SOURCE-ICON-01: FAIL/source conflict TF-F06. Both variants/all3 engines show16px icon edge insets
and12px text gaps, versus official icon-specific12/16.24px icons and56px height match. Separate
measurements expose the mismatch even though combined52px input offset matches. Low/P3 spec deviation;
not an unexplained broad visual-fidelity claim. Source-delta-control.json retains actual rectangles.

TF-SOURCE-ERROR-01: FAIL TF-F07. Externally set validation error updates helper while input keeps focus;
aria-invalid=true and describedBy are correct, but helper is ordinary P with no alert/live ancestor in
all3 engines. Same-page role=alert reference exists. Missing specified notification semantics is
confirmed; specific screen-reader silence is UNVERIFIED, not inferred from DOM alone.

Anomaly TF-A06, TF-SOURCE-ERROR-VISUAL-01: source-delta image showed purple focused-error label/border
despite red helper. Competing explanations: intentional focus priority, theme palette coincidence,
measurement/fixture staleness, CSS specificity defect. Pinned ErrorFocus* tokens select Error; fresh
immutable TF-ERROR-FOCUS-20261129-01 fixture confirms both variants/all3 engines idle Error
rgb(168,54,75) changes to focused Primary rgb(101,87,137), helper remains Error, invalid stays true.
CSS :has(input:focus) selectors outrank error selectors. Confirmed visual defect TF-F08; no reason
to demote it merely because aria-invalid assertions passed. error-focus-control.json and viewed
idle/focus images retain the discriminating evidence.

### Findings delta and checklist revisions

Added TF-F05 medium/P2 native hidden leaf bug; TF-F06 low/P3 icon geometry specification deviation;
TF-F07 medium/P2 dynamic error notification semantics; TF-F08 medium/P2 focused-error visual defect.
Total8 findings:5 confirmed,3 proposals. TF-F01 remains confirmed; TF-F02/03/04 stay proposals.
Structured findings.json includes reproduction, sources, confidence, suggested solutions, acceptance
and regression criteria. Parent may consolidate TF-F05 with the catalog-wide hidden default-style
mechanism, listing only actually verified receiver scopes.

Functional/behavioral/keyboard/integration checklist rows are now FAIL for hidden native-leaf semantics;
accessibility FAIL for hidden operability/dynamic error role; theme FAIL for focused error color.
Visual/browser FAIL retained with additional evidence. Original tested narrow PASS outcomes remain
in raw reports; new touch/physical AT/exhaustive theme/motion/RSC checks were not inferred or rerun.
summary.json is the current consolidated checklist. No product/tests/baselines/GitHub edits.

Additional images ACTUALLY opened with vision tooling:

${[...nativeImages, ...sourceImages, ...errorImages].map((file) => '- '+file).join('\n')}
`);
console.log(JSON.stringify({ findings: findings.length, nativeCases: native.cases.length, sourcePages: official.records.length, sourceAvailable: access.status, delta: findings.slice(-4).map((f) => ({ id: f.id, severity: f.severity, title: f.title })) }, null, 2));
