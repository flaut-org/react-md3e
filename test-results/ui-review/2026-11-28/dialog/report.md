# Dialog independent UI QA report

Original task: comprehensive independent whole-library QA/backlog; this agent owns Dialog root only,
with named parts exercised as integration. No implementation/tests/baselines modified, no Issues created.
Reviewer /root/qa_dialog. Audited HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; initial clean tree; only parent Issue Template and
ignored independent artifacts added during audit. Overall: FAIL (two demonstrated UI defects,
one confirmed documentation contradiction, one explicitly unresolved accessibility investigation).

## UI Invariant Discovery

Immutable initial inventory: initial-inventory.md, actual save 2026-11-28T19:27:36.853Z; the manually
written header 19:27:00Z was minute-level draft time, filesystem time is the exact save evidence.
First actual UI check 2026-11-28T19:30:47.048Z. All six bases/seven categories, source gaps,
anatomy/state/input map, exceptions/counterexamples, numeric tolerances and spatial envelope are there.
Public documentation verification claims were exposed but not accepted as results; no screenshots,
test outcomes or implementation results observed before saving the inventory. Later parent Button
focus observation and post-observation oracle/fixture amendments are preserved in amendments.md.

Accessible sources: Android Developers Dialog (updated 2026-11-10), WAI APG modal dialog, WCAG reflow,
WCAG name/role/value, Base UI Dialog 1.9.0 documentation. MD3 specs returned a JS-required shell;
pinned AndroidX raw request cache-missed. No Figma access/parity claim.

## Execution and invariant results

