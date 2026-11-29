# FabMenu independent UI QA report

Task / original requirements: comprehensive independent catalog QA and backlog, as preserved in
`../orchestration/original-user-request.md` and `../orchestration/agent-brief.md`. Audit only; no fixes.
Component purpose/public contract: root FabMenu presents 2–6 related action pills from an owned FAB;
Menu supplies web semantics. FabMenuItem is integration only and has another independent owner.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Reviewer: `/root/qa_fab_menu`. Only this diagnostic directory was written. Parent's issue-template work
was the only untracked product-tree change reported by git status. No component/test/baseline edits.

**Overall: FAIL. Two confirmed medium defects; one low-priority enhancement proposal.**
No fix/re-verification or baseline signoff occurred.

## UI Invariant Discovery — completed before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), v1, all FM-01–FM-18.
The heading's `19:57:01Z` is the preparation timestamp; filesystem birth/mtime proves actual save at
**2026-11-28T19:58:29.881Z**, before the first product UI check at **2026-11-28T20:00:03.375Z** (`smoke.json`).
Prior exposure: public design documents contained implementation/verification claims, disclosed in v1;
no existing test outcome/image/trace was read before discovery. Tests/source were examined afterward.

| Discovery basis | Sources actually accessed / expectations / gaps |
| --- | --- |
| Official specification | Chromium-rendered Material FAB menu specs/guidelines/accessibility, 2026-11-28; text retained in sources.json. Web extractor initially returned JS shells. AndroidX FloatingActionButtonMenu.kt at `33b3d2d28722bf91670634ab0e707192330de497`, HTTP 200 via browser request. Native dp→CSS px adaptation and web Menu behavior distinguished. |
| Component purpose | Related commands must remain selectable/dismissible, with a recognizable originating control and accessible short-window scrolling. |
| Public contract | HEAD docs/components/fab.md, docs/components/menu.md, FabMenu/Menu public types and exports: sizes, callback cancellation, controlled ownership, native refs/button semantics, popup container/theming, finite motion and reserved footprint. |
| Spatial relationships | Shared top trailing corner, preserved wrapper, 8px settled toggle gap, viewport boundary, unscaled glyphs, independent close target; expressive overshoot permitted while these hold. |
| Expected interactions | W3C APG menu-button and menu patterns, documented web adaptation: keyboard, disabled discoverability, selection, Escape/Tab, pointer/touch, outside actions and focus restoration. |
| General UI quality | W3C WCAG Reflow; derived readable wrapping, reachable choices/escape, visible focus, native form safety and theme inheritance. |

Anatomy/state/input map, counterexamples, per-invariant preconditions/exceptions/provenance, all seven
categories, tolerances and planned scenarios are fully preserved in the initial inventory. No category
was inapplicable. Figma and official source videos were not inspected; no Figma/video parity claimed.

### Inventory amendments and clarifications

| Revision / timing | IDs | Observation/trigger | Independent rationale and effect | Preserved evidence / rerun |
| --- | --- | --- | --- | --- |
| v1.1, after observation, 2026-11-28 | FM-03/06 | Broad assertion label FM-02 reported “spatial violations,” although failed rules were popup containment rather than toggle corner. | Per-rule classification is authoritative: toggle corner remains PASS; popup containment/trailing reveal FAIL. Original bounds/tolerances unchanged. Popup-trailing relationship already existed in FM-06; explicitly measured in targeted controls. | All original audit failures retained in audit-results.json; investigation-results.json and native frames reproduce. |
| v1.2, after axe observation, 2026-11-28 | FM-15 | Axe flags aria-hidden focus guards; full-page scan also flags missing main/regions in diagnostic page. | W3C ACT rule 6cfa84, Passed Example 4, explicitly allows sentinels that immediately redirect focus. Installed Base UI 1.9.0 source implements redirection. This is a supported conditional exception, not permission to ignore arbitrary hidden focus. Full-page landmark findings belong to the fixture. | Original axe-open/closed/scoped JSON preserved; real Tab/Shift+Tab and focus traces examined. Root accessibility remains UNVERIFIED for complete screen-reader/guard validation. |
| v1.3, after native review, 2026-11-28 | FM-03/08/18 | A single rAF out-of-bounds rectangle occurs in reduced motion and engines without width interpolation. | Native 25fps controls did not establish painted clipping for those isolated poses. No tolerance widened and no exception declaring them correct. Reduced/other-engine intermediate spatial claims remain UNVERIFIED. Chromium normal clipping independently confirmed. | Raw rAF failures, six native controls and decoded contact sheets retained. |

