# RangeCalendar independent UI QA report

Task: comprehensive catalog audit/backlog, no fixes, original request in `../orchestration/original-user-request.md`.
Public scope: inline coordinated range selection and inherited Calendar contracts, overlay parts integration only.
Worktree HEAD: `7d51532e4ab8785c9ccca063079a47de7272f435`; reviewer `qa_range_calendar`.

## UI Invariant Discovery — complete before testing

Initial inventory: immutable [initial-inventory.md](initial-inventory.md), saved 2026-11-28 20:33 UTC.
First actual UI check: 2026-11-28T20:35:02.822Z, built Storybook real Chromium (`storybook-probe.json`).
Exposure and all six discovery bases/seven categories/anatomy/counterexamples/decision criteria are in the inventory.
No existing test outcomes/screenshots were read before discovery. Local public docs included verification descriptions;
these were explicitly recorded as exposure and excluded as correctness authority. Official Material web specs were JS-only;
Android guidance/APG/WCAG/MUI API readable; pinned AndroidX raw fetch failed; no Figma parity claim.

## Inventory amendments and diagnostic corrections

| Revision/time | IDs | Timing/trigger | Rationale/correction | Preserved evidence and rerun |
| --- | --- | --- | --- | --- |
| A1 2026-11-28 20:39 UTC | RC-S02 | After first UI observation: end-before-start fixture waited for an offscreen February day | End editing legitimately anchors initial window to existing March end, per public contract. Add explicit `currentMonth=2024-02-01` to isolate ordering rather than anchor choice. Invariant unchanged. | `audit-results-attempt1.json`, canceled locator wait and subsequent interrupted-browser errors are recorder artifacts, not product defects; full affected run rerun. |
| A2 2026-11-28 20:39 UTC | RC-G01 | Before numeric header-control assertion; source review found ambiguous phrase “56px navigation” | Public appearance paragraph may mean 56px header while each button uses 48px grid track; 56px target expectation remains UNVERIFIED pending independent numeric source. Do not fail merely on this wording. Ordinary day48/circle40 and spatial relationship criteria remain. | Initial inventory preserved; no target-size assertion failed or relaxed. |
| A3 2026-11-28 20:43 UTC | RC-S04 | After only-end crossing exploration | Original inventory overgeneralized “editable endpoint” to forbid counterpart changes. The explicit ordering rule says an end before start begins a new partial range; MUI v9.18 API says available positions controls which position can be selected next and causes immediate finish. Therefore counterpart preservation applies to ordered edits; crossing retains the explicitly documented reset rule. Exact outcome `[earlier,null],finish` is supported by these combined rules, rather than treated as a confirmed defect. | `advanced-results.json` only-end-crossing retained; no original failed assertion. In-order single-end/start controls already passed. |
| A4 2026-11-28 20:43 UTC | RC-S05, RC-N02 | After fixture timeouts | disableFuture clamps the visible two-panel window before March; use today2024-02-15 and February16 to test a visible future date. Closed overlays legitimately do not mount RangeCalendar; await harness version then explicitly open Dialog/Popover. No component invariant changed. | First failures retained in `audit-results.json` and `advanced-results.json`; corrected checks in advanced/investigation results passed. |
| A5 2026-11-28 20:44 UTC | RC-M03 (new motion/integration) | **Discovered after observation:** stale outgoing frames reappear when reduced-motion media is removed | Derived UI rationale: after a month change has completed with reduced motion and no navigation/selection remains pending, a preference change may govern future motion but must not replay a completed page change or displace the current date grid. It creates unrequested motion and briefly replaces settled date content. Legitimate counterexample: toggling during an ongoing normal transition may abort/change that transition; this scenario waits700ms, beyond documented375ms. No overshoot constraint imposed on unrelated components. | Preliminary `investigation-results.json` reduced-toggle-stale + viewed `reduced-toggle-70ms.png` retained. Targeted follow-up will record actual paired rectangles/native frames after media change, contrast normal-settled control and verify unchanged month/value logs. |
| A6 2026-11-28 20:44 UTC | RC-L01 | After font-size measurement | Parent `font-size:200%` does not enlarge Calendar rem typography; that case is not enlarged-text evidence. Set document root font-size32px (200% of default16), verify actual computed font, then evaluate information/operability under the same no-overlap rationale. | Earlier `large-text-long-controls` artifact retained as ordinary-size labels; corrected run planned. |
| A7 2026-11-28 20:45 UTC | RC-M03 | Before prop-toggle control, parent requested cleanup discrimination | Extend the same settled-motion invariant to `reduceAnimations=true→false`; a completed suppressed animation has no pending navigation to replay. Use immutable harness-v2.tsx/HTML with a state setter and version marker, avoiding Vite ignored-directory cache. | Record paired rectangles and native screenshot in prop-toggle control; do not infer Calendar behavior from shared source alone. |
| A8 2026-11-28 20:48 UTC | RC-M02/RC-L01 | After extra dark/narrow reduced recording had12 spatial violations at one sample | At208ms, recorder viewport was1×1 and every affected width collapsed to0; adjacent samples were1280×950 and width296. This coincides with a full-page screenshot. Hypotheses: screenshot device-metric manipulation, browser bug, product resize handling. No samples discarded and no envelope weakened. Rerun same configuration without screenshots during recording; capture after stopping. | Preserve `dark-narrow-reduced.json` + original analysis. Mark this recording UNVERIFIED until control; source has no RangeCalendar viewport mutation. |
| A9 2026-11-28 20:49 UTC | RC-V01 | **Discovered after observation:** touch/Firefox/WebKit screenshots show pale new endpoints immediately after input | Existing4.5:1 enabled16px text criterion applies to selected endpoint text. Investigate the intermediate color state, rather than accepting a transition token as justification. WCAG contrast-minimum understanding page consulted; disabled-text exception does not apply. Before run, method: record actual computed foreground/pseudo-background each real rAF, compose alpha over range-band+Surface colors, calculate sRGB contrast, verify enabled/selected and stable geometry, view native image during color interpolation and a settled control. Capture outside full-page resize to avoid A8. | Prior `touch.png`, `firefox-core.png`, `webkit-core.png` retained. This is RangeCalendar endpoint integration evidence, not a separate independent CalendarDay audit; parent owns cross-owner consolidation. |
| A10 2026-11-28 20:58 UTC | RC-M02 | After reduced data/DOM review; clarification recorded explicitly at final report review | Initial shorthand “remove outgoing frame” was stronger than the source's explicit “hide the outgoing frame.” Nonrendered `display:none` inert/aria-hidden DOM is allowed under reduced motion. This is supported by the public source already read before observation; it does not justify later replay under RC-M03. | Original reduced recording/DOM retention preserved; no cleanup assertion was silently removed. Reduced presentation PASS remains narrow; RC-M03 dynamic-toggle FAIL unchanged. |

