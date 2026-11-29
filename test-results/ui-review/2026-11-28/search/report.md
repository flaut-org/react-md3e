# UI QA report — Search

Task: comprehensive independent library audit/backlog, one dedicated public-component reviewer. Scope here is Search; SearchBar, AppBar and other composition owners are not recursively audited.
Worktree: 7d51532e4ab8785c9ccca063079a47de7272f435; macOS27.2.1 arm64; Nodev26.13.1; Playwright1.64.1. No product changes, fixes or baseline updates were made.
Overall: **FAIL** —3 confirmed medium findings,2 investigations,2 low-priority proposals. No Issues or evidence were published by this agent.

## UI Invariant Discovery — completed before testing

Initial inventory: [initial-inventory.md](initial-inventory.md), initial-v1, saved **2026-11-29T17:35:03.639Z**; first component UI check **2026-11-29T17:37:26.532Z**. The original file is immutable. Prior exposure is recorded there: public design/architecture implementation descriptions and claimed coverage were read, but no existing outcomes/images/traces/audits were used as correctness oracles. No Figma content was accessed.

| Discovery basis | Sources/expectations/gaps |
|---|---|
| Official specification | Exact Search specs/guidelines/accessibility pages rendered HTTP200 in real Chromium at17:33:18–31Z before discovery save; AndroidX pinned89d9aa6… fetched HTTPS200 at17:33:32Z. Live MD3 revision unversioned. Source metadata in source-access-control.json; wholesale references local-only. |
| Component purpose | Freeform query and app-owned results, successful search and cancellation without lost edits. |
| Public contract | docs/components/search.md and SearchProps/SearchBarProps at audited HEAD: state/veto, modal layout, shared forms/reset, exit reactivation, portal resolver. |
| Spatial relationships | Persistent parent footprint, opaque round header, results below/internally scrolling, operable text/actions, background blocking. |
| User interactions | Fresh pointer/keyboard entry, arrows, Enter/IME cancellation, Back/Escape/scrim, exit interruption, disabled/readOnly, native forms. |
| General UI quality | APG modal pattern, public/native input semantics, reading/focus visibility/AA where measurable. WHATWG disabled-fieldset and ARIA standards consulted later to reinforce unchanged native/semantic criteria; no retroactive blind-source claim. |

Anatomy/state/input map and per-invariant preconditions/exceptions/falsification criteria are fully preserved in the initial file. Geometry, layout, motion, visual, state, interaction and integration are all applicable. Numeric contract: endpoint/spatial±1CSSpx, maximum rAF gap50ms, normal≥8 paired samples and≥2 real intermediate poses where geometry differs, reduced motion no interpolation requirement. Decorative spring overshoot is allowed where operative content remains covered/visible; exact decorative excursion is not inferred from tokens. No snapshots/baselines define correctness.

### Planned matrix execution

| Planned case | Executed scope and limits |
|---|---|
| A Storybook/public states | Built default/defaultOpen and clean motion stories run. Loading/retention/disabled/readOnly states exercised through built-package consumer across engines. Their exact Storybook stories were not individually opened:UNVERIFIED. |
| B behavior/forms | All3 engines: controlled/uncontrolled/frozen props, event veto, clear, one named hidden form value, internal/external/reset/canceled reset, fieldset/legend, refs/hidden. |
| C boundaries | All3:320/599/600 widths,900×320, open resize,50 localized results,200% text,240px constrained/clipped parent; narrow fixture control separates fieldset min-content artifact. |
| D motion | Both schemes/normal/reduced, docked/fullscreen/interrupt and equal720px source/target; actual shared recorder/spatial analysis, native video and images. Centered AppBar text trajectory unexecuted:UNVERIFIED; no claim from AppBar source/test. |
| E integration | Parent Dialog/Search and nested Popover Escape, nearest dark theme, custom host before/after Search, scrolling/lock recovery, RTL. No transform-based custom host exception overridden. |
| F touch | Playwright taps open/clear/Back in Chromium/WebKit mobile contexts and Firefox responsive touch context. Corrected effective390px viewport; physical device/Firefox mobile-UA claims unverified. |
| G production | Real production Next/search and/streaming, JS-disabled SSR, RSC200 text/x-component, stable hydrated server children and console. |
| H accessibility/themes | axe/manual names/focus, light/dark/forest/expressive samples, native auto/none forced-color controls, fresh ordinary vsOptionTab WebKit comparison. Actual AT and full contrast/Figma audit unverified. |