The utility's incidental 20px maximum popup/close gap was stricter than v1's required non-overlap;
it never failed. No finding depends on that added ceiling. Normal sampling remained 50ms/8 paired
samples/1px; reduced sampling 50ms/2 samples/1px. No thresholds were relaxed.

## Execution and invariant results

Actual environment: macOS **27.2.1**, arm64; Node **26.13.1** via asdf; Chromium **156.0.8078.4**,
Firefox **157.0**, WebKit **27.2**. Firefox used the brief's isolated
`CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-fab-menu`. No user browser profile was touched.

Built Storybook `6106`, public-package Vite diagnostic `6206`, production Next `3100` were supplied by
parent. Harness components imported `@flaut-travel/react-md3e`, never package source. Diagnostic tooling
imports shared recorder/spatial source. Immutable `harness-v1.tsx` and new `portal-control-v2.tsx`
returned explicit version markers and verified actual size/direction/font/container props. No stale HMR
attempt was used as evidence. All motion used real clocks and native animations.

Commands: `asdf exec node` on sources.mjs, smoke.mjs, audit.mjs, investigate.mjs,
extract-native-v2.mjs, focus-followup.mjs, boundaries.mjs, state-proof.mjs and portal-proof.mjs.
All final browser checks completed. audit.mjs collected **159 assertions/observations: 146 passed,
13 failed**, with 46 scenario records and no browser console/page errors. Its process collects failures
without throwing; exit 0 must not be misread as a green suite. Supplementary controls establish the
second defect beyond those assertions. These are diagnostics, not modified repository tests.

Retained diagnostic failures: default sandbox Chromium launch denied Mach bootstrap access (authorized
browser escalation succeeded); first native decoder supported VP8 while recordings were VP9 (installed
1013 decoder succeeded); first post-control axe context was owned by browser.newPage and rejected by
AxeBuilder (newContext rerun succeeded); first portal contact crop exceeded image width by 10px
(corrected diagnostic crop only). A raw native Node `--conditions=react-server` root import failed on
React's absent useEffect export; raw Node does not interpret client boundaries and is not a valid
substitute for Next RSC bundling. Production Next composition was exercised separately; full package
validation remains unexecuted. These failures were not reclassified as component defects.

