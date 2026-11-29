# TextField independent QA report

Original task: comprehensive independent catalog audit and actionable backlog; audit-only, no product fixes,
test edits, threshold changes, baseline updates or Issues by this agent. Scope: TextField filled/outlined,
native input/textarea and public state/form/slot/label contracts. Reviewer /root/qa_text_field, worktree
7d51532e4ab8785c9ccca063079a47de7272f435; other agents own sibling directories.

## UI Invariant Discovery

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), filesystem creation
2026-11-28T19:27:30.912Z. Its human-readable header was rounded to 19:28Z; filesystem creation is
the exact retained timestamp. First UI execution 2026-11-28T19:29:25.760Z; successful recorder rerun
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

Environment: macOS 27, Node 26.13.1, Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Built public package at 7d51532e4ab8785c9ccca063079a47de7272f435. Normal/reduced-motion baseline 1000×800, Roboto, light. Chromium boundaries at actual 320×700 CSS viewport, light/dark, LTR/RTL, root typography 16/32px, 160/280px parent. Touch is Chromium emulation. Firefox used isolated CFFIXED_USER_HOME to avoid host TCC profile launch failure.

Commands: asdf exec node test-results/ui-review/2026-11-28/text-field/run-audit.ts, follow-up.ts, motion-follow-up.ts from the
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
| Functional correctness | PASS | results.json: 15 assertions × 6 engine/motion combinations; controlled refusal/edit, uncontrolled reset, disabled/readonly/FormData, native email/required, textarea newline, maxLength/slot priority, error/helper association. No assertion covers all native types. |
| Behavioral correctness | PASS | Baseline nested Dialog input; motion-follow-up normal/reduced focus/blur/re-entry and end action does not focus/float empty input. Scope excludes autofill/IME. |
| Visual correctness | FAIL | TF-F01/TF-02a: viewed glyph collision in three engines, both variants; light/dark and larger RTL screenshots. Exact Figma/token pixel parity UNVERIFIED. |
| Motion correctness | UNVERIFIED | Focus samples 22–35 unique normal label y positions, 2 reduce; Chromium interrupted runs 40/2 unique y, native live frames viewed. Spatial control-size/containment pass, no truncation/gaps >100ms. Complete label/end-action spatial envelope across every variant/theme/direction and all trajectories not measured. |
| Layout stability | FAIL | Prefix/label geometry violates TF-02a. Sampled native control/container stability PASS in tested focus/reversal. Native textarea grew 104→167px with manual resize, legitimate. All transformed/scrolled-parent cases not tested. |
| Accessibility | UNVERIFIED | Axe 0 violations across baseline three engines; helper/name/error native semantics and pointer label focus tested. Physical AT, all contrast states and IME not verified; visual readability defect retained. |
| Keyboard interaction | PASS | Real typing in all engines; Chromium Tab moves outlined→filled, click label restores focus; readOnly/disabled native behavior. Complete all-type keyboard matrix not claimed. |
| Touch interaction | PASS | Chromium hasTouch/isMobile 320×700 tap+type succeeds across compact/narrow/RTL-large/dark/large, end action tap; emulation only. |
| Responsive behavior | FAIL | Corrected 320px viewport no horizontal page overflow in five boundary scenarios, but wide-prefix collision persists and worsens at large typography/RTL. Initial 980px mobile fixture is excluded. |
| Integration | UNVERIFIED | Built public-package consumer, nested Dialog editing three engines, 160/280px constraints, form and slot forwarding verified. Hidden/scroll/transformed ancestor suite, React ref cleanup and popup variants not fully exercised. |
| Theme compatibility | UNVERIFIED | Viewed default light/dark and production forest-branded fields, forced colors image. All custom typography/shape/token overrides, brands and schemes not exhaustively measured. |
| RTL | FAIL | 320px RTL/enlarged label+prefix collision in boundary-v2-rtl-large.png. Ordinary RTL labels/text otherwise visible; not every input type tested. |
| SSR and hydration | PASS | Production /fields HTTP200, JS-disabled 29 native fields with label/helper IDs in server DOM; inspected no-js screenshot; hydrated page no pageerror. Streaming route and transient every-console-message matrix not covered. |
| RSC compatibility | UNVERIFIED | Production server composition present, expected TextField client boundary; independent complete distributed graph/streaming/package validations not run by this component agent. |
| Browser compatibility | FAIL | Chromium156.0.8078.4/Firefox157.0/WebKit27.2 each complete normal/reduced baseline with all 15 assertions passing, but each reproduces prefix collision. WebKit macOS is not physical iOS. |