### Inventory amendments and retained failures

| Revision/time | IDs | Trigger / correction / source / rerun |
|---|---|---|
| raw/amendments-v2.json (mechanical timestamp) |03/04/06/09/10| Post-observation diagnostic errors: query list included consumer filter; BODY.outerHTML confused focus; fixture lacked lang/results ID; parent Dialog role/name oracle wrong. Preserve behavior-v1 failures. discriminate-v2 itself failed because axe requires explicit browser context; discriminate-v3 corrects the diagnostic and retains failures. Parent finally identified by actual alertdialog name Parent search task, surviving Search Escape. |
| motion-amendment-v2.md,2026-11-29T17:47:54.418Z |08| Post-observation clarification of contradictory initial shell/rotated-button bbox oracles. Source already allows icon rotation/decorative overshoot; replace shell/button containment with actual query/glyph relationships without changing1px/50ms thresholds. Initial negative result-gap rule remains an anomaly; it is not silently marked PASS. Clean Chromium capture started before this amendment and is exploration; Firefox/WebKit captures followed it. |
| Boundary/control correction |01/02/04| Chromium mobile fixture had innerWidth470/clientWidth390 from native fieldset intrinsic overflow despite viewport meta; first touch claim invalid. Minimal consumer rerun has innerWidth/clientWidth/visualViewport/scrollWidth390 and actual taps. controls-v1 hit a transient Vite overlay and timed out; fresh overlay probe empty, controls-v2 full run retained. Shared-service cause not known; no component attribution. |
| Additional official native source |06/09| WHATWG27Nov2026 and WAI-ARIA1.2 accessed via web after observation. Confirms disabled-descendant/first-legend semantics and required names; no criterion weakened or replaced. |
| Stable production capture |11| Initial screenshots caught early transition states and are retained. production-stable-v1 waits1200ms; actual popup geometry/data-start/end/focus and viewed images establish the bounded endpoint claim. |

## Execution and invariant results

Browsers actually run: chromium 156.0.8078.4, firefox 157.0, webkit 27.2. Firefox uses isolated CFFIXED_USER_HOME per the supplied environment control; no real user profile changed. WebKit ordinary Tab skips some bare native controls; OptionTab comparison captures native platform behavior. No browser clock fixtures/animation finishing were used. All checks import the built package; shared source imports are diagnostic utilities only.

Commands: asdf exec node under this directory for source-read, behavior-v1, motion-v1, discriminate-v2/v3, boundary-v2, platform-v2, controls-v1/v2, curve-control-v1, exit-reactivation-v1, closing-state-v1 and production-stable-v1. Full raw logs and scripts are retained. No global build/format/test/output cleaning ran. Diagnostics include failures: broad v1 assertions, axe browser.newPage setup, transient Vite overlay, missing PythonPIL contact composition (replaced with installed sharp), and sampling inadequacy. These do not earn product PASS.