| Invariant / v1 plus amendments | Status | Expected vs observed / actual scope | Evidence and adequacy |
| --- | --- | --- | --- |
| FM-01 reserved geometry | PASS | 56/80/96 closed sizes; 56 close; wrapper/sibling stable. Inline 96px wrapper and sibling x/y identical before/open/closed. | audit-results.json, state-proof.json; in-flow image viewed. |
| FM-02 toggle corner | PASS | Top/trailing attachment remains within 1px across normal entry/exit, sizes and RTL; leading-side spring overshoot allowed. | Paired recorder/spatial rules, all 9 engine/config motion cases. |
| FM-03 popup separation/containment | FAIL | Resting gap 8px, close hit target and top-edge flip work. Chromium normal entry popup drifts 35.9–40.1px outward, exceeding viewport by 11.9–16.1px in focused controls. | FM-F01; raw rAF + native painted frames. Reduced/other-engine single poses separately UNVERIFIED. |
| FM-04 short/long content | PASS | 320×256 long RTL: first/last focus and scroll work, close hit works, no horizontal page overflow. Emulated real touch scroll reaches scrollTop=588 max then closes. | audit-results.json, boundary-results.json, short images and touch gesture image viewed. |
| FM-05 resize/text | PASS | Open long menu resized 320×568 → 568×256 → 1280×800; 32px actual label text at 320×568 wraps and keyboard reaches last item (scrollTop=1900), close remains hit-testable. | boundary-results.json; narrow enlarged-text images viewed. Native browser zoom itself not exercised. |
| FM-06 normal motion | FAIL | Chromium has many actual width poses; icons remain 24px. Leading growth/overshoot is allowed; trailing travel/clipping violates fixed-edge reveal. Firefox/WebKit have 0→intrinsic jumps. | FM-F01; FM-P01 is explicitly a proposal for documented browser limit. Native entry/exit sheets actually viewed. |
| FM-07 completion/repetition | PASS | Six-item bottom-first reveal and reverse closing seen; exit DOM retained through animation; rapid four interrupted cycles plus final reopen converge and all five conditional actions remain accessible. | motion-quantification.json, rapid.json, audit-results.json; native sequence review. Two-item sub-frame stagger order is not independently resolved. |
| FM-08 reduced motion | UNVERIFIED | No finite motion after 110ms; selection/dismissal work in all engines. Single out-of-viewport rAF sample remains; native 25fps did not resolve paint exposure. | control-chromium-2-mouse-reduce.json and native sheet; no implicit spatial PASS. |
| FM-09 appearance | FAIL | Main light/dark × three color families and forced-colors focus readable, but entry clipping and custom-host wrong palette violate appearance in affected integrations. | FM-F01/F02; theme-contact.png, forced-colors-focus.png and portal comparison viewed. |
| FM-10 state/callbacks | PASS | One action/close request per tested activation, correct native events; controlled prop-only open/close creates zero callbacks. ARIA follows final state. | audit-results.json, state-proof.json, focus-and-outside.json. |
| FM-11 cancellation/control | PASS | Held closed/open and return-false/preventDefault opening/closing consumers obey state owner; canceled action stays open. | Seven controlled/cancellation diagnostic scenarios. |
| FM-12 disabled/children | PASS | Disabled root keyboard inert; disabled item focusable but not activated; fragment/conditional six→five actions retain navigation; hidden popup not operable. | audit-results.json, rapid.json. Invalid children intentionally excluded from supported contract. |
| FM-13 keyboard/focus | PASS | Enter/Space/arrows/Home/End/typeahead/disabled item/Escape/Tab exercised; Escape restores toggle, Tab dismisses. | Three-engine sequences; Shift+Tab returns toggle. Consumer's toggle is last DOM tab stop, so body/browser focus after it is legitimate. |
| FM-14 pointer/touch | PASS | Mouse/touch selection once; actual CDP touch gestures scroll; short close remains available; default nonmodal outside action runs, modal=true blocks that action and dismisses. | audit-results.json, boundary-results.json, focus-and-outside.json; emulation only. |
| FM-15 a11y/native semantics | UNVERIFIED | Named button/menu/items, aria-expanded/haspopup, type=button, refs, no accidental submit, focused images verified. Axe raw reports sentinel rule; fixture landmarks also fail. | Raw/scoped axe preserved; ACT exception supports sentinel rationale, but complete guard/AT validation not executed. |
| FM-16 portal/container | FAIL | Default scopes, constrained/scrolling parent and early supplied host work. Stable callback to later sibling remains ignored after reopen and inherits wrong theme on all three engines. | FM-F02; fresh v2 marker, DOM parent chain and early/late control, portal-proof.json. |
| FM-17 nested overlays | PASS | Escape closes menu before Dialog/Popover, keeps parent, reopens/selects; action can open result Dialog with focus on result control. | audit-results.json; nested/result screenshots viewed. |
| FM-18 browser/server | UNVERIFIED | Actual three-engine keyboard/selection/responsive/reduced smoke and Next SSR/hydration passed. Full motion parity absent; portal defect affects all engines. Root remains directive-free, FabMenu emitted client directive present. | next-fabs-server.html, module-boundaries.json, engine logs. Broader RSC/package/streaming not run. |

### Spatial evidence and native review

The original shared-utility failures are not endpoint checks. Focused normal Chromium control samples:

| Control | Frames / max rAF gap / truncation | Max popup trailing drift | Viewport excursion | Violating sampled interval |
| --- | --- | --- | --- | --- |
| Six, mouse | 115 / 48.5ms / false | 39.375px | 15.375px | 488.2–538.2ms page clock |
| Six, keyboard | 117 / 30.6ms / false | 40.078px | 16.078px | 473.6–523.4ms |
| Two, mouse | 114 / 43.8ms / false | 35.875px | 11.875px | 490.3–539.2ms |

Shared rules use paired popup/wrapper/toggle rectangles, 1px tolerance and unchanged 50ms cadence.
All have adequate sample counts and actual interpolated poses. Glyph boxes stay 24px. Button top/trailing
corner remains attached. Native VP9 video was decoded with bundled ffmpeg 1013 to native PNG frames;
selected entry/exit contact sheets were actually viewed. At native frames 15–16 the normal six-action
control visibly clips pills/text at the viewport edge; settled frame 23 returns to alignment. Annotated
finding image marks the toggle edge green and viewport edge red. No sub-frame or exact duration certainty.