### RC-M03 verification contract (before targeted follow-up)

Use real time. Start with reduced motion, navigate February→March and wait700ms. Save current viewport
DOMRect; toggle to normal without input. For the next550ms, incoming x/y/width/height remain within0.5px
of settled bounds; no rendered outgoing frame, no second month or selection event; header/root/sibling fixed.
Use shared recorder/spatial utility, ≥3 samples, ≤50ms maximum gap, no truncation. View native frame(s).
Normal-settled control toggles reduce→normal after normal animation has ended, to discriminate stale-state
retention from an unavoidable media-change repaint. Repeat reduced-first case once. A demonstrated pose
outside the fixed envelope + native picture is a confirmed derived-invariant violation even without a
known root cause; inadequate sampling remains UNVERIFIED.

## Execution and invariant results

Inventory used: initial v1 plus A1–A10 above. No initial criteria were overwritten. Extra screenshots/native
frames were inspected after each significant run. All component consumers use the built public package.
No product source, tests, thresholds, documentation or baselines changed; diagnostics only.

Environments: macOS arm64, Node26.13.1/npm11.20.0 via asdf; Chromium156.0.8078.4, Firefox157.0,
WebKit27.2. Browser locale en-US/timezoneUTC; harness inputs fix today/reference to2024-02-29/2024-02-01
unless a case overrides them. Storybook intentionally uses its documented2026-11 dates. Firefox used
the brief's isolated `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-range-calendar` workaround;
native Temporal, Temporal-aware Intl and getWeekInfo were available in all three engines.