## Findings and handoff

TF-F01 medium/P2 confirmed visual bug; TF-F02 optional character counter, TF-F03 select composition,
TF-F04 bounded textarea autosizing are low/P3 proposals. Structured reproduction, root cause, sources,
evidence and acceptance/regression criteria are in findings.json. No component source/test/baseline or
implementation documentation changed. Existing TF-001 regression covers trailing control space only;
add leading-text intrinsic-width coverage rather than treating current suite as an oracle.

Methodology gaps: Seed TextField requirement TF-001 tests trailing space, not intrinsic leading text adornments. Green assertion set misses overprinted labels. Mobile emulation without viewport meta silently uses 980px layout; viewport width must be asserted before responsive PASS. This diagnostic was corrected and initial evidence excluded. Motion recorder accepts CSS selectors, not Playwright selectors; invalid target aborted first run. Retain recorder/setup errors and rerun instead of treating them as component defects. Host macOS27 Firefox launch requires isolated CFFIXED_USER_HOME; document prerequisite so coverage is not silently dropped. Current normal focus spatial metrics protect control dimensions, but do not alone establish complete label/glyph/end-control trajectory correctness.

Unverified scope: Exact Figma/MD3 pixel parity (M3 specs JS-only and pinned AndroidX token fetch inaccessible); Physical touch devices, assistive technology, IME/composition, password-manager autofill; Every native input type, controlled reset consumer, React19 callback-ref cleanup; Exhaustive custom themes, translated content, transformed/hidden/scroll parent matrix; Full streaming/RSC/distributed package graph and complete all-variant motion envelope; Canonical Linux visual baseline comparison (no baseline changes/approval). Full Figma parity not required or claimed.
No baseline candidates generated; human baseline review/signoff NOT APPLICABLE to this audit.

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/text-field/chromium-normal.png
- test-results/ui-review/2026-11-28/text-field/firefox-normal.png
- test-results/ui-review/2026-11-28/text-field/webkit-normal.png
- test-results/ui-review/2026-11-28/text-field/boundary-large.png
- test-results/ui-review/2026-11-28/text-field/boundary-rtl-large.png
- test-results/ui-review/2026-11-28/text-field/boundary-narrow.png
- test-results/ui-review/2026-11-28/text-field/focus-intermediate-0.png
- test-results/ui-review/2026-11-28/text-field/focus-intermediate-1.png
- test-results/ui-review/2026-11-28/text-field/chromium-wide-start-rest.png
- test-results/ui-review/2026-11-28/text-field/chromium-wide-start-filled-focus.png
- test-results/ui-review/2026-11-28/text-field/firefox-wide-start-rest.png
- test-results/ui-review/2026-11-28/text-field/webkit-wide-start-rest.png
- test-results/ui-review/2026-11-28/text-field/boundary-v2-compact.png
- test-results/ui-review/2026-11-28/text-field/boundary-v2-rtl-large.png
- test-results/ui-review/2026-11-28/text-field/boundary-v2-dark.png
- test-results/ui-review/2026-11-28/text-field/production-fields.png
- test-results/ui-review/2026-11-28/text-field/forced-colors.png
- test-results/ui-review/2026-11-28/text-field/storybook-playground.png
- test-results/ui-review/2026-11-28/text-field/no-preference-entry-frame.png
- test-results/ui-review/2026-11-28/text-field/no-preference-reverse-frame.png
- test-results/ui-review/2026-11-28/text-field/no-preference-repeat-frame.png
- test-results/ui-review/2026-11-28/text-field/reduce-entry-frame.png
- test-results/ui-review/2026-11-28/text-field/reduce-reverse-frame.png
- test-results/ui-review/2026-11-28/text-field/reduce-repeat-frame.png
- test-results/ui-review/2026-11-28/text-field/no-js-server-fields.png