Reduced control: one raw 131.125px viewport excursion; the 25fps native sheet shows a jump to settled
geometry without resolving this instant. Firefox/WebKit likewise have one raw outward sample; absence
of a corresponding 25fps frame is not proof of absence. These remain A02/UNVERIFIED. CSS.supports for
interpolate-size is false in Firefox/WebKit, and their first item widths contain only 0/intrinsic values;
they still fade and remain functionally usable. This is documented limited support, not a fabricated
regression or a reason to declare equivalent motion PASS.

## Anomalies and investigation beyond assertions

### A01 / FM-03, FM-06 — confirmed defect, FM-F01

Observation: popup trailing edge tracks its changing intrinsic width late, causing normal entry clipping.
Competing explanations were deliberate spring overshoot, recorder prepaint phase, diagnostic styling,
or popup-positioning defect. Controls used default springs, real clocks, no ripple, two/six actions,
mouse/keyboard and native video. Reproduces without long text, disabled items or nested overlays.
Native clipping defeats a recorder-only explanation; trailing drift is distinct from allowed leading
growth. Likely coupling between changing popup width and positioner updates, but exact implementation
cause remains an inference. Defect is medium/P2 regardless of root-cause certainty.

### A02 / FM-03, FM-08, FM-18 — unconfirmed paint exposure

Observation: one out-of-bounds rAF pose in reduced mode and engines without intrinsic interpolation.
Could be an actual one-frame flash or a transient before positioning is committed for paint. Real-clock
native 25fps controls did not discriminate that short interval; affected spatial claims remain UNVERIFIED.
Next check: native compositor/high-rate frame capture around the event, paired with rAF/paint timestamps.
No separate confirmed bug is asserted from this alone.

### A03 / FM-15 — supported sentinel pattern; incomplete independent a11y validation

Raw axe reports aria-hidden-focus on Base UI guards, plus fixture landmark/region findings. Scoped axe
still reports guards. W3C ACT Passed Example 4 supports hidden focus bumpers that immediately redirect;
installed Base UI handlers implement that behavior. Real keyboard paths showed no stranded hidden focus.
No test rule was disabled or failure hidden. Full screen-reader and each-guard redirect coverage remain
unexecuted, so broad accessibility is UNVERIFIED. This is not automatically a product issue.

### A04 / FM-16, FM-09 — confirmed defect, FM-F02

The first constrained custom-host snapshot looked functional, but raw popup theme/parent chain revealed
the callback host was ignored. Competing explanations: stale fixture, intended default host, target not
mounted, or resolver timing. Fresh immutable portal-control-v2 shows early target works and late target
exists but is unused, even after reopening, identically in all engines. Both requested targets are dark;
late popup stays light. `MenuPopup` calls `usePortalContainer(container)` without `open`; the hook's effect
watches container/open. A stable callback initially returning null gets fallback scope and no open-change
refresh. The source comment describes refresh-on-open intention. No source was changed. Medium/P2.

### A05 / FM-18 — documented limitation, enhancement FM-P01

Firefox/WebKit native frames show opacity transitions without width-reveal poses; support probe is false.
The design document explicitly limits intrinsic interpolation to supporting engines and claims Chromium
verification. Classify a fallback as low/P3 improvement, not a confirmed cross-browser regression. Keyboard,
touch (Chromium emulation), focus and selection claims retain their exact executed scope.

### Diagnostic/oracle artifacts

Constrained parent scroll can partly clip the consumer-owned toggle itself; popup escapes the clipping
ancestor and remains actionable. Consumer owns trigger placement/scroll visibility; this is not evidence
that the popup clips. The first wrong decoder, owned-context axe, crop error and raw Node RSC probe are
described above and in diagnostic-failures.txt. They do not erase product failures or earn PASS.

## Component checklist