Main execution: `asdf exec node` on `story-probe.mjs`, `audit.mjs`, `advanced.mjs`, `investigation.mjs`,
`targeted.mjs`, `prop-toggle.mjs`, `motion-extra.mjs`, `motion-extra-control.mjs`, `color-control.mjs`,
`color-no-capture.mjs`, `color-efficient.mjs`, `color-video.mjs` in this directory. Shared static services
6106/6206/3100 were reused; no builds or root suites. Shell browser/network commands required authorized
sandbox escalation after initial local fetch failed EPERM; subsequent calls succeeded.

The main audit has43 cases/39 explicit checks, all executed assertions PASS, plus separate drag/motion/
touch/overlay/production/boundary controls. These green checks did not decide the findings below.
Two initial fixture waits failed: March/Future date offscreen and closed overlay not mounted. Both
original failures remain in raw diagnostics; corrected scenarios passed. The interrupted first batch's
closed-browser errors remain in `audit-results-attempt1.json` and are not component failures.

| Invariant | Status | Expected vs observed / actual evidence | Limits |
| --- | --- | --- | --- |
| RC-S01 | PASS | Empty start emits partial, end emits finish, position start→end→start, ISO callbacks once; default Temporal callback objects confirmed. `audit-results.json` empty-completion/temporal-callback, all3 engine core. | Exhaustive Temporal input types not run. |
| RC-S02 | PASS | End-before-start, start-after-end, same-day, rejected reversed external tuple obey documented rules. audit boundary cases + `investigation-results.json` reversed-external. | Invalid runtime input shapes beyond reversed ISO pair not tested. Intentional RangeError is caught by fixture boundary and logged. |
| RC-S03 | PASS | Held controlled value/position remain owned by caller; echo consumer updates; external August tuple recenters without synthetic selection. audit controlled cases + investigation controlled-external. | No uncontrolled/controlled mode switching guarantee inferred. |
| RC-S04 | PASS | In-order start-only/end-only finish while counterpart retained, asymmetric disable predicate, disabled interior allowed. Crossing result matches explicit ordered reset rule with A3 correction. | Empty available list remains outside resolved public contract. |
| RC-S05 | PASS | min=max sole enabled day, past/future boundary inclusive, coarse month/year/all-day predicates, readOnly navigation/no changes/no previews, disabled controls, named loading statuses. audit + corrected future/readonly-hover. | Async availability is not promised; predicate performance budget not measured. |
| RC-I01 | PASS | One coordinated day tab stop; Feb29→Mar1 uses visible panel without shifting February; actual Tab passes previous→one day→next→outside; header reentry available. audit keyboard + investigation native-tab-cycle. | Actual screen reader interaction not run. |
| RC-I02 | PASS | Arrows/Home/End/Page/Shift+Page, weekend skip, Enter/Space, no focus-only selection; RTL Right→previous date. audit keyboard cases. | Exhaustive leap/year clamps delegated to Calendar owner; this range run includes leap-Feb boundary. |
| RC-I03 | PASS | Mouse drag emits no early value, commits once on up, cancels safely on injected pointercancel, crossing stays ordered; disableDragEditing suppresses; touch taps complete twice without drag. advanced + touch viewport proof. | Cancellation was synthesized during real mouse gesture; physical pen/touch/OS cancellation unavailable. |
| RC-I04 | PASS | Forwarded CalendarDay slot receives date/props; preventDefault veto works; disabled override cannot enable predicate-disabled day. Root id/data native attributes preserved; actual production “Check calendar refs” action marks Travel dates root `data-ref-checked=true`. audit slot cases + `final-checks.json`. | Deliberately broken consumer slot forwarding is outside contract. |
| RC-G01 | UNVERIFIED | Default day buttons48×48, panel360, header56, controls48; headings center, only outer nav visible, no duplicate outside-date buttons in two panels. viewed Storybook + geometry-default + RTL. | “56px navigation” public phrase is ambiguous (A2), pinned numeric source unavailable. No56px-button conformance claim. |
| RC-G02 | PASS | Bands join per week; endpoint circles/one-day state; fractional347.5px preview has continuous per-week dashes and stable columns; forced-color preview boundary visible. viewed fractional-preview/forced-preview/dark/RTL. | Pixel-perfect Figma/dash-length algorithm not claimed; geometry and actual image review used. |
| RC-L01 | PASS | 3→2→1 wrapping,320px viewport no horizontal overflow, resize preserves selection, readable enlarged32px day labels/28px headings, six-week reserved height stable during paging. audit + targeted text200 + investigation viewport320. | Following-content overlap in enlarged screenshot belongs to fixture's fixed40px `#after`; RangeCalendar contains no clipped glyph/overlapping control. Original narrow screenshot-recorder run invalidated by A8; capture-free control passed. |
| RC-M01 | PASS | Light forward/back/RTL forward first-panel envelopes; dark back and RTL back both-panel envelopes, fixed headers/weekdays, coupled day containment; opaque adjacency with real intermediate poses. outgoing inert/aria-hidden, removed on normal finish. shared motion JSON/extra results and viewed native screenshots. | Tested real clocks/representative dimensions. No sub-frame certainty or physical velocity preservation. |
| RC-M02 | PASS | Reduced prop/media hide outgoing frames (DOM retention permitted by explicit doc), no travel; rapid6next/3previous settles May/June,1day stop, no normal outgoing. narrow/dark capture-free reduced control passed. | Initial wording “remove outgoing” means remove from presentation, not require DOM removal: doc explicitly says hide. Dynamic reenable governed by new RC-M03, which FAILs. |
| RC-M03 / A5,A7 | FAIL | Suppressed month slide replays upon media or prop reenable without navigation. Both reduced-first repeats + prop control show336px excursion; normal-first settled control0px. Native screenshots viewed, paired geometry adequate. | Direct RangeCalendar proof only. Shared CalendarTransition mechanism identified for parent consolidation; no independent Calendar claim here. |
| RC-V01 / A9 | FAIL | Static light/dark state colors, forced colors, focus and axe contrast pass; selected endpoint transient switches to pale foreground while circle is transparent/pale. Native frames16/17 show20 nearly disappearing; frame18 fills; computed contrast1.23→4.23 then6.08. | Confirmed visible legibility defect in this stable enabled control, not a universal ban on expressive fades or formal whole-library WCAG verdict. Color recorder gaps55–60ms limit exact duration; native video frames actually viewed. |
| RC-A01 | PASS | Named month grids, localized full-date buttons, weekday labels, aria-selected/current/readOnly/disabled and live headings; axe selected case0violations. actual focus/Tab/navigation observed. | Actual AT speech and exhaustive forced-color/browser/a11y combinations UNVERIFIED. |
| RC-N01 | PASS | en-US, Ukrainian Monday weeks, Arabic inherited RTL, ISO53 at2020/2021 boundary, first non-null reference pair, zoned InstantISO converts toFeb29/Mar1. audit + viewed uk-weeks/week-year/RTL. | Finite Gregorian samples only; exhaustive locales/DST/Temporal types not claimed. |
| RC-N02 | PASS | Surface and transformed scroll ancestor; nested Dialog→Popover selects/navigates, no premature close, Escape closes child before parent callback, theme inherited; scrolling makesMar31 visible/hit/selectable. investigation/targeted + nested screenshots. | Parent overlay exit completion/focus return at end of spring is outside this component's independent scope. |
| RC-N03 | PASS | BuiltStorybook CSS automatic, production Next `/calendars` server HTML contains range group/Feb29/month, hydration selection finishes and no mismatch. component retains client directive while root barrel has no client directive. `production-server.html`, advanced production result. | No global package graph/bundling regression suite run; CSS tree-shaking/performance not inferred from Vite. |
| RC-N04 | UNVERIFIED | Core range completion and cross-panel keyboard/one tab stop PASS in Chromium/Firefox/WebKit, styles visually viewed all3. | Advanced exploratory/motion/color matrix primarily Chromium; full3-engine matrix not claimed. |

