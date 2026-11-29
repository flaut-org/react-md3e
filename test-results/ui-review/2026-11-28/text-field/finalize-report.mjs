import fs from 'node:fs';

const root = 'test-results/ui-review/2026-11-28/text-field';
const p = (name) => `${root}/${name}`;
const commit = '7d51532e4ab8785c9ccca063079a47de7272f435';
const contract = `https://github.com/flaut-org/react-md3e/blob/${commit}/docs/components/text-field.md`;
const types = `https://github.com/flaut-org/react-md3e/blob/${commit}/packages/react-md3e/src/components/text-field/text-field.types.ts`;
const environment = 'macOS 27, Node 26.13.1, Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Built public package at '+commit+'. Normal/reduced-motion baseline 1000×800, Roboto, light. Chromium boundaries at actual 320×700 CSS viewport, light/dark, LTR/RTL, root typography 16/32px, 160/280px parent. Touch is Chromium emulation. Firefox used isolated CFFIXED_USER_HOME to avoid host TCC profile launch failure.';
const findings = [
  {
    id:'TF-F01',component:'TextField',title:'TextField labels overlap text start adornments wider than the fixed icon offset',category:'visual defect',severity:'medium',priority:'P2',confidence:'confirmed',
    description:'Both filled and outlined empty fields overprint the resting label onto a normal text prefix such as https://. A 55.86px prefix extends to x391.86 while the label begins at x372, creating 19.86px horizontal intersection on the same 24px line. Actual glyph collision is visible in independently inspected screenshots in all three engines. RTL and 200% root typography amplify the problem. The current public API accepts arbitrary leading content, including text; this is not an unsupported prop or an exact-Figma comparison.',
    steps:['At the audited commit, render <TextField label="Website address" InputProps={{ startAdornment: <span>https://</span> }} /> within ThemeProvider.','Leave the field empty and unfocused; observe the prefix and label.','Repeat with variant="filled", RTL and enlarged root typography.','Reproduction harness: text-field/harness.html served by the diagnostic Vite fixture; #wide-start and #wide-start-filled. run-audit.ts and follow-up.ts retain the script and actual rectangles.'],
    expected:'The visible label and leading prefix remain separately readable. Use actual adornment geometry or a documented prefix visibility rule; retaining a 36px shift for a 24px icon must not cause arbitrary supported text adornments to overprint the label.',
    actual:'https:// and Website address share the same line and visibly collide in resting state, in Chromium/Firefox/WebKit, both variants. The focused outlined state separates them; the resting state does not.',environment,
    invariantIds:['TF-02','TF-02a'],sources:[{url:contract,note:'InputProps.startAdornment accepts leading content; adornment text receives bodyLarge typography. This is the public web contract, not a blind acceptance of implementation behavior.'},{url:'https://developer.android.com/develop/ui/compose/text/user-input',note:'Accessible official source establishes editable labeled Material field purpose; exact web prefix layout is a derived readability invariant.'},{url:'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',note:'Enlarged content must remain usable; this audit does not assert an exact WCAG failure solely from bounding-box intersection.'}],
    evidence:[p('chromium-wide-start-rest.png'),p('firefox-wide-start-rest.png'),p('webkit-wide-start-rest.png'),p('chromium-wide-start-filled-focus.png'),p('boundary-v2-rtl-large.png'),p('follow-up.json'),p('harness.tsx'),p('follow-up.ts')],
    rootCause:'In text-field.styles.ts, data-has-start unconditionally sets --_field-leading:36px. Label inset-inline-start uses this constant, while the grid computes the input position from the actual intrinsic prefix width plus a 12px gap. Those geometries diverge for text prefixes wider than 24px.',
    suggestedSolution:'Derive the resting label placement from the actual grid column occupied by leading content, preserving CSS-only layout and the existing icon motion contract. Alternatively define an intentional prefix presentation that avoids simultaneous overprinted prefix/label; document any public restriction explicitly.',
    acceptanceCriteria:['Empty outlined and filled fields with https:// and a longer localized text prefix show distinct readable label/prefix in LTR and RTL.','24px icon, short currency prefix, long label, end actions, 160/280px parent and enlarged typography remain usable.','Focus/blur/reversal normal/reduced motion preserve the revised geometry without runtime text measurement or style generation.'],
    regressionRecommendations:['Add a new local/registry geometry requirement covering intrinsic leading-text width, rather than extending only the trailing-adornment test.','Use actual rectangles plus viewed screenshots to distinguish box overlap from painted-glyph collision.','Exercise Chromium/Firefox/WebKit, empty/rest/focus/populated states, RTL, 200% text, both variants and intermediate motion.'],affectedComponents:['TextField']
  },
  {
    id:'TF-F02',component:'TextField',title:'Add optional character-count supporting text for length-limited fields',category:'missing feature',severity:'low',priority:'P3',confidence:'proposal',
    description:'The documented API supports native maxLength but provides no built-in current/maximum character counter. Consumers must rebuild the supporting-text layout, value tracking and accessible remaining-length feedback. This is a documented partial-support backlog proposal, not a confirmed runtime defect or regression.',
    steps:['Use a length-limited input such as a 150-character booking note.','Inspect TextFieldProps and current supporting text API: maxLength constrains entry, but no optional character-count presentation is available.'],
    expected:'An optional count presentation integrates with supporting/error text without obscuring it, and has a clearly documented counting and accessibility policy.',actual:'No counter API is exported; docs/components/text-field.md explicitly lists counter as absent.',environment,
    invariantIds:['TF-05','TF-07'],sources:[{url:contract,note:'References and limits explicitly document the absent counter; native maxLength is supported.'},{url:types,note:'Public API has helperText and native length attributes but no counter option.'}],
    evidence:[p('report.md'),p('harness.tsx')],rootCause:'Intentional unimplemented public capability documented in the TextField slice.',suggestedSolution:'Design an optional character counter with clear value ownership, Unicode counting semantics, helper/error composition and restrained screen-reader announcements; keep layout CSS extracted.',
    acceptanceCriteria:['Specify opt-in count API and Unicode/native maxLength semantics.','Counter and helper/error supporting text coexist in narrow LTR/RTL layouts.','Controlled/uncontrolled fields, textarea, reset and disabled/readOnly states expose correct counts.'],regressionRecommendations:['Test text editing, reset, emoji/surrogates/composition, maxLength changes, narrow supporting-text layout and accessible naming/announcement policy.'],affectedComponents:['TextField']
  },
  {
    id:'TF-F03',component:'TextField',title:'Provide a documented select-field composition or TextField select mode',category:'missing feature',severity:'low',priority:'P3',confidence:'proposal',
    description:'TextField has no select mode or supported select-control slot recipe, although the catalog identifies the gap and migration consumers commonly need selection inside filled/outlined field anatomy. Autocomplete covers searchable options; a non-search select composition remains a separate use case. This is an additive backlog proposal, not a claim of broken existing behavior.',
    steps:['Attempt to build a non-searchable single-choice field with TextField filled/outlined label/helper/error anatomy.','Inspect public props/types and documented adaptations: select mode is explicitly absent and a bare replacement htmlInput slot is documented as forwarding native input props rather than a select contract.'],
    expected:'A supported, documented native/custom select composition shares field appearance and validation while exposing correct select/combobox keyboard and form behavior.',actual:'No select mode public API or documented select composition exists; README marks Text fields partial for this reason.',environment,
    invariantIds:['TF-07'],sources:[{url:contract,note:'Select mode explicitly out of current slice; slots are input/container replacements.'},{url:`https://github.com/flaut-org/react-md3e/blob/${commit}/README.md`,note:'Component Support lists select mode among missing TextField support.'}],
    evidence:[p('report.md')],rootCause:'Documented unimplemented capability.',suggestedSolution:'Choose and document an MD3-native select composition based on an applicable Base UI primitive; reuse field presentation, retain native form semantics and avoid MD2 aliases.',
    acceptanceCriteria:['Document select versus Autocomplete scope and public API.','Filled/outlined labels, helper/errors, disabled/readOnly policies and form values are supported.','Keyboard/typeahead/focus/dismissal, narrow layout, RTL and portal theming are verified.'],regressionRecommendations:['Add consumer type tests and real-browser keyboard/form/ARIA/visual tests for the chosen select API; include disabled choices, long localized options and nested overlays if custom popup-based.'],affectedComponents:['TextField']
  },
  {
    id:'TF-F04',component:'TextField',title:'Consider bounded textarea autosizing with minRows and maxRows',category:'nice-to-have',severity:'low',priority:'P3',confidence:'proposal',
    description:'Multiline fields currently support a fixed initial rows count and native manual vertical resize. There is no bounded content autosizing API, so growing booking notes require manual resizing or application-authored sizing logic. The current implementation fulfills its documented fixed-row contract; this is optional ergonomic work.',
    steps:['Enter text exceeding rows={3} in a multiline TextField.','The textarea scrolls internally or can be manually resized; no minRows/maxRows content-fitting option is documented/exported.'],
    expected:'If prioritized, an opt-in bounded autosizing policy grows the multiline field until a maximum and preserves scrolling thereafter.',actual:'Only rows and native vertical resizing are supported; docs explicitly exclude autosizing/minRows/maxRows.',environment,
    invariantIds:['TF-08'],sources:[{url:contract,note:'Fixed rows/native resize are promised; JS autosizing/minRows/maxRows explicitly absent.'},{url:'https://developer.android.com/develop/ui/compose/text/user-input',note:'Official Android documentation describes bounded multiline line limits; a React web autosize API is a platform adaptation/proposal rather than mandated DOM behavior.'}],
    evidence:[p('production-fields.png'),p('follow-up.json')],rootCause:'Intentional current fixed-row scope.',suggestedSolution:'Evaluate native CSS field-sizing and browser fallback tradeoffs, define opt-in row bounds, SSR first-paint behavior and composition/reset/width-change updates before implementation.',
    acceptanceCriteria:['A documented opt-in min/max line policy leaves current fixed rows behavior predictable.','Growth respects parent bounds and helper/adornment placement; overflowing maximum content scrolls.','Font/width/value changes, reset, controlled updates and reduced motion remain stable.'],regressionRecommendations:['Test typing/paste/delete, IME, long lines, resize, SSR hydration, forms and text zoom in each supported engine.'],affectedComponents:['TextField']
  }
];
fs.writeFileSync(p('findings.json'),JSON.stringify(findings,null,2)+'\n');
const imagesViewed=['chromium-normal.png','firefox-normal.png','webkit-normal.png','boundary-large.png','boundary-rtl-large.png','boundary-narrow.png','focus-intermediate-0.png','focus-intermediate-1.png','chromium-wide-start-rest.png','chromium-wide-start-filled-focus.png','firefox-wide-start-rest.png','webkit-wide-start-rest.png','boundary-v2-compact.png','boundary-v2-rtl-large.png','boundary-v2-dark.png','production-fields.png','forced-colors.png','storybook-playground.png','no-preference-entry-frame.png','no-preference-reverse-frame.png','no-preference-repeat-frame.png','reduce-entry-frame.png','reduce-reverse-frame.png','reduce-repeat-frame.png','no-js-server-fields.png'].map(p);
const checklist = {
 'Functional correctness':{status:'PASS',evidence:'results.json: 15 assertions × 6 engine/motion combinations; controlled refusal/edit, uncontrolled reset, disabled/readonly/FormData, native email/required, textarea newline, maxLength/slot priority, error/helper association. No assertion covers all native types.'},
 'Behavioral correctness':{status:'PASS',evidence:'Baseline nested Dialog input; motion-follow-up normal/reduced focus/blur/re-entry and end action does not focus/float empty input. Scope excludes autofill/IME.'},
 'Visual correctness':{status:'FAIL',evidence:'TF-F01/TF-02a: viewed glyph collision in three engines, both variants; light/dark and larger RTL screenshots. Exact Figma/token pixel parity UNVERIFIED.'},
 'Motion correctness':{status:'UNVERIFIED',evidence:'Focus samples 22–35 unique normal label y positions, 2 reduce; Chromium interrupted runs 40/2 unique y, native live frames viewed. Spatial control-size/containment pass, no truncation/gaps >100ms. Complete label/end-action spatial envelope across every variant/theme/direction and all trajectories not measured.'},
 'Layout stability':{status:'FAIL',evidence:'Prefix/label geometry violates TF-02a. Sampled native control/container stability PASS in tested focus/reversal. Native textarea grew 104→167px with manual resize, legitimate. All transformed/scrolled-parent cases not tested.'},
 'Accessibility':{status:'UNVERIFIED',evidence:'Axe 0 violations across baseline three engines; helper/name/error native semantics and pointer label focus tested. Physical AT, all contrast states and IME not verified; visual readability defect retained.'},
 'Keyboard interaction':{status:'PASS',evidence:'Real typing in all engines; Chromium Tab moves outlined→filled, click label restores focus; readOnly/disabled native behavior. Complete all-type keyboard matrix not claimed.'},
 'Touch interaction':{status:'PASS',evidence:'Chromium hasTouch/isMobile 320×700 tap+type succeeds across compact/narrow/RTL-large/dark/large, end action tap; emulation only.'},
 'Responsive behavior':{status:'FAIL',evidence:'Corrected 320px viewport no horizontal page overflow in five boundary scenarios, but wide-prefix collision persists and worsens at large typography/RTL. Initial 980px mobile fixture is excluded.'},
 'Integration':{status:'UNVERIFIED',evidence:'Built public-package consumer, nested Dialog editing three engines, 160/280px constraints, form and slot forwarding verified. Hidden/scroll/transformed ancestor suite, React ref cleanup and popup variants not fully exercised.'},
 'Theme compatibility':{status:'UNVERIFIED',evidence:'Viewed default light/dark and production forest-branded fields, forced colors image. All custom typography/shape/token overrides, brands and schemes not exhaustively measured.'},
 'RTL':{status:'FAIL',evidence:'320px RTL/enlarged label+prefix collision in boundary-v2-rtl-large.png. Ordinary RTL labels/text otherwise visible; not every input type tested.'},
 'SSR and hydration':{status:'PASS',evidence:'Production /fields HTTP200, JS-disabled 29 native fields with label/helper IDs in server DOM; inspected no-js screenshot; hydrated page no pageerror. Streaming route and transient every-console-message matrix not covered.'},
 'RSC compatibility':{status:'UNVERIFIED',evidence:'Production server composition present, expected TextField client boundary; independent complete distributed graph/streaming/package validations not run by this component agent.'},
 'Browser compatibility':{status:'FAIL',evidence:'Chromium156.0.8078.4/Firefox157.0/WebKit27.2 each complete normal/reduced baseline with all 15 assertions passing, but each reproduces prefix collision. WebKit macOS is not physical iOS.'}
};
const summary = {component:'TextField',slug:'text-field',result:'FAIL',discoverySavedAt:fs.statSync(p('initial-inventory.md')).birthtime.toISOString(),firstUiCheckAt:JSON.parse(fs.readFileSync(p('initial-recorder-error.json'))).firstUiCheckAt,browsers:[{name:'chromium',version:'156.0.8078.4'},{name:'firefox',version:'157.0'},{name:'webkit',version:'27.2'}],checklist,findingsCount:findings.length,methodologyGaps:['Seed TextField requirement TF-001 tests trailing space, not intrinsic leading text adornments. Green assertion set misses overprinted labels.','Mobile emulation without viewport meta silently uses 980px layout; viewport width must be asserted before responsive PASS. This diagnostic was corrected and initial evidence excluded.','Motion recorder accepts CSS selectors, not Playwright selectors; invalid target aborted first run. Retain recorder/setup errors and rerun instead of treating them as component defects.','Host macOS27 Firefox launch requires isolated CFFIXED_USER_HOME; document prerequisite so coverage is not silently dropped.','Current normal focus spatial metrics protect control dimensions, but do not alone establish complete label/glyph/end-control trajectory correctness.'],unverified:['Exact Figma/MD3 pixel parity (M3 specs JS-only and pinned AndroidX token fetch inaccessible)','Physical touch devices, assistive technology, IME/composition, password-manager autofill','Every native input type, controlled reset consumer, React19 callback-ref cleanup','Exhaustive custom themes, translated content, transformed/hidden/scroll parent matrix','Full streaming/RSC/distributed package graph and complete all-variant motion envelope','Canonical Linux visual baseline comparison (no baseline changes/approval)'],imagesViewed};
fs.writeFileSync(p('summary.json'),JSON.stringify(summary,null,2)+'\n');
const rows=Object.entries(checklist).map(([category,v])=>`| ${category} | ${v.status} | ${v.evidence} |`).join('\n');
fs.writeFileSync(p('report.md'),`# TextField independent QA report

Original task: comprehensive independent catalog audit and actionable backlog; audit-only, no product fixes,
test edits, threshold changes, baseline updates or Issues by this agent. Scope: TextField filled/outlined,
native input/textarea and public state/form/slot/label contracts. Reviewer /root/qa_text_field, worktree
${commit}; other agents own sibling directories.

## UI Invariant Discovery

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), filesystem creation
${summary.discoverySavedAt}. Its human-readable header was rounded to 19:28Z; filesystem creation is
the exact retained timestamp. First UI execution ${summary.firstUiCheckAt}; successful recorder rerun
19:29:49.789Z. Discovery consulted all six bases and all seven categories before observing UI;
public documentation claims were exposed and explicitly recorded. No test outcome/snapshot was an oracle.

### Amendments (append-only, discovered after observation)

2026-11-28T19:30Z: TF-A01 exposed a discovery gap for intrinsic leading-text width. Add **TF-02a**:
when both leading text and an automatic resting field label are visible in the same vertical band,
their painted glyphs must remain separately readable; arbitrary text is accepted by InputProps.
Source: public TextField leading-content contract plus independently justified label/readability purpose.
Permitted exceptions: hiding a prefix at rest or moving the label to a different vertical band can
satisfy readability; box intersection alone is insufficient. No numeric gap is imposed beyond absence
of overprinted glyphs. This criterion was independently validated before the three-engine follow-up;
original TF-02 remains unchanged and original data retained. TF-F01 is confirmed by actual glyph
collision, not an assumption about Figma or a nominal 24px icon.

## Execution and invariant results

Environment: ${environment}

Commands: asdf exec node ${p('run-audit.ts')}, follow-up.ts, motion-follow-up.ts from the
same directory. All browser execution used the authorized real-browser sandbox escalation.
No existing component tests were run; their inventory was inspected after independent exploration.
The custom suite has 90 passing form/state/slot assertions; these do not negate the independently
observed visual defect. Axe returned no violations in the baseline fixture in each of three engines.
Initial invalid-selector and Firefox launch errors are retained in initial-recorder-error.json/.log;
they are recorder/environment failures, not product findings. Successful rerun: results.json.

| Invariant | Status | Actual evidence and limits |
| --- | --- | --- |
| TF-01 | PASS | 56px default control, constrained 280/160px roots; fullWidth and default sizing observed in results.json. Not every custom slot measured. |
| TF-02 / TF-02a | FAIL | Long trailing-label ellipsis remains usable in sampled boundaries; wide leading text overprints label in all engines. follow-up.json and inspected prefix PNGs. |
| TF-03 | UNVERIFIED | Sampled control/container widths/heights and input containment stable, no truncation; full label spatial envelope not established across all variants. |
| TF-04 | FAIL | Default/error/dark/focus imagery inspected; TF-F01 readability defect. Token/Figma exactness unavailable. |
| TF-05 | PASS | 6 engine/motion baseline sets verify controlled refusal, editing, native reset/validation/FormData and slot precedence. |
| TF-06 | PASS | Helper/name associations, error state, real typing/Tab/label click/end-action focus. Physical AT and native IME unverified. |
| TF-07 | UNVERIFIED | Nested Dialog, public consumer slots and SSR label/helper composition pass; ref cleanup, streaming and all parent stress cases unexecuted. |
| TF-08 | PASS | Native textarea multiline entry; 3 rows yields 104px control, real resize 104→167px and helper moves with layout. Fixed rows is intentional; autosize proposal separate. |
| TF-09 | FAIL | Core baseline behavior passes on all three engines, each independently reproduces prefix defect. |

Motion: normal baseline recordings contain 22–35 distinct label y poses, reduced 2 poses. Chromium
focus→blur/reversal→focus recording has 61/59 paired samples, normal/reduced, 40/2 label y poses,
max rAF gaps 44.1/43ms; no truncation, no spatial violations for control/container dimension and
containment rules. Live native screenshots were actually opened for entry/reverse/repeat in both modes.
These measurements are bounded evidence, not subframe certainty or complete motion signoff. No
continuous video/all-variant full-trajectory review was performed.

## Anomalies and investigations beyond assertions

- TF-A01 / TF-02a: label+prefix collision despite 90 green baseline assertions. Candidate explanations:
  supported text prefix versus icon-only restriction, fixture font failure, grid measurement artifact,
  implementation offset. Read public types/docs (arbitrary ReactNode content), wait for Roboto, compare
  outlined/filled focus/rest and all engines. Viewed actual glyph collision and 19.86px same-line
  intersection; fixed 36px label offset vs actual prefix width explains it. **Confirmed defect TF-F01**.
- TF-A02: initial Chromium mobile context used 980px layout despite 320px device viewport because the
  diagnostic HTML lacked viewport meta. A test artifact, not library overflow. Preserve boundary-*.png
  and results.json; add meta in diagnostic only, rerun boundary-v2-* and assert innerWidth/clientWidth/
  scrollWidth all 320. Responsive claims use only corrected run; remaining prefix defect persists.
- TF-A03: first recorder target used Playwright xpath syntax inside document.querySelector. Retained
  failure, corrected diagnostic CSS selector and reran; no component finding or hidden retry.
- TF-A04: literal backslash-n in initial textarea default is JSX fixture text, not a textarea newline
  defect. Actual filled newline string is independently tested; no product issue claimed.
- TF-A05: Firefox host launch profile lookup fails without app-data workaround. Isolated per-agent
  CFFIXED_USER_HOME enabled full baseline run; original launch error retained and environmental.
- Documented absent counter/select/autosizing are proposals TF-F02–04, not invariant failures.

## Component checklist

| Category | Status | Evidence / scope / limits |
| --- | --- | --- |
${rows}

## Findings and handoff

TF-F01 medium/P2 confirmed visual bug; TF-F02 optional character counter, TF-F03 select composition,
TF-F04 bounded textarea autosizing are low/P3 proposals. Structured reproduction, root cause, sources,
evidence and acceptance/regression criteria are in findings.json. No component source/test/baseline or
implementation documentation changed. Existing TF-001 regression covers trailing control space only;
add leading-text intrinsic-width coverage rather than treating current suite as an oracle.

Methodology gaps: ${summary.methodologyGaps.join(' ')}

Unverified scope: ${summary.unverified.join('; ')}. Full Figma parity not required or claimed.
No baseline candidates generated; human baseline review/signoff NOT APPLICABLE to this audit.

## Images actually opened with vision tooling

${imagesViewed.map(x=>`- ${x}`).join('\n')}

## Accessible references

- ${contract} — repository public contract inspected locally at audited commit.
- ${types} — public type contract.
- https://developer.android.com/develop/ui/compose/text/user-input — actually browsed official Material
  text-field purpose/filled-outline and single/multiline behavior; Android adaptation limits recorded.
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html — actually browsed web reflow rationale.
- https://m3.material.io/components/text-fields/specs — fetched, JS-only body; content inaccessible.
- Pinned AndroidX token raw URL at 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e — fetch failed; not claimed read.
`);