| Invariant / version | Status | Expected vs observed / scope | Evidence |
|---|---|---|---|
|SRCH-01|UNVERIFIED|Default bar360×56; auto599 fullscreen/600 docked, max720 equal-width case and240px parent work.900×320 docked view240px conflicts with nominal2/3 bound213.33px; official min240/max2/3 priority unresolved. Preserve original cap failure; policy proposal only.|raw/boundary-v2.json;raw/controls-v2.json|
|SRCH-02|PASS|Tested ordinary long results scroll internally; input may horizontally scroll; query/actions remain visible at320px and200% text. Resize preserves same native input/query/focus. Corrected constrained parent has no page overflow.|raw/boundary-v2.json;raw/controls-v2.json|
|SRCH-03|PASS|Controlled/frozen query/open, direct updates without request callbacks, clear/change, veto/preventDefault, explicit disabled/readOnly, loading/status/empty and retained child state pass tested cases. Fieldset extension is tracked separately under SRCH-06 FAIL.|raw/behavior-v1.json;raw/discriminate-v3.json|
|SRCH-04|FAIL|Settled input modes and ordinary containment work; WebKit visible enabled ending input loses focus to BODY, dropping real Z/Enter despite promised immediate reactivation. Rapid0ms focus is a separate investigation.|raw/exit-reactivation-v1.json;raw/closing-state-v1.json;raw/controls-v2.json|
|SRCH-05|PASS|Native result actions skip disabled, Down/Up/Home/End and query return work; editable child keys retained; Enter submits once/focuses results, canceled search stays editing. Synthetic composition/paste branches pass; physical IME unverified.|raw/behavior-v1.json;raw/platform-v2.json|
|SRCH-06|FAIL|Exactly one named value and internal/external form submit/reset/canceled reset work in tested scope. Effective fieldset-disabled input has an enabled portaled editing path in all3 engines; first legend and explicit disabled controls distinguish it.|raw/discriminate-v3.json;raw/finding-evidence.json|
|SRCH-07|UNVERIFIED|Viewed contained shapes/readable ordinary text/light/dark/RTL and forced-color fallback. Full contrast/token/Figma parity unclaimed; WebKit actual UA forced substitution unsupported and motion visual coverage qualified.|images/;raw/boundary-v2.json|
|SRCH-08|FAIL|Explicit during-exit keyboard reversal fails in WebKit. Other spatial comparisons show query/icon containment after oracle correction; some50ms cadence failures, WebKit width trajectory, rounded-mask gap and centered trajectory remain UNVERIFIED.|motion-amendment-v2.md;raw/motion-v1-summary.json;raw/controls-v2.json|
|SRCH-09|UNVERIFIED|Named searchbox/dialog/region/status and modal semantics observed; retained hidden content passes. WebKit axe names2 compatibility focus guards; AT impact unverified; rapid-background-focus remains investigation.|raw/discriminate-v3.json;raw/controls-v2.json|
|SRCH-10|FAIL|Late resolver host fails stable callback/reopen controls. Earlier host and nearest theme work; Search child closes before parent; nested Popover Escape and scroll-lock recovery pass tested scope.|raw/controls-v2.json;raw/discriminate-v3.json;raw/boundary-v2.json|
|SRCH-11|PASS|Production SSR/no-JS persistent field and no popup; actual Next RSC response and streamed server children hydrate/interact without console errors or inserted style tags.|raw/platform-v2.json;raw/production-stable-v1.json|
|SRCH-12|PASS|Root/input/view refs point to separate intended DOM; ordinary hidden root matches native control; one named hidden input. Divided style remains a known optional feature proposal. Polymorphic render scenario NOT APPLICABLE: SearchProps has no render API.|raw/behavior-v1.json;raw/discriminate-v3.json;findings.json|

### Spatial evidence and adequacy

Shared recordMotion and analyzeSpatialConstraints used actual synchronized rectangles, not transform endpoints. All initial12 records are nontruncated, with paired relationship samples. Initial open rAF maxima:Chromium43.9–69.7ms,Firefox25–30ms,WebKit25–34ms; clean Storybook maxima74.7/56/66ms respectively, exceeding the unchanged50ms gate. Initial close maxima11–25ms. Those inadequate openings remain **UNVERIFIED**, even after video review. Equal-width720px controls legitimately show no width change, with meaningful header progress; their paired query/icon relationships have zero sampled violations and max gaps18.6/11/28ms.

Initial rules detected approximately2px results-surface overlap during translate/fade, rotating empty Back button bounds and decorative fullscreen shell overshoot. Original failures remain in motion-v1-summary/raw files. Native input/glyph constraints in clean controls show no sampled containment violation. Viewed frames show readable content separated from the header in the inspected samples; rounded-mask/all-frame collision claims remain UNVERIFIED rather than accepting a token/baseline. At final close handoff, recorded header/source offsets are within1px and no sampled simultaneous visible source/header pair was found. This is a sampled endpoint statement, not continuous certainty.

Actual width poses occur in Chromium/Firefox; WebKit’s early jump remains investigation despite its near-target tail. Ordinary native width/inline-size and sampled-easing controls interpolate in WebKit, excluding a blanket unsupported-CSS explanation. Native video sheets were actually viewed. Their labels are video seek offsets; wall/performance/native-video origins are not exactly synchronized, so they cannot prove frame-perfect DOM correspondence. No sub-frame certainty or pixel parity is claimed.