### Spatial and native-frame evidence

Normal light recordings:20 distinct intermediate x positions each;24 actual paired adjacency samples;
max rAF gaps18.2/18.9/18.3ms (next/previous/RTL next), no truncation/violations. Dark both-panel previous
recordings:19/19 and20/20 intermediate positions, max gaps49.5/19.6ms, all paired rules PASS under the
predeclared50ms limit. Headers/weekdays, viewport widths, day/frame containment were checked in these
both-panel runs. Native intermediate PNGs actually viewed, not transforms alone.

Reduced light max gaps18.4/17.5ms and zero intermediate poses as expected. Dark320px reduced run had
12 violations solely at208ms with viewport1×1; original retained. Capture-free repeat:0violations,
all paired rules adequate, max46.5ms; no samples filtered and thresholds unchanged. This isolates the
1×1 event to capture/infrastructure behavior rather than establishing a RangeCalendar resize defect.

Final focused controls in `final-checks.json`: production root ref mutation succeeded; fixedWeekNumber1
retains all29February dates (5required rows), one-panel outside dates complete weeks; fixed6 multi-panel
configuration renders6rows each and hides duplicate outside days. Root/panels compute transparent,
date-circle pseudo height40px. Empty-selection `band:auto` means an unpainted non-range pseudo-element,
not a selected-band height result; do not use it as40px-band numerical verification.