macOS arm64; Node 26.13.1; Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2; public built package at 7d51532e4ab8785c9ccca063079a47de7272f435. Core 1000x720 light LTR normal/reduced motion; compact 320x480 dark RTL; resize/short 320x220, emulated touch 390x700. Firefox isolated CFFIXED_USER_HOME workaround (Playwright #42768); no physical iOS or assistive technology testing.

Commands: run-audit.mjs first run (raw-results.json/run.log) retained all failures; corrected readiness
run uses the same script with output rerun/. investigate-focus.mjs performs delayed key/ARIA/axe
controls. extra-checks.mjs initially demonstrated stale-fixture/default font; extra-v2-checks.mjs
loads fresh harness-v2.tsx through large-harness.html and proves computed 48/28px text across engines.
veto-evidence.mjs captures typing/Tab consequences. final-probes.mjs checks real wheel/disabled
Escape/forced colors. All actual browser commands ran with the authorized sandbox escalation.
Scripts, raw JSON, unfiltered axe JSON, screenshots and video are retained. Corrected main run:
56 checks; 48 PASS, six veto-focus failures and two WebKit axe failures preserved, with scopes below.
Auxiliary enlarged/focus/production matrix: 45 observations in extra-v2/extra-results.json.

| Invariant | Result / evidence / limits |
| --- | --- |
| DLG-01 | FAIL: controlled visibility and callback counts correct, but settled backdrop-veto focus outside modal, F01. |
| DLG-02 | FAIL for veto editing focus; ordinary keyboard trap, nesting and 24 accepted-close restoration controls PASS. First immediate-guard failures are disproven recorder/oracle timing artifacts, retained. |
| DLG-03 | PASS tested default/named/false/fullWidth cap endpoints and compact normal-size viewport; no MD3 pixel parity claim. |
| DLG-04 | FAIL: 200% theme/320x220 paper chrome clipped with no real wheel recovery, F02. Body/full-screen controls and ordinary prose pass exercised conditions. |
| DLG-05 | FAIL enlarged short layout readability; viewed basic/dark RTL/full-screen/forced-colors normal-size states otherwise readable. |
| DLG-06 | PASS scoped basic entry/exit viewport envelope and scrim coverage across all 3 engines/preferences. All 12 corrected recordings nontruncated, adequate paired samples, worst gap 27ms; normal entry 31/50/32 observed poses. Native animation screenshots and decoded video frames actually viewed. Standard scheme/full-screen envelope not fully tested. |
| DLG-07 | PASS tested keepMounted hidden/inert-to-Tab and typed-value persistence; 24 closure controls include kept/unkept. |
| DLG-08 | PASS ordinary hidden/constrained ancestor and nested Dialog behavior across core matrix; explicit custom-host/Popover/transformed-clipping combinations UNVERIFIED. |
| DLG-09 | PASS inside-to-outside drag, accepted outside press and repeated open/close in tested Chromium scopes; persistent veto focus separately FAIL. |
| DLG-10 | PASS native Enter submit exactly once and accepted-close root scrolling recovered; nested modal scroll ownership not exhaustively remeasured. |
| DLG-11 | PASS named root/modal/inert ancestry in exercised fixtures; related unnamed WebKit guards UNVERIFIED under DLG-13. |
| DLG-12 | FAIL enlarged-theme integration; normal dark RTL/compact all engine/preference combinations, portrait-landscape full-screen resize and production Next controls pass tested scopes. |
| DLG-13 | UNVERIFIED actual VoiceOver impact: repeated WebKit axe + ARIA unnamed button nodes versus intentional upstream workaround; F03 investigation. |

Spatial data: rerun/*-entry-motion.json and *-exit-motion.json, geometry in rerun/raw-results.json.
spatial-summary.json rechecks all four scrim attachments (top/left/right/bottom) plus popup containment
against the original recorded frames; all six entry contexts have adequate paired samples and zero violations.
Permitted overshoot was not globally prohibited; basic surfaces had ample final gutters and merely
had to stay within viewport while mounted. Hidden/missing frames are handled by utility coverage;
no truncation/large gaps in corrected recording. Reduced-motion exit may be instant, so full
normal interpolation is not required there. Native decoded main-page frames viewed after an initial
incorrect blank auxiliary-page selection; that initial failure is retained under native-frames/.

## Anomaly investigation

- A01: Tab wrap immediately showed a non-popup focus guard, not a background control. 150ms and
  eventual assertions show every step returns inside across all engines/preferences. Source-supported
  asynchronous guard handoff; initial assertion was too early, corrected with preserved failure.
- A02: full-screen x=6.4 and blank endpoint screenshots came from pre-entry transform/opacity.
  Existing shared waitForOverlayEntry made settled x/y=0 and correct full viewport geometry. No
  product defect; initial results remain available and cannot count as endpoint verification.
- A03: rejected backdrop dismissal leaves BODY focused even after 200ms, consistent all engines.
  Native typing is lost and next Tab reaches confirm; F01 confirmed, no timing exception applies.
- A04: WebKit anonymous guards are deliberate Base UI VoiceOver workaround but axe/ARIA discrepancy
  remains. Actual AT unavailable => F03 investigation/UNVERIFIED, no rules disabled or exemptions invented.
- A05: larger-text fixture initially had wrong token names, then stale Vite transform. Computed style
  checks and new module filename resolved fixture issue; no ThemeProvider bug inferred. Fresh doubled
  sizes expose F02. Real wheel cannot reveal title/Cancel; Tab can recover Cancel, explicitly limiting impact.
- A06: relayed Button close-focus observation not reproduced in settled 24-combination independent
  matrix or production Next. Keep reviewer-specific condition UNVERIFIED rather than claim a general
  Dialog restoration defect. Explicit focus refs also pass.
- A07: documentation denies breakpoint maxWidth despite later section/type/runtime support: F04.

## Component checklist

| Category | Status | Evidence / limits |
| --- | --- | --- |
| Functional correctness | PASS | Controlled ownership/event counts, form submit, keepMounted, refs and width-cap controls in rerun/raw-results.json; disabled Escape final-probes.json. Scoped to exercised props. |
| Behavioral correctness | FAIL | DLG-F01 persistent focus outside modal after veto; nested/accepted dismissal controls pass. |
| Visual correctness | FAIL | DLG-F02 viewed enlarged-dialog-comparison.png; normal/dark RTL/full-screen/forced-colors images viewed. Exact MD3/Figma parity UNVERIFIED. |
| Motion correctness | PASS | DLG-06 entry/exit actual geometry, 12 nontruncated recordings, paired samples and max gap <=27ms in corrected run; normal entry has 31/50/32 poses in Chromium/Firefox/WebKit; reduced has no finite transition requirement. Viewed intermediate native screenshots and decoded Chromium video frames. Full-screen intermediate envelope, standard scheme and velocity preservation UNVERIFIED. |
| Layout stability | FAIL | DLG-F02 short enlarged chrome clips despite static endpoint; ordinary full-screen resize, paper/body and sampled basic motion bounds pass in covered scopes. |
| Accessibility | FAIL | DLG-F01 modal focus contract violation; DLG-F03 WebKit anonymous guard investigation remains UNVERIFIED. Chromium/Firefox unfiltered axe clean; manual modal/name/inert checks exercised. |
| Keyboard interaction | FAIL | Veto loses editing focus/typing; ordinary 14-step Tab/Shift+Tab and 24 close-restoration combinations pass after native settlement. |
| Touch interaction | PASS | Chromium emulated touch 390x700 open/cancel actual taps; physical touch/iOS, virtual keyboard and OS back gesture UNVERIFIED. |
| Responsive behavior | FAIL | DLG-F02 at 320x220 with 200% theme; compact 320x480 and full-screen landscape resize controls pass. |
| Integration | FAIL | Enlarged-theme integration DLG-F02; ordinary constrained ancestor, nested Dialog and native form pass. Explicit custom-container/Popover/transformed-host combinations UNVERIFIED. |
| Theme compatibility | FAIL | 200% theme DLG-F02; light/dark token inheritance and forced colors inspected. Other brands/custom motion standard scheme UNVERIFIED. |
| RTL | PASS | All 3 engines x normal/reduced at 320x480 dark RTL constrained parent; inherited dir and real Cancel work. Extended localization matrix UNVERIFIED. |
| SSR and hydration | PASS | Production /dialog server HTML anchors/no popup plus actual RSC-authored content after hydration and close restoration all 3 engines, no observed pageerrors; extra-v2/extra-results.json. Broader streaming variants UNVERIFIED. |
| RSC compatibility | UNVERIFIED | Parent orchestration/package-check-recheck.log passes packed ESM/theme imports/client boundaries; http-tests.log 14/14. Production Dialog composition exercised. Did not independently exercise every streaming/dynamic direct-import boundary. |
| Browser compatibility | FAIL | Actual Chromium 156.0.8078.4/Firefox157/WebKit27.2; DLG-F01/02 reproduced all, WebKit guard investigation. Actual branded Safari/physical iOS/Windows/Linux UNVERIFIED. |

PASS values apply only to expressly tested scopes. Confirmed failures dominate affected rows;
unexecuted variants/platforms in those rows remain UNVERIFIED, never implicit PASS.

## Findings and handoff

- DLG-F01: Keep focus inside a controlled Dialog when backdrop dismissal is vetoed — confirmed, medium/P2; DLG-01, DLG-02. Full reproducible description, sources, proposed acceptance/regressions and evidence in findings.json.
- DLG-F02: Provide a scroll fallback when enlarged Dialog chrome exceeds a short viewport — confirmed, medium/P2; DLG-04, DLG-03, DLG-05. Full reproducible description, sources, proposed acceptance/regressions and evidence in findings.json.
- DLG-F03: Investigate unnamed WebKit focus-guard commands without breaking VoiceOver containment — investigation, medium/P2; DLG-13, DLG-11. Full reproducible description, sources, proposed acceptance/regressions and evidence in findings.json.
- DLG-F04: Make Dialog maxWidth documentation consistent with the supported public API — confirmed, low/P3; DLG-03. Full reproducible description, sources, proposed acceptance/regressions and evidence in findings.json.

No fixes or independent fix re-verification in scope. Baseline candidates/signoff: UNVERIFIED/not
requested; no baseline updates or approval submitted. Parent creates/deduplicates Issues and hosts
relevant images. New local invariants, not fabricated seed-registry mappings; the parent can promote
requirements in future implementation work. Methodology gaps: 
- QA readiness must prove entry has started/settled; no-running-animation alone can pass before animation registration and produce transparent endpoint evidence. Existing waitForOverlayEntry correctly addresses this.
- Shared Vite serves stale transforms for modified diagnostic modules under ignored test-results; fresh module filenames and computed prop/style verification were required.
- Immediate activeElement assertions misclassify rAF focus-guard handoff; retain event/frame timing and verify actual background escape rather than blanket popup.contains at every transient.
- Large-text fixtures must assert actual computed enlargement; non-existent token names and stale transforms otherwise produce false PASS.
- locator.scrollIntoViewIfNeeded can programmatically scroll overflow:hidden and conceal pointer reachability failures; test actual wheel/hit geometry.
- The seed requirement inventory has Dialog integration references, not comprehensive Dialog-specific invariants; existing Dialog.browser tests do not cover genuine enlarged short chrome, persistent veto focus, or WebKit guard AT semantics.
- Native video may contain blank short auxiliary pages created by axe; selecting earliest artifact by mtime did not select the main-page recording. Video-to-page/scenario mapping should be explicit.
- Unfiltered WebKit axe findings may intersect deliberate upstream AT workarounds; real assistive technology verification is necessary to resolve the competing rationale without suppressing rules.

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/dialog/chromium-no-preference-basic.png
- test-results/ui-review/2026-11-28/dialog/chromium-no-preference-dark-rtl-320.png
- test-results/ui-review/2026-11-28/dialog/chromium-long-paper-220-before.png
- test-results/ui-review/2026-11-28/dialog/chromium-large-short-paper.png
- test-results/ui-review/2026-11-28/dialog/chromium-full-screen-320.png
- test-results/ui-review/2026-11-28/dialog/rerun/chromium-no-preference-entry-0.png
- test-results/ui-review/2026-11-28/dialog/rerun/chromium-no-preference-entry-2.png
- test-results/ui-review/2026-11-28/dialog/rerun/firefox-no-preference-entry-1.png
- test-results/ui-review/2026-11-28/dialog/rerun/webkit-no-preference-entry-1.png
- test-results/ui-review/2026-11-28/dialog/rerun/chromium-no-preference-dark-rtl-320.png
- test-results/ui-review/2026-11-28/dialog/rerun/chromium-long-paper-220-before.png
- test-results/ui-review/2026-11-28/dialog/extra-v2/chromium-enlarged-220-paper.png
- test-results/ui-review/2026-11-28/dialog/extra-v2/firefox-enlarged-220-paper.png
- test-results/ui-review/2026-11-28/dialog/extra-v2/webkit-enlarged-220-paper.png
- test-results/ui-review/2026-11-28/dialog/webkit-no-preference-focus-investigation.png
- test-results/ui-review/2026-11-28/dialog/rerun/chromium-full-screen-landscape.png
- test-results/ui-review/2026-11-28/dialog/native-frames/frame-06.png
- test-results/ui-review/2026-11-28/dialog/native-frames/frame-12.png
- test-results/ui-review/2026-11-28/dialog/native-frames/chromium-entry-01.png
- test-results/ui-review/2026-11-28/dialog/native-frames/chromium-entry-10.png
- test-results/ui-review/2026-11-28/dialog/native-frames/chromium-entry-20.png
- test-results/ui-review/2026-11-28/dialog/veto-before-outside-click.png
- test-results/ui-review/2026-11-28/dialog/veto-after-outside-click.png
- test-results/ui-review/2026-11-28/dialog/enlarged-dialog-comparison.png
- test-results/ui-review/2026-11-28/dialog/enlarged-short-after-real-wheel.png
- test-results/ui-review/2026-11-28/dialog/chromium-forced-colors.png

All other generated images/videos were captured, not automatically visually approved. Full native
video playback/all frames were not viewed; selected decoded native frames and listed intermediate
screenshots were inspected. Screen-reader semantics never inferred from screenshots alone.

## Unverified scenarios and limitations

- Full Figma or exact MD3 JS-only token parity; pinned AndroidX raw fetch unavailable.
- Actual VoiceOver/NVDA/JAWS, physical touch/virtual keyboard and real iOS/Safari.
- Canonical Linux visual baseline comparison/human baseline approval, Windows browsers.
- Every custom-container/Popover/transformed portal stress combination, every standard-motion/full-screen intermediate envelope, all brand/localization combinations.
- Full performance benchmarks, velocity-preserving retargeting, exhaustive streaming/RSC boundary matrix.

Parent package-check-recheck.log passed 1715 packed files and ESM/theme/client boundaries; parent
http-tests.log passed 14/14 after fresh build. This supports the stated production/boundary evidence
but is not complete Dialog streaming/AT or MD3 visual conformance. Runtime performance benchmarking
was not executed and is UNVERIFIED; no performance defect invented from source style choices.


## Official-source closure / post-discovery exposure — 2026-11-28T23:28:08.792Z

Parent's bounded followup exposed successful exact MD3 browser access and independent DCT optional-ARIA
controls. source-closure-plan.json mechanically records exposure at2026-11-28T23:26:15.336Z, before any
new library-component observation. Initial inventory and every historical result remain unchanged.

Actual Chromium156.0.8078.4 rendered exact Dialog specs/guidelines/accessibility articles with HTTP200
and complete article headings/tables, at23:26:19.462Z/23:26:22.364Z/23:26:26.145Z. Direct HTTPS retrieved
pinned DialogTokens v0_210, ScrimTokens v0_117 and AlertDialog.kt at revision
89d9aa6a5b9fc6e4847002be42f3c6891b091c9e, all HTTP200. Earlier text-tool shell/cache miss is a historical
tool limit, NOT current source unavailability. Sanitized source-access-control.json records exact
URLs, readiness/status/times/revision/hashes and short paraphrased facts; whole downloads remain
local-only under source-local/. Some guideline media requests failed/aborted; all text sections and
measurement tables loaded. No unviewed image/video parity or Figma claim.

Reconciliation: nominal280–560dp width/28dp shape and token roles corroborate DLG-03/05. Guidance
retains active modal focus and usable pinned title/actions during internal scrolling, corroborating
DLG-F01/02. The200% accessibility headline allowance is up to4lines on Android; original enlarged
fixture has3lines, so no post-hoc overlong-title exemption applies. Full-screen width/large-screen
usage language needs platform/adaptation interpretation; no new universal cap rule was imposed.
No accepted invariant, tolerance or expected outcome changed, so **no new product UI rerun** or
full-matrix repetition was needed. Finding count/confidences stay4:2confirmed UI,1documentation,
1upstream investigation. WebKit guard remains UNVERIFIED without actual VoiceOver.

Optional description lead: independent DCT controls already reproduce omitted=>paragraph ID,
undefined=>no attribute, explicit string=>caller ID. Explicit native string override is legitimate.
Public Dialog/APG/MD3 guidance permits optional description and does not prescribe undefined-key
precedence. Installed BaseUI merging explains mechanism but cannot define the library contract.
This stays an open policy/documentation hypothesis, **not a confirmed DCT/description defect**;
no duplicate UI repetition or new Issue recommended absent an agreed policy. Functional checklist
now UNVERIFIED for that newly exposed policy question while old scoped functional checks stay PASS.
Integration retains existing FAIL plus this additional UNVERIFIED limit.