## Anomalies and investigation beyond assertions

- **A01 diagnostic selector/focus oracle:** consumer result-filter value contaminated shared query comparisons; BODY.outerHTML included source markup and falsely implied retained editing. Corrected real element identity/query selectors pass. Raw v1 failures retained; diagnostic artifact, not product defect.
- **A02 fixture/document/role:** missing html lang caused initial axe failure; parent alertdialog name/role assumptions caused false disappearance; missing results ID prevented intended fixture styles. Corrected lang/ID/actual name, settled images and modal controls rerun. Parent stays usable. Diagnostic artifacts, not product defects.
- **A03 effective disabledness:** fieldset/native/first-legend/explicit props controls and real edits confirm search-fieldset-disabled-bypass. Unknown defect attribution is not used to demote this demonstrated violation:FAIL.
- **A04 delayed callback host:** before/after siblings, stable/new resolver identity, reopen and rerender isolate usePortalContainer refresh. Confirmed Search contract failure; parent may merge only independently evidenced shared scopes:FAIL.
- **A05 closing input loss:** exact before/during/eventual state, native key targets, fully settled entry, normal/reduced and pointer controls confirm search-webkit-exit-key-loss. At80ms ending input enabled/read-write/noninert/opaque/tabindex0/hit-testable; source hidden; BODY focused. Delayed final focus itself is allowed; losing explicit immediate reactivation is not:FAIL.
- **A06 rapid guards:**0ms Tab exposes guards/BODY/background in Chromium/WebKit, recovers inside100ms;16/30/60ms stay inside. Background activation/AT impact unresolved. Retained investigation, affected rapid-containment claim UNVERIFIED; ordinary settled keyboard PASS scope does not erase it.
- **A07 shell/gap motion:** initial overly broad bbox constraints conflict with allowed rotation/overshoot. Amendment separates glyph/query from background shell; original failures preserved. Surface-gap mask/all-frame visibility insufficient:UNVERIFIED. No generic no-overshoot exception fitted numerically to measurements.
- **A08 WebKit width:** clean Storybook repeats early360→384 jump while left continues; native sizing/easing controls work. Could be Search sizing/style lifecycle, engine-specific layout or measurement artifact. Keep investigation/UNVERIFIED pending synchronized native paint/minimized reproduction; absence of width poses alone is not a confirmed defect.
- **A09 short-height:**240px exceeds nominal2/3 at320px, yet viewport/actions/scroll remain usable. Official240 minimum/2/3 maximum cannot both hold; pinned AndroidX shrinks minimum. Proposal asks explicit policy, not a claimed normative defect from incompatible bounds. Preserve original nominal-cap mismatch; affected specification claim UNVERIFIED.
- **A10 shared WebKit axe guards:** corrected document reports2 unnamed clipped role-button focus guards. Parent supplied post-discovery shared BaseUI1.9 context; actual scope confirmed here. AT harm and intended compatibility exception not independently established;UNVERIFIED and linked for shared investigation, not a new confirmed AT defect.
- **A11 environment/recorder limits:** transient Vite error overlay, Chromium mobile intrinsic overflow, early production images and contact-tool failure retained. Fresh versioned fixtures and actual viewports correct affected checks. Native video timing/cadence failures remain limits; no acceptance based on a screenshot file existing.

## Component checklist