RC-M03 media repeats each21 violating x samples, max excursion336px (one complete grid width),24
visible-previous samples; max18.3/18.8ms, no truncation. Prop reenable similarly21violations/336px,
max18.9ms. Normal-first control0violations/0px. Violating intervals are raw sample intervals, not exact
continuous durations. Header/month/value logs remain unchanged while grid slides again.

Color controls preserve their55.6–60.3ms gaps. Ordinary snapshot-based axe remains green. Native video
`videos/page@2c46777fb1a086d0f69dbc76c544985a.webm` was decoded without interpolation to45PNG frames;
contact sheet and full frames16,17,18 were viewed. Frames16/17 visibly expose pale20 over range fill,
18 shows its new circle. Computed enabled16px text/pseudo-fill samples repeat1.227:1 minimum, then
settle6.079:1 (alpha composition over band+Surface, no formal claim covering every paint layer). The
white hover layer could only reduce this light-theme contrast further; no claim of complete motion
cadence or exact low-contrast duration. Bundled ffmpeg tile/select filters unavailable (exit234), plain
native decode succeeded; failed commands retained in `video-decode-notes.txt`.

## Anomalies and investigation beyond assertions

- **RC-AN01 (RC-S02/S05/N02), fixture artifacts:** offscreen date waits and closed-overlay mount wait.
  Competing causes were product missing date, anchor constraint, test setup. Public anchor/bounds and
  explicit open controls discriminated; corrected cases pass. Original failures preserved, no product finding.
- **RC-AN02 (RC-G01), source ambiguity:**56px navigation wording versus48px buttons/56px header. Exact
  AndroidX numeric source fetch failed. The stronger56px-button oracle is UNVERIFIED; measured48px day
  targets still satisfy documented ordinary hit geometry. No fabricated numerical source conformance.
- **RC-AN03 (RC-G01/N01), reviewer visual concern closed:** initial commentary queried missingRTL arrows.
  Reopening the original image shows both arrows; cold-load×3, computed visibility and center hit tests
  confirm visible outer controls. Reviewer perception, not a demonstrated disappearing-control defect.