## Accessible references

- https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/text-field.md — repository public contract inspected locally at audited commit.
- https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/text-field/text-field.types.ts — public type contract.
- https://developer.android.com/develop/ui/compose/text/user-input — actually browsed official Material
  text-field purpose/filled-outline and single/multiline behavior; Android adaptation limits recorded.
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html — actually browsed web reflow rationale.
- https://m3.material.io/components/text-fields/specs — fetched, JS-only body; content inaccessible.
- Pinned AndroidX token raw URL at 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e — fetch failed; not claimed read.

## Focused cache-freshness adequacy recheck — appended 2026-11-28T19:45:12.365Z

Trigger: another independent component audit found shared Vite7 ignores module-change events under
test-results. This challenges the adequacy of any edited diagnostic harness, rather than establishing
a component defect. The TextField TSX had not been edited after creation; only its HTML viewport meta
had been corrected, and follow-up.json already recorded actual 320px layout. A stronger freshness
control was nevertheless required before publishing the finding.

Retained original inventory, all evidence and initial failures unchanged. No requirement relaxation.
The focused control created NEW immutable freshness-control-20261128.html and
freshness-control-20261128.tsx filenames; neither was edited after first request. Run:
asdf exec node test-results/ui-review/2026-11-28/text-field/freshness-control-run.ts.

Start 2026-11-28T19:45:06.561Z; finish 2026-11-28T19:45:12.365Z. Source marker TF-CACHE-20261128-01 is independently
recorded from HTML meta, rendered main attribute and evaluated window.auditFreshness. SHA256 hashes:
HTML 711bb57d4c201999cceb7871db98945a553d125d515b87a20dbe8c8dece9e928;
module 524daddba43f411a2cc8949a4d3208f4d971769e75fcd41f001154b7413a5d58.
Actual evaluated DOM records both variants, prefix https://, label Website address, empty values,
280px field widths and 24px SVG controls. No marker/prop/viewport mismatch or pageerror.

Nine contexts: Chromium156.0.8078.4 / Firefox157.0 / WebKit27.2 × desktop1000px / compact320px /
RTL320px with 32px root typography. Chromium/WebKit compact contexts use mobile+touch emulation;
Firefox uses a desktop engine with a constrained viewport (Playwright Firefox has no mobile option).
Every compact context reports innerWidth=clientWidth=scrollWidth=320. Both text-prefix variants
reproduce approximately 19.85px same-line glyph collision at normal type, 75.70px in RTL at 200%;
24px SVG controls have zero horizontal overlap. Viewed screenshots independently show overprinted
glyphs. **TF-F01 remains confirmed FAIL**; original root-cause/expectation unchanged. The cache-control
check itself PASS establishes source freshness only, not component correctness.

New raw evidence: freshness-control.json, .log, immutable .html/.tsx and runner. Fresh screenshots
actually opened with vision tooling (not merely captured):

- test-results/ui-review/2026-11-28/text-field/chromium-fresh-desktop.png
- test-results/ui-review/2026-11-28/text-field/chromium-fresh-mobile-320-rtl-large.png
- test-results/ui-review/2026-11-28/text-field/chromium-fresh-desktop-outlined-rest.png
- test-results/ui-review/2026-11-28/text-field/chromium-fresh-desktop-filled-rest.png
- test-results/ui-review/2026-11-28/text-field/firefox-fresh-desktop.png
- test-results/ui-review/2026-11-28/text-field/firefox-fresh-mobile-320-rtl-large.png
- test-results/ui-review/2026-11-28/text-field/firefox-fresh-desktop-outlined-rest.png
- test-results/ui-review/2026-11-28/text-field/firefox-fresh-desktop-filled-rest.png
- test-results/ui-review/2026-11-28/text-field/webkit-fresh-desktop.png
- test-results/ui-review/2026-11-28/text-field/webkit-fresh-mobile-320-rtl-large.png
- test-results/ui-review/2026-11-28/text-field/webkit-fresh-desktop-outlined-rest.png
- test-results/ui-review/2026-11-28/text-field/webkit-fresh-desktop-filled-rest.png