| Category | Status | Invariants / evidence / limitations |
|---|---|---|
|Functional correctness|FAIL|SRCH-03,SRCH-05,SRCH-06; Controlled/uncontrolled edits, clear, cancellation, one named value, native/external form submit/reset pass in tested scope; fieldset-disabled path fails.|
|Behavioral correctness|FAIL|SRCH-04,SRCH-08; WebKit exit editing/Enter loss. Settled close/reopen, pointer Back/scrim and veto tests pass; ultra-rapid Tab impact unresolved.|
|Visual correctness|UNVERIFIED|SRCH-01,SRCH-07,SRCH-08; 39 images actually viewed; ordinary contained endpoints readable. Exact parity unclaimed, width-motion/rounded-mask/cadence coverage incomplete.|
|Motion correctness|FAIL|SRCH-04,SRCH-08; Documented during-exit key reactivation fails in WebKit. Other trajectory claims remain UNVERIFIED where cadence/intermediate poses are inadequate; no global overshoot prohibition.|
|Layout stability|UNVERIFIED|SRCH-01,SRCH-02,SRCH-08; Tested siblings remain stationary (0px sampled excursion), internal scrolling/viewport endpoints work; short-height policy and uninterrupted intermediate/corner-mask coverage unresolved.|
|Accessibility|FAIL|SRCH-04,SRCH-06,SRCH-09; Effective-disabled editing and WebKit keyboard loss violate operability. Corrected-document axe is clear in Chromium/Firefox; WebKit reports2 unnamed compatibility guards, AT impact UNVERIFIED.|
|Keyboard interaction|FAIL|SRCH-04,SRCH-05; Fresh ordinary/OptionTab paths, settled tab trap, arrows/Home/End and IME-event cancellation exercised. WebKit exit key loss FAIL; zero-delay burst impact UNVERIFIED.|
|Touch interaction|PASS|SRCH-04; Narrow scope: actual Playwright tap opens/clears/Back in all3 engines at390px effective CSS viewport. Firefox desktop responsive touch emulation reports maxTouchPoints0; no physical mobile/device claim.|
|Responsive behavior|UNVERIFIED|SRCH-01,SRCH-02; 320/599/600 widths, short900×320, resize preservation,200% text and240px clipped parent tested; unresolved short-height policy prevents blanket PASS.|
|Integration|FAIL|SRCH-06,SRCH-10; Late portal resolver and fieldset failures. Parent Dialog survives child Escape; nested Popover Escape, internal scroll and scroll-lock recovery tested. Transformed custom hosts are a documented consumer exception.|
|Theme compatibility|UNVERIFIED|SRCH-07,SRCH-10; Light/dark material/forest/expressive examples and normal/reduced schemes exercised; actual forced-color substitution in WebKit unsupported. No exact Figma/complete token contrast audit.|
|RTL|PASS|SRCH-02,SRCH-07; Narrow tested scope: inherited/explicit RTL direction, Arabic label, mirrored Back glyph, long-content compact layout and real entry/dismissal; no exhaustive bidi typography parity.|
|SSR and hydration|PASS|SRCH-11; Production Next SSR persistent input/no popup before JS, stable hydrated server-authored results, no console/hydration errors; style elements0 before/after open.|
|RSC compatibility|PASS|SRCH-11; Actual Next RSC response200 text/x-component contains Search client reference/server-created child; streaming composition interactive. Search intentionally has a client boundary, not claimed pure RSC.|
|Browser compatibility|FAIL|SRCH-04,SRCH-06,SRCH-08,SRCH-10; Actual Chromium156.0.8078.4, Firefox157.0 and WebKit27.2. Shared form/host failures and WebKit exit failure prevent approval. Native WebKit keyboard/forced-color controls qualify platform claims.|

All seven discovery categories and all15 workflow rows are applicable here. A polymorphic-render test is NOT APPLICABLE because the public Search API has no render prop; it is not silently assigned PASS. Physical devices/AT/canonical baseline/Figma/centered AppBar trajectory remain unexecuted and UNVERIFIED.

## Findings and handoff