| Category | Status | Evidence / limits |
| --- | --- | --- |
| Functional correctness | FAIL | Container API ignored in valid later-sibling ref case (FM-F02). State/native/form cases otherwise pass. |
| Behavioral correctness | PASS | Tested cancellation, controlled ownership, disabled commands, repeat/interruption and focus. Exact two-item stagger order unresolved under motion limits. |
| Visual correctness | FAIL | Native entry clipping FM-F01; wrong custom-host palette FM-F02. Viewed evidence listed below. |
| Motion correctness | FAIL | FM-F01; reduced isolated pose UNVERIFIED, other-engine interpolation absent/documented. |
| Layout stability | FAIL | Intermediate popup width/position drift; reserved wrapper/sibling and toggle corner pass. |
| Accessibility | UNVERIFIED | Semantics/names/focus/manual keys/forced colors checked; raw axe sentinel warnings retained, complete AT/guard validation not done. |
| Keyboard interaction | PASS | Actual three-engine keyboard navigation, selection, disabled focus, typeahead, Escape and Tab. |
| Touch interaction | PASS | Chromium emulated taps and actual dispatched touch scroll gestures/close. Physical devices UNVERIFIED. |
| Responsive behavior | FAIL | Settled 320px/short/resize/large text usable; entry viewport clipping violates intermediate boundary. |
| Integration | FAIL | FM-F02 custom host; nested overlays/forms/default/constrained portals otherwise exercised. |
| Theme compatibility | FAIL | Default 3 color families in light/dark pass viewed scope; requested dark custom host can remain light. |
| RTL | PASS | Three-engine RTL alignment/navigation/short scrolling; Chromium paired toggle corner contract. |
| SSR and hydration | PASS | Production /fabs server markup, hydrated menu keyboard/close; no browser errors. No rebuild performed by reviewer. |
| RSC compatibility | UNVERIFIED | Actual Next server composition works; emitted directives inspected. Full package/streaming graph checks not run; naive Node react-server probe is not equivalent. |
| Browser compatibility | FAIL | Portal-host defect in all three tested engines; Chromium motion defect. Firefox/WebKit width interpolation limit explicitly retained. |

No checklist row is NOT APPLICABLE: root FabMenu has relevant behavior in all 15 rows. PASS rows refer
only to the stated exercised scope; no implicit physical-device, assistive-technology or Figma coverage.

## Findings and handoff

1. **FM-F01 — medium/P2, confirmed:** Preserve the popup trailing edge during intrinsic-width reveal.
   Reproduce `harness.html?size=large&count=6&noRipple=1`, mouse or keyboard open in Chromium. Expect
   trailing edge to stay attached/inside viewport; actual ~40px drift and ~16px offscreen clipping.
   [Finding image](finding-entry-clipping.png), motion-quantification.json, investigation-results.json,
   control-chromium-6-mouse-normal.json, corresponding native video/frames. Fix pending; rerun original
   spatial contract and native entry/exit across sizes/schemes/directions without banning valid overshoot.
2. **FM-F02 — medium/P2, confirmed:** Re-resolve custom popup callback containers after sibling refs attach.
   Open late-host menu in portal-control.html. Expect popup inside dark late-host; actual outside/light
   on first and repeated opens in Chromium/Firefox/WebKit. [Comparison](finding-portal-container.png),
   portal-proof.json and v2 consumer. Shared MenuPopup mechanism should be consolidated with related
   Menu findings by parent; only FabMenu was independently audited here. Fix/re-verification pending.
3. **FM-P01 — low/P3, proposal:** Supply a width-reveal fallback when interpolate-size is unavailable.
   Functional browser support survives; current interpolation limit is documented. Native Firefox/WebKit
   entry sheets and support/geometry data support the enhancement request. Dedupe with FabMenuItem owner.

Machine-readable details, acceptance criteria and suggested regressions: [findings.json](findings.json).

### Existing-test gaps / methodology

- Existing fab-menu motion tests extend finite durations to 2s, pause/set animation currentTime or finish
  transitions, and chiefly inspect endpoints/transforms. They do not establish default real-clock paired
  popup trailing/viewport geometry, so the clipping escaped those assertions. Do not weaken them; add the
  real-time regression separately, using shared recorder/spatial utilities and native frames.
- Container tests need stable callback targets declared after the menu, plus first/open/reopen DOM parent
  and inherited theme assertions. Actual root DOM/container freshness matters more than a screenshot's
  apparent usability; this audit initially caught that through observations outside assertions.
- No FAB requirement registry entries were found. Promote actionable invariants into specification inventory
  when implementation adds regressions. QA did not edit tests or registry.
- A rAF pose can precede final paint; native video is essential. Native 25fps does not resolve every rAF
  pose, so single-pose discrepancies must not silently become visual PASS or confirmed painted flash.