- **RC-AN04 (RC-S04), intended ordered reset / oracle correction:** only-end edit before start emits
  `[earlier,null],finish`. This is the combination of explicit reset ordering and immediate finish for
  one allowed position; MUI describes availability as next-position control. Original overbroad counterpart
  preservation exception corrected transparently in A3; no assertion hidden.
- **RC-AN05 (RC-M03), confirmed defect RC-F01:** suppressed transition retains active/previous; reenable
  replay reproduced twice and by prop, normal-completed control stays fixed. No input/value/month event
  explains replay; source cleanup only on animationend supports cause. FAIL; fix/reverification pending.
- **RC-AN06 (RC-N02), tall nested popup intended scroll:** initial screenshot cuts bottom dates; ancestor
  inspection found overflow auto. Native scroll bringsMar31 into viewport at826–874px and hit-tests true;
  real click selects. This is supported scrolling, not lost content. Screenshot alone would misdiagnose it.
- **RC-AN07 (RC-L01), fixture enlarged text:** parent200% did not change rem day typography; document
  root32px control verifies32px dates/28px headings and selection. Fixed-height40px following fixture text
  overlaps its next button at enlarged size; outside RangeCalendar. No component source changed.
- **RC-AN08 (RC-M02/L01), capture artifact:** isolated208ms viewport1×1 explained12 spatial failures.
  Original data retained; capture-free same case has constant viewport and0violations. Do not count initial
  recording as PASS or weaken criteria; final scope relies on separately adequate control.
- **RC-AN09 (RC-V01), confirmed visual integration defect RC-F02:** pale endpoint appears despite green
  static axe/checks. Competing causes: intended selection fade, disabled styling, stale fixture, normal
  color timing, recorder. Endpoint is enabled, selected/48px stable, same component/marker, default theme;
  native video confirms the visible flash and repeated computed colors explain foreground/fill mismatch.
  Whole-control entrance fades or inactive text would be legitimate counterexamples to a universal
  per-transient contrast assertion; neither applies to an already-visible enabled date whose confirmation
  becomes briefly difficult to read. Treat as a legibility defect with limited temporal measurements,
  not as proof that every expressive color transition violates WCAG. Parent consolidates shared dayStyles.

## Component checklist

| Category | Status | Evidence / scope / limits |
| --- | --- | --- |
| Functional correctness | PASS | RC-S01–S05; finite ISO/Temporal callback/ordering/validation controls. |
| Behavioral correctness | FAIL | Ordinary events/controlled/drag pass; RC-M03 replays completed transition without input. |
| Visual correctness | FAIL | RC-V01/RC-F02 native frames and colors show endpoint confirmation flash; static image review otherwise passed. |
| Motion correctness | FAIL | RC-M01/M02 representative paging pass; RC-M03 media+prop replay confirmed. Color timing completeness remains limited. |
| Layout stability | FAIL | Normal header/root/sibling stable; RC-M03 displaces settled grid by336px on unrelated preference change. |
| Accessibility | FAIL | Axe0violations/manual semantics+keyboard pass; enabled endpoint's observed legibility defect remainsRC-F02. Real AT UNVERIFIED. |
| Keyboard interaction | PASS | One day stop, actual Tab exit, cross panels, navigation, disabled skip, Enter/Space, RTL observed. |
| Touch interaction | PASS | Emulated390×844, actual innerWidth/clientWidth390, viewport meta verified; tap range completes without drag. Physical devices UNVERIFIED. |
| Responsive behavior | PASS | Actual320px viewport no overflow;360/720 wrapping and resize loop;32px text remains operable. Capture artifact corrected independently. |
| Integration | PASS | Public-package Surface/scroll/transform/nested Dialog+Popover and production Next selection. Other overlay lifecycle ownership limited. |
| Theme compatibility | FAIL | Static light/dark/forced colors/preview usable; default light endpoint transitionRC-F02 violates meaningful-state legibility. No blanket all-theme claim. |
| RTL | PASS | Arabic digits/weeks/heading/nav edges, mirrored key, native forward/reverse motion tested; finite locales only. |
| SSR and hydration | PASS | Production HTML and interactive range event; no hydration mismatch in observed route with fixed ISO inputs. |
| RSC compatibility | PASS | Server route imports public RangeCalendar client boundary; server HTML present; root barrel remains server-importable. Full package checks not rerun. |
| Browser compatibility | UNVERIFIED | Core selection/keyboard/style PASS all3; advanced coverage Chromium. Full matrix/realAT not executed. |