- **search-fieldset-disabled-bypass** — confirmed,medium/P2,bug: Search opens an editable portal from a disabled fieldset. IDs:SRCH-03,SRCH-06. Reproduction, expected/actual behavior, root-cause certainty, acceptance criteria, regression recommendations and durable-publication-ready relative artifact paths are in findings.json.
- **search-late-callback-container** — confirmed,medium/P2,bug: Search ignores a portal-container resolver whose sibling host attaches later. IDs:SRCH-10,SRCH-12. Reproduction, expected/actual behavior, root-cause certainty, acceptance criteria, regression recommendations and durable-publication-ready relative artifact paths are in findings.json.
- **search-webkit-exit-key-loss** — confirmed,medium/P2,bug: WebKit loses typing and Enter while the Search query is still visibly closing. IDs:SRCH-04,SRCH-08. Reproduction, expected/actual behavior, root-cause certainty, acceptance criteria, regression recommendations and durable-publication-ready relative artifact paths are in findings.json.
- **search-webkit-width-trajectory** — investigation,medium/P2,investigation: Investigate the early width jump in WebKit Search expansion. IDs:SRCH-08. Reproduction, expected/actual behavior, root-cause certainty, acceptance criteria, regression recommendations and durable-publication-ready relative artifact paths are in findings.json.
- **search-rapid-tab-focus-investigation** — investigation,low/P3,investigation: Investigate transient background focus under an uninterrupted rapid Tab burst. IDs:SRCH-04,SRCH-09. Reproduction, expected/actual behavior, root-cause certainty, acceptance criteria, regression recommendations and durable-publication-ready relative artifact paths are in findings.json.
- **search-short-window-height-policy** — proposal,low/P3,improvement: Define the docked Search height policy for short windows. IDs:SRCH-01,SRCH-02. Reproduction, expected/actual behavior, root-cause certainty, acceptance criteria, regression recommendations and durable-publication-ready relative artifact paths are in findings.json.
- **search-divided-style-backlog** — proposal,low/P3,missing feature: Consider optional divided Search presentation for baseline Material compatibility. IDs:SRCH-12. Reproduction, expected/actual behavior, root-cause certainty, acceptance criteria, regression recommendations and durable-publication-ready relative artifact paths are in findings.json.

No fixes were made; independent re-verification after fixes is **UNVERIFIED/required**, using the retained initial contract and amendments, with exploration beyond the known fix. No baseline candidates were generated, approved or submitted; human signoff **UNVERIFIED**. No Issues/assets were posted by this agent.

Existing tests audited after discovery: search.browser.spec.ts and transition/text/content test titles/source. They cover many positive paths, forms and Chromium motion, but lack fieldset/late stable resolver cases and native WebKit in-exit key targets. Some old motion checks pause/finish transitions or assert metadata; those do not establish this audit’s natural intermediate trajectory. Add registry IDs before future regressions; currently no Search seed requirements exist.

### Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/search/images/storybook-closed.png
- test-results/ui-review/2026-11-28/search/images/storybook-open.png
- test-results/ui-review/2026-11-28/search/images/chromium-fieldset.png
- test-results/ui-review/2026-11-28/search/images/chromium-dark-rtl.png
- test-results/ui-review/2026-11-28/search/images/webkit-loading.png
- test-results/ui-review/2026-11-28/search/images/native-sheet-chromium-fullScreen-expressive-normal-1280.png
- test-results/ui-review/2026-11-28/search/images/native-sheet-webkit-docked-expressive-normal-1280.png
- test-results/ui-review/2026-11-28/search/images/native-sheet-webkit-fullScreen-expressive-normal-390.png
- test-results/ui-review/2026-11-28/search/images/native-sheet-firefox-fullScreen-expressive-normal-390.png
- test-results/ui-review/2026-11-28/search/images/native-sheet-chromium-auto-expressive-reduced-390.png
- test-results/ui-review/2026-11-28/search/images/chromium-parent-after-search.png
- test-results/ui-review/2026-11-28/search/images/chromium-boundary-long-320.png
- test-results/ui-review/2026-11-28/search/images/chromium-boundary-text200.png
- test-results/ui-review/2026-11-28/search/images/webkit-boundary-short-edge.png
- test-results/ui-review/2026-11-28/search/images/chromium-v2-fieldset.png
- test-results/ui-review/2026-11-28/search/images/firefox-v2-fieldset.png
- test-results/ui-review/2026-11-28/search/images/firefox-dark-rtl.png
- test-results/ui-review/2026-11-28/search/images/chromium-forced-colors.png
- test-results/ui-review/2026-11-28/search/images/firefox-forced-colors.png
- test-results/ui-review/2026-11-28/search/images/production-server-composition.png
- test-results/ui-review/2026-11-28/search/images/production-streamed-search.png
- test-results/ui-review/2026-11-28/search/images/production-search-stable.png
- test-results/ui-review/2026-11-28/search/images/production-streaming-stable.png
- test-results/ui-review/2026-11-28/search/images/chromium-valid-touch.png
- test-results/ui-review/2026-11-28/search/images/webkit-valid-touch.png
- test-results/ui-review/2026-11-28/search/images/chromium-minimal-custom-stable.png
- test-results/ui-review/2026-11-28/search/images/chromium-minimal-custom-stable-before.png
- test-results/ui-review/2026-11-28/search/images/webkit-clean-storybook.png
- test-results/ui-review/2026-11-28/search/images/chromium-clean-wide.png
- test-results/ui-review/2026-11-28/search/images/clean-native-sheet-chromium.png
- test-results/ui-review/2026-11-28/search/images/clean-native-sheet-firefox.png
- test-results/ui-review/2026-11-28/search/images/clean-native-sheet-webkit.png
- test-results/ui-review/2026-11-28/search/images/webkit-exit-type-after.png
- test-results/ui-review/2026-11-28/search/images/chromium-exit-type-after.png
- test-results/ui-review/2026-11-28/search/images/webkit-closing-visible.png
- test-results/ui-review/2026-11-28/search/images/chromium-closing-visible.png
- test-results/ui-review/2026-11-28/search/images/firefox-valid-touch.png
- test-results/ui-review/2026-11-28/search/images/storybook-defaultopen-stable.png
- test-results/ui-review/2026-11-28/search/images/production-nojs.png