Methodology amendment: custom diagnostics under ignored directories must use immutable module/HTML
filenames or another demonstrably fresh server module identity and record evaluated DOM props/source
marker. For mobile, assert the actual layout viewport rather than trusting device configuration alone.
Unrelated full audit checks were not rerun; no product implementation/tests/baselines changed.

## Focused native/source closure pre-control criteria — 2026-11-28T22:52:51.256Z

Parent exposed catalog-wide hidden-default-display and disabled-fieldset proxy leads. No TextField result is inferred from another component. Before minimal controls, saved native-contract-precontrol.json with TF-NATIVE-HIDDEN-01, TF-NATIVE-FIELDSET-01 and TF-SOURCE-CLOSURE-01. It distinguishes actual native input/textarea receivers from decorated roots, permits first-legend exceptions, and uses actual real input/callback/FormData outcomes. Function-div action-root lead is NOT APPLICABLE to the native textbox contract; no rejected composition/cast probes. Original inventory and findings retained; any new observation will be reconciled separately.

### Source-derived post-observation criteria — 2026-11-28T22:55:43.754Z

Exact official MD3 pages now loaded. Their icon measurement table differs from the documented generic web insets/gap, and accessibility guidance explicitly prescribes an error-alert role. Preserve original web-contract oracle, record the conflict; TF-SOURCE-ICON-01 and TF-SOURCE-ERROR-01 in source-delta-precontrol.json are post-observation amendments derived from newly accessible official sources, with1px rounding tolerance and no blind-derivation claim. Minimal immutable-fixture controls will distinguish exact geometry and actual error live-region DOM; no AT silence claim will follow from attributes alone.

### Additional source-backed anomaly criteria — 2026-11-28T22:58:27.819Z

Viewed source-delta images exposed a focused error outline/label in the primary hue although helper text is red. TF-SOURCE-ERROR-VISUAL-01 records this post-observation anomaly and its independent pinned ErrorFocus token expectation before a minimal immutable two-field control; compare actual resolved error colors, not token names alone.

## Focused native/source closure results — appended 2026-11-28T23:02:06.728Z

No original inventory/source-access history rewritten. Pre-control criteria mechanically saved
2026-11-28T22:52:51.256Z; first new native UI observation
2026-11-28T22:54:17.134Z. Source-derived criteria saved before their affected new minimal runs;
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

- test-results/ui-review/2026-11-28/text-field/chromium-native-hidden.png
- test-results/ui-review/2026-11-28/text-field/chromium-native-fieldset-disabled.png
- test-results/ui-review/2026-11-28/text-field/firefox-native-hidden.png
- test-results/ui-review/2026-11-28/text-field/firefox-native-fieldset-disabled.png
- test-results/ui-review/2026-11-28/text-field/webkit-native-hidden.png
- test-results/ui-review/2026-11-28/text-field/webkit-native-fieldset-disabled.png
- test-results/ui-review/2026-11-28/text-field/chromium-source-delta.png
- test-results/ui-review/2026-11-28/text-field/firefox-source-delta.png
- test-results/ui-review/2026-11-28/text-field/webkit-source-delta.png
- test-results/ui-review/2026-11-28/text-field/chromium-error-idle.png
- test-results/ui-review/2026-11-28/text-field/chromium-error-focused-outlined.png
- test-results/ui-review/2026-11-28/text-field/chromium-error-focused-filled.png
- test-results/ui-review/2026-11-28/text-field/firefox-error-focused-outlined.png
- test-results/ui-review/2026-11-28/text-field/webkit-error-focused-outlined.png

### Final scope/source adjudication — 2026-11-28T23:03:17.354Z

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