## Findings and handoff

**RC-F01 — low/P3, confirmed, RC-M03:** “RangeCalendar replays a completed month slide when reduced
motion is disabled.” Steps: render with reduced preference (or proptrue), next month, wait700ms,
reenable normal motion. Expected settled grid remains fixed until next navigation. Actual336px replay
and old outgoing dates reappear; same month/value. Shared `calendar-transition.component.tsx` cleans only
on native animationend, which does not fire for suppressed animation. Source mechanism shared, other
component validation belongs to its owner. Evidence: reduced-first-control1/2 JSON+PNG,
normal-first-control JSON+PNG, prop-toggle-results/recording/PNG. No fix or re-verification in this task.

**RC-F02 — low/P3, confirmed visual integration, RC-V01:** “Range endpoint text briefly loses
legibility while its selected circle fills.” SelectFeb10 thenFeb20 in ordinary light normal-motion
one-panel range. Expected selected endpoint remains legible while colors change. Actual near-white20
appears on pale range band in native frames16/17 before circle fills; computed1.23:1 minimum versus
6.08:1 settled corroborates. Shared CalendarDay styles change foreground immediately and transition
only pseudo-background. Evidence: native contact/full frames16–18, endpoint-color-video-results,
efficient/no-capture raw controls, intermediate/settled/touch images. No universal transient-contrast or
all3-engine independent conformance claim. Parent merges with CalendarDay owner evidence.

Tests audited after discovery/execution: colocated range browser/unit/type files. Existing range tests
cover ordered selection, preview, keyboard coordination, endpoint validation, drag/cancel,1/3 panels and
basic narrow geometry. They lack dynamic reduced-preference/prop reenable and intermediate endpoint
foreground/fill legibility. No RangeCalendar requirement IDs were present in the seed
`docs/testing/ui-requirements.json`; new local IDs preserve traceability without editing that registry
under this audit-only scope. Recommended regression requirements/acceptance criteria are in findings.json.

Methodology gaps: root/Fonts.ready is insufficient for closed overlays; assert actual rem-scaled font
and mobile innerWidth; shared recorder should treat capture-induced viewport changes as adequacy
signals; static axe is not transient-color signoff. Preserve failed controls instead of filtering them.

Images actually opened are enumerated in `summary.json` (including native contact and full native16–18).
Accessible references are those in initial inventory plus WCAG contrast-minimum accessed during A9.
Material JS web specs and pinned AndroidX file contents unavailable; no Figma access/parity claimed.
Remaining UNVERIFIED: exact56px navigation-button prescription, exhaustive runtime inputs/locales,
physical touch/pen/keyboard/AT, advanced Firefox/WebKit motion matrix, exact transient contrast duration,
global packaging/tree-shaking/performance and canonical Linux visual comparisons.

Baseline candidates and human image/diff review: UNVERIFIED; none generated, no approvals submitted.
Signoff route/human/review/head: none. Audit result **FAIL** for two confirmed defects; no product
fixes authorized, so independent post-fix rerun remains pending. Parent consolidates/uploads evidence
and creates Issues; this agent posted none.


## Focused source/native closure — 2026-11-28T22:49:34.250Z

This addendum supersedes the original source-access limitation and affected checklist scopes. The
completed initial inventory/report/summary/findings are retained unchanged in the original inventory and
`*-before-source-native-closure.*` copies. Initial-inventory hash unchanged: **true**.
Exposure: parent supplied native hidden and Calendar CAL-F05 week-target leads; these are explicitly
post-discovery, not a blind original finding. Pre-check criteria are in source-native-exposure.md, then
sanitized source-access-control.json saved **2026-11-28T22:43:59.269Z** before focused component UI
**2026-11-28T22:44:03.598Z**. No old broad matrix, product source/tests/baselines or GitHub actions rerun.