39 images were actually viewed, including native frame contact sheets. Other retained captures are not implicitly visually approved. Wholesale official page text/AndroidX downloads are under source-local/ and **must not be published**. Public-safe access metadata:source-access-control.json. Accessible references:exact official Search specs/guidelines/accessibility, pinned AndroidX URL, APG modal pattern, WHATWG fieldset and WAI-ARIA1.2 as listed in initial inventory/findings/source metadata. No inaccessible Figma comparison is implied.

### Remaining limits and methodology gaps

- UNVERIFIED: Full uninterrupted motion/cadence signoff: initial and clean open recordings exceed the predeclared50ms maximum in some runs; all failures retained.
- UNVERIFIED: WebKit early width trajectory attribution and exact native-frame/DOM timestamp correlation.
- UNVERIFIED: Zero-delay rapid-Tab background-focus user impact; no background activation or actual assistive-technology evaluation.
- UNVERIFIED: WebKit focus-guard axe aria-command-name findings (2 intentionally clipped BaseUI guard buttons) need platform/AT investigation; shared upstream issue owned by parent.
- UNVERIFIED: Short-window min/max height priority remains a policy proposal, not a forced official-oracle decision.
- UNVERIFIED: Physical touch devices, physical IME/paste, actual Safari/iOS and assistive technologies. Composition/paste were synthetic native-event probes; other keys/taps/mouse were browser input.
- UNVERIFIED: WebKit forced-color UA substitution unsupported on this host (CSS.supports false; native auto/none controls unchanged), despite media/query component fallback rendering.
- UNVERIFIED: Centered Search/AppBar text trajectory and every possible custom consumer child/portal containing block were not independently reverified. AppBar is another owner.
- UNVERIFIED: Exact Storybook loading/retained/disabled story variants were not individually opened; those public states were exercised in built-package consumer fixtures across engines.
- UNVERIFIED: No Figma access or pixel/Android motion parity, canonical baseline comparison, physical browser/device coverage or human baseline signoff.
- UNVERIFIED: No production bundle/tree-shaking/performance benchmark; development Vite root imports are not a performance oracle.

- Methodology: The seed registry contains no Search requirement IDs; tests lack fieldset/later-callback-container scenarios and cross-engine in-exit input coverage.
- Methodology: Focus-guard transient/native-platform behavior needs event/focus/hit controls rather than a blanket axe result or instant activeElement assertion.
- Methodology: A whole-record rAF gap can invalidate a motion claim even when endpoints/other segments look correct; retain native video and report sampling limits.
- Methodology: Fixture oracles require explicit HTML language, actual effective CSS viewport, correct DOM selectors/IDs, and proper Dialog role/name. These audit errors were retained and corrected.
- Methodology: Native video seeks need a synchronized origin before claiming exact correspondence to DOM timestamps; contact-sheet times here are video offsets, not frame-perfect DOM alignment.

Browser cleanup: All successful diagnostics explicitly closed browser/context handles. Failed standalone diagnostic Node processes exited. Authorized Search-specific pgrep returned exit1 with no matches, confirming no remaining own diagnostic Node processes; the earlier sandbox process-list failure is retained. Shared services and other auditors were untouched; no broad process kill was used.

Report written 2026-11-29T18:01:29.758Z.