- Axe full-page fixtures need landmarks and sentinel-aware manual validation. Preserving raw failures is
  necessary even when an independently supported exception applies.

### Images actually viewed

All paths below are in this review directory; contact sheets contain selected decoded native frames,
not a claim that every video frame was individually opened:

- storybook-open.png; harness-large-open.png; inflow-controlled-open.png.
- chromium-short-rtl-first.png; chromium-short-rtl-last.png; firefox-short-rtl-last.png; webkit-short-rtl-last.png.
- constrained-true.png; large-text.png; narrow-200percent-text-first.png; narrow-200percent-text-last.png.
- theme-contact.png; forced-colors-focus.png; nested-dialog.png; nested-popover.png; action-result-dialog.png.
- touch-real-gesture-scroll.png; finding-entry-clipping.png; finding-portal-container.png.
- portal-chromium-early-0.png; portal-chromium-late-1.png.
- control-chromium-6-mouse-normal-native-entry.png; control-chromium-6-mouse-normal-native-exit.png.
- control-chromium-6-keyboard-normal-native-entry.png; control-chromium-2-mouse-normal-native-entry.png.
- control-chromium-2-mouse-reduce-native-entry.png; control-firefox-2-mouse-normal-native-entry.png;
  control-webkit-2-mouse-normal-native-entry.png.

Accessible references: official Material specs/guidelines/accessibility URLs in initial inventory and
sources.json; pinned AndroidX raw URL there; W3C APG menu-button/menubar; WCAG Reflow; W3C ACT
https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/ (Passed Example 4); Base UI
https://base-ui.com/react/components/menu and installed 1.9.0 guard/resolver source. Public library
contracts and implementation source were read at the stated commit. No inaccessible reference comparison.

Baseline candidates/human image review: UNVERIFIED; no candidates created or approved. Signoff route,
human review identity/URL/head: not applicable to this audit; none supplied. Release/merge approval is
not granted. Remaining limits: Figma parity, exact official motion/video timing, native devices/AT,
browser zoom, higher-rate painted reduced-motion/unsupported-engine boundary capture, complete engine
theme/motion Cartesian matrix, full RSC/streaming/package validation and post-fix independent recheck.


## Official-source closure — retained exact-page access

Follow-up recorded mechanically at **2026-11-28T22:01:49.220Z**. The original exact FAB menu
[Specs](https://m3.material.io/components/fab-menu/specs),
[Guidelines](https://m3.material.io/components/fab-menu/guidelines) and
[Accessibility](https://m3.material.io/components/fab-menu/accessibility) pages were already
rendered and read in real Chromium during initial discovery. The retained source bundle was
created at **2026-11-28T19:56:48.239Z**, before the immutable inventory saved at
**2026-11-28T19:58:29.881Z** and before first library UI observation at
**2026-11-28T20:00:03.375Z**. No successful check was repeated. This closure occurs after
implementation/results exposure and does not claim a new blind derivation.

Sanitized access metadata, brief paraphrased facts and reconciliation:
[source-access-control.json](source-access-control.json). The original logger retained exact
requested URLs and substantive section text, but did not persist the three navigation HTTP
statuses, final resolved URLs or individual request timestamps. Those fields remain explicitly
unknown; a retrospective HTTP 200 or no-redirect claim would be unsupported. The pinned
AndroidX reference did separately log HTTP 200. Raw third-party source payloads in sources.json
remain local reference material and must not be attached wholesale as public audit evidence.

The official shared trailing origin, 56dp close control, 2–6 related actions, mirrored RTL,
short-window scrolling and unobstructed close agree with the original inventory. Native
initial-close focus is distinguished from the page's explicit web FAB/Menu adaptation. The
library's documented 8px gap is compatible with official variable web spacing and its 4dp
recommendation; no new gap deviation is inferred. Application-owned margins remain an integration
choice. The callback-container finding is grounded in the public API rather than a nonexistent
Material React API prescription. The unsupported intrinsic-size fallback remains a proposal.

**Finding delta: none.** FM-F01 and FM-F02 remain confirmed medium/P2 defects; FM-P01 remains
low/P3 proposal; overall FAIL and all existing UNVERIFIED limits remain. No criteria change or
affected rerun was justified. No source screenshots/crops were captured during this reuse-only
closure; the existing 28 viewed component/native-frame images remain the inspected image set.
Interactive token-table variants, embedded official videos and Figma parity remain outside claims.