Actual exact official DatePicker Specs/Guidelines/Accessibility articles were read in Chromium via
component links and article-ready waits; pinned009564af… DatePickerModalTokens retrieved directlyHTTPS200.
The earlier text-tool JS shell/cache miss was an access-method gap, not source unavailability. Specs
currently uses “Tokens & specs,” so the first Anatomy readiness wait was wrong and its timeout is
retained. Initial SPA crop was pale during route paint; corrected Accessibility heading/ancestor-opacity/
font/rAF-ready crops were actually viewed. Source text and image crops stay local, not public issue
attachments. Source-access-control.json records sanitized URLs/status/finalURL/access dates/facts/limits.

Reconciliation: official48×48dp interactive minimum now corroborates local48px event-target criterion;
pinned360dp container/40dp circles/range indicator are consistent with the existing documented web
mapping. A40px circle is not an effective48px hit target. Native modal vertical range navigation,
input/header/action anatomy and official Home/End behavior are distinguished from the documented
transparent inline/multi-panel/APG locale-week/horizontal-page web adaptations. No new exact Figma or
whole-spec parity claim.56px navigation-button wording remains separately qualified.

| New invariant | Chromium156 / Firefox157 / WebKit27.2 | Direct observations / disposition |
| --- | --- | --- |
| RC-NATIVE01 root hidden | FAIL / FAIL / FAIL | Accepted hidden=true; root display:flex360×416, center hit/click emits partial Feb14 range and fresh Tab reaches day. Equivalent bare div hidden is display:none/0rect and skipped. ConfirmedRC-F04. |
| RC-NATIVE03 public day-slot hidden | FAIL / FAIL / FAIL | Supported slotProps.day.hidden reaches native button, but inline-flex48×48 remains visible, center hit/click selects Feb14, fresh Tab reaches it; bare hidden button none/0rect. ConfirmedRC-F05, separate from root. |
| RC-G03 nominal week-number target | FAIL / FAIL / FAIL | Default/no width overrides: panel360, date48 when off; date42 when on, pseudo40. Off center±23px selects14. On -23/+23 selects13/15; center still correctly selects14 while width criterion fails. ConfirmedRC-F03, direct proof not shared-component inference. |
| RC-NATIVE02 function action root | NOT APPLICABLE | No public polymorphic action-root API on RangeCalendar. No casts/invented props used. |

Parent's Calendar/CalendarDay results are consolidation context, not proof of this component. All
controls use fresh immutable closure-consumer-v1 module/marker, actual default styles, no caller display
override; ordinary hidden only. Console/page errors:0. Source/consumer timestamps and actual versions
are recorded in native-contract-control.json.27focused rows (3engines×visible/root/day/6target offsets),
no broad reruns. Screenshots explicitly viewed: Chromium root/day/off+23/on+23; Firefox root/day/on+23;
WebKit root/day/on+23. Rendered selected glyphs caught early may reproduce already-knownRC-F02; they do
not change the separate hidden/hit assertions. Native accessibility-tree exposure, physical touch and
hidden-until-found were not additionally verified.42px is a Material/library48px contract failure, not
a claim that it violates WCAG's24px minimum.

Checklist delta: Functional correctness, Keyboard interaction, Touch interaction, Responsive behavior
and Integration now FAIL for these newly covered supported scopes, while prior passing cases remain
retained. Existing Behavioral/Visual/Motion/Layout/Accessibility/Theme FAILs remain. OverallFAIL.
Existing RC-F01/F02 remain; new RC-F03/F04/F05 are medium/P2 confirmed. findings.json now has5direct
records; parent should merge common mechanisms with Calendar/CAL-F05, CalendarDay and catalog native
hidden findings. No fixes, baseline approvals or Issues created; post-fix independent rerun pending.
