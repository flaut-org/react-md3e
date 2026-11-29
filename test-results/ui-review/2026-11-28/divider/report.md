# UI QA report — Divider

Task/original requirements: comprehensive independent catalog audit and backlog only; Divider assignment. `../orchestration/original-user-request.md`, `../orchestration/agent-brief.md`.
Public purpose: static MD3 thematic separator; variants/orientation/decorative/native hr forwarding.
Worktree HEAD: `7d51532e4ab8785c9ccca063079a47de7272f435`; reviewer `/root/qa_divider`.

## UI Invariant Discovery — complete before testing

Initial immutable inventory: [initial-inventory.md](initial-inventory.md), saved 2026-11-28 21:26:45 UTC.
First UI check: 2026-11-28T21:30:58.808Z (`raw/audit-v1.json`; navigation began immediately before this).
No prior component implementation/results/images exposure; public docs/types served as contract. Discovery includes all six bases, seven categories, sources/access, counterexamples, tolerances, boundary matrix and parent transition envelope. Initial inventory is preserved without edits.

### Inventory amendments

| Revision/time | IDs | Timing/trigger | New rationale/source or correction | Prior attempt/rerun |
| --- | --- | --- | --- | --- |
| v2, 2026-11-28 21:31:48 UTC | DIV-V01 verification method | After v1 observation and source explanation | Public contract promises the painted rule color, not CSS border implementation. v1 measured borderColor while default line is background; replace method with computed painted background, token probe and viewed image. No color or geometry criterion relaxed. | Keep `raw/audit-v1.json`, v1 scripts/harness, Firefox images. Rerun all engines with unique v2 module. |
| v2, same time | DIV-I01 diagnostic style/input | After Chromium v1 click timeout | Border top width alone with border-style:none does not produce a 3px painted line; its actual1px target was overlapped by a following inline line box. Use explicit style backgroundColor/height12/margin8 and a following block for a meaningful ordinary style + event forwarding check. Divider remains a static non-control; no default minimum hit target imposed. | v1 Chromium timeout and false style assertions retained. v2 input/geometry rerun. |
| v2, same time | Accessibility fixture | After v1 Firefox axe output | OutlineVariant text probes were diagnostic text with intentionally low contrast; replace with empty aria-hidden color probes. Native diagnostic scroll parent lacked keyboard focusability; add tabIndex0 and accessible label. These are harness elements, not Divider output. | `raw/firefox-no-preference-axe.json` retains both fixture findings. Rerun axe unchanged. |
| v3, 2026-11-28 21:33:10 UTC | DIV-V01 forced-colors method | After v2 scripted failure | The generated v2 forced-colors check retained its border comparison while recording correct painted background and CanvasText equality. Rerun the painted-background comparison directly; preserve original false assertion. | `raw/v2/audit-v2.json`; v3 targeted forced-colors control. |
| v3, same time | DIV-I01 keyboard method | After v2 WebKit focus observation | WebKit on this macOS host skipped the fixture's native buttons on Tab. Add equivalent bare native hr/button control, Option+Tab, and ordinary text-input focus paths to distinguish browser preference from Divider focus effects; do not assume product failure or silently discard original observation. | v2 recorded blank active-element IDs, v3 targeted native controls. |
| v3, same time | DIV-G03 geometry/layout, related DIV-G02/L01 | After normal96px test/source review exposed an untested lower-height boundary; before short-parent UI checks | Public contract asks for a definite containing height without documenting a minimum. Derived separator-purpose contract: a vertical rule in an8/12/24px definite parent, or24px parent with32px inherited font, must remain within that parent ±0.5px and span its configured height absent consumer thickness/height overrides. Insets may reduce length; no variant should extend beyond the parent. Legitimate counterexample: zero-height content need not paint a rule, so zero remains exploratory rather than a failure oracle. Satisfiable64px inset/middle parents should contain the rule regardless of unresolved exact vertical-axis adaptation. This protects compact tool/group separation from bleeding into surrounding content. | New immutable v3 short-height/inset public consumer, paired rectangles + viewed images in all3 engines, native styled hr control. No observed short-parent output used to select bounds. |
| v4, 2026-11-28 (before v4 checks) | DIV-G03 source/counterexample challenge | After v3 observation, parent reviewer challenged possible intrinsic minimum | No1em minimum is described publicly. Credible case: fixed24px icon-only row under inherited32px font/text scaling; icons still fit24px, separator should span that documented flex row rather than create an unrelated32px boundary. Pinned official AndroidX `160825094a81825468a95b115bfb1b541e549856/.../material3/Divider.kt` fetched by direct HTTPS after web cache miss: fillMaxHeight/width, no text-based minimum. This supports the rationale but does not automatically impose Android sizing on web. Test actual icon row24/font16 vs row24/font32, plus common noncollapsing definite-height parents for inset/middle. | v3 overflow retained; unique v4 consumer. No criterion relaxed. |
| v5, 2026-11-28T21:38:12Z–21:39:08Z | Official-source access; DIV-G01/V01/G03 | After local observations; parent source-access control prompted actual-browser fallback | Exact official MD3 specs/guidelines both render200 in Chromium; text-tool JavaScript shell was an access-method limitation, not site unavailability. Read full visible text; viewed top/anatomy and scrolled Color/Measurements/Vertical screenshots. Source supports full-width100%, horizontal16dp inset/middle spacing, outline-variant, simple-line/content-grouping purpose. Source does not prescribe a1em minimum or vertical inset sizing. AndroidX pinned source accessed too. No initial numerical criterion changed; direct Figma parity remains unverified. | `raw/official-material-access.json`, `raw/official-material-detail-access.json`, local text and source images. Existing G01/V01 controls agree; G03 is explicitly derived web containment rationale, not a claimed quoted MD3 numeric minimum. |

## Execution and invariant results

Overall **FAIL**: two low/P3 confirmed geometry defects; no product changes or baseline approvals.
Inventory v1 plus preserved amendments v2–v5 above. Detailed six-basis/category inventory remains in `initial-inventory.md`.
Environment: macOS27.2.1 build26B131 arm64, Node26.13.1, Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Desktop900×1000 normal/reduced; boundary1000×700/1000; reflow320×750; emulated touch390×844 (meta viewport/innerWidth/clientWidth verified). Firefox used the documented isolated `CFFIXED_USER_HOME` environment control. No clock fixtures.

Commands: `asdf exec node .../audit-v1.ts` (interrupted after retained Chromium input timeout and Firefox results); `audit-v2.ts` (161 checks, three diagnostic/native-preference false failures retained); `audit-boundaries-v3.ts` (46 checks, twelve measured short-parent failures); `audit-controls-v4.ts` (all three engines reproduce final font/inset controls); `final-controls-v5.ts` (no-JS server/control); `browse-official-v1.ts`, `browse-official-details-v2.ts` (official browser source access); native frame extractor v1/v2. No global rebuild, product/test edit, baseline update, or source test suite run.

| Invariant / version | Result | Expected vs observed / evidence | Limits |
| --- | --- | --- | --- |
| DIV-G01 v1 | PASS |1px thickness; fullWidth edges,16px logical inset and middle margins; all six contexts LTR/RTL; horizontal widths64/160/319.5/720; `raw/v2/*-geometry.json`, `raw/audit-boundaries-v3.json`, viewed overview/Storybook images. | CSS px; excludes consumer overrides; no exact subminimum spacing claim. |
| DIV-G02 v1 | PASS within original96px/auto-height scenarios | Vertical definite96px and long-content auto-height flex row span parent,1px wide in all engines. | Does not override later DIV-G03 failures for shorter/inset parents. |
| DIV-G03 amendment v3/v4 | FAIL |24px row/font32→32px rule (+8px);8px/12px parents→16px rule;64px flow-root inset/middle→64px shifted16 (+16px bottom overflow). Normal24/font16 and64px flexItem middle controls fit. `raw/audit-controls-v4.json`, viewed `images/v4/*-font-and-insets.png`. | Invariant is derived containment plus public stretch/definite-height contract; not claimed verbatim MD3 min-height requirement. Minimum-size counterexample challenged in amendment and finding. |
| DIV-L01 v1 + G03 extension | FAIL | Horizontal reflow/constraints pass; vertical composition defects above violate parent bounds. `raw/v2/*-narrow.json` records320px inner/client/scroll widths. | Document scrolling is allowed. |
| DIV-V01 v2/v3 | PASS for ordinary color/forced scope | Painted background equals outlineVariant light/dark probes; forced background equals CanvasText in all engines. `raw/v2/audit-v2.json`, `raw/audit-boundaries-v3.json`; viewed overview/forced images and official color source. | Original border-color false oracle retained. Visual containment as a whole FAIL via G03. No Figma or baseline parity. |
| DIV-S01 v1 | PASS | Semantic horizontal/vertical expose orientation; decorative snapshot has no separator; restoring prop restores semantics; hidden matches bare hr with zero rects. `raw/v2/audit-v2.json`. | Native ordinary props only; no claim about obsolete presentational hr attributes. |
| DIV-I01 v1/v2/v3 | PASS with native platform control | Ref actual HTMLHRElement, id/title/class/style honored; pointerdown/click once; default rule skipped by keyboard. Chromium emulated touch count/viewport pass. WebKit native buttons also skipped without Divider; input Tab and Option+Tab demonstrate default Divider adds no stop. | Physical devices/AT unverified; no intrinsic action/gesture or enlarged hit target promised. |
| DIV-M01 v1 | PASS for dynamic-parent coupling | Every recorded paired rectangle stays contained, x inset16, width parent−32, thickness1 and sibling gap0 through forward/reduced/rapid retarget. All12 recordings adequate. Native forward/rapid frame sheets viewed. | Static Divider has no owned motion. No sub-frame certainty, no generic overshoot prohibition or theme spring claim. |
| DIV-X01 v1 | PASS for tested public/overlay/server scope | Root/subpath consumers automatically style; nested actual Dialog/Popover rules and button hit testing work; production essentials/streaming/server-toolbar return hr; no page errors; native Node SSR and no-JS server-toolbar render. `raw/v2/production-*`, `raw/native-node-ssr.html`, `raw/final-controls-v5.json`. | Other parent components independently owned; constrained vertical integration overall FAIL via G03. No global package validation rerun. |

### Spatial evidence

Shared `recordMotion` and `analyzeSpatialConstraints` measured actual paired DOMRects, not transform strings. All12 normal/reduced/rapid recordings:35–91 frames; every rule paired in every recorded frame; no truncation; no violations. Maximum rAF gap33.4ms, below predeclared50ms. Normal forward actual intermediate widths: Chromium21, Firefox43, WebKit21 distinct interior widths. Reduced recordings correctly have0 because diagnostic parent disables transition. Native videos retained under `video/v2`; corresponding forward and rapid contact sheets contain native decoded frames. No artificial pause/duration/clock changes used.

## Anomalies and investigation beyond assertions

| ID / invariants | Observation and competing explanations | Discriminating evidence / disposition |
| --- | --- | --- |
| A01 / DIV-V01 | Border-color differed from token; could be wrong color or wrong painted-property oracle. | CSS/source and native image show background-painted rule. v2 color probes pass against background; v3 corrects the leftover forced-color border assertion. **Closed diagnostic oracle error**, failures retained. |
| A02 / DIV-I01 | Chromium v1 click target intercepted by following inline span; possible source hit defect or malformed diagnostic style. | v1 style set border width without border-style on a1px static line; explicit12px painted style/margins and following block allow real events once in v2 across engines. Default separator has no click-target size contract. **Closed diagnostic fixture error**, timeout retained. |
| A03 / accessibility fixture | Firefox v1 axe reported text probes and scroll focus region. | Targets were diagnostic spans/.scroll, not Divider. Empty aria-hidden probes + focusable labeled scroll parent in immutable v2; unchanged axe reports0 violations in all three engines. **Closed fixture defects**. |
| A04 / DIV-I01 | WebKit Tab yielded blank IDs instead of next native button. | v3 bare hr has identical native button navigation; text inputs navigate correctly; Option+Tab reaches following button. **Intended platform/native preference**, not Divider focus defect. |
| A05 / DIV-G03 | Short/font-grown vertical line extends outside parent; possible undocumented intrinsic minimum vs defect. | Public docs promise stretch/definite-height use without minimum. Real24px icon row with32px inherited font reproduces8px bleed while icons and font16 control fit; no line content needs1em. Accessible pinned AndroidX uses height fill, no font minimum. Bare hr proves mechanism only; purpose/public contract establish wrongness. **Confirmed defect DIV-F01**. |
| A06 / DIV-G03 | Plain vertical inset/middle parent appeared contained despite suspected percentage+margin overflow. | v3 plain-block margins collapse into parent, masking geometry. v4 common flow-root prevents collapse:16px bottom overflow, while flexItem middle fits. Public types permit both variants/orientations. **Confirmed defect DIV-F02**. Exact vertical inset dimensions are a separate source gap, but containment violation is credible independently. |
| A07 / DIV-X01, parent-owned | Viewed WebKit narrow screenshot had faint dismissed-dialog text around100ms after close. Could be residual overlay defect or legitimate exit pose. | Final control at100ms finds transformed line and ancestor opacity0.005191; at750ms rule is unmounted. **Source/measurement-supported transition capture**, no persistent Divider anomaly. Settled screenshot retained; parent transition not recursively audited. |
| A08 / recorder | FFmpeg fps/tile extraction failed; native frames not initially available. | Retained failed log `raw/native-frame-extraction.json`; browser native video seek/canvas extraction succeeds and sheets were actually viewed. **Closed extraction-tool limitation**; raw geometry cadence itself adequate. |

Console/page-error logs, layout/sibling geometry, semantic state, focus, event counts, hit testing, painted colors and viewed images were examined beyond assertions. No remaining unexplained Divider-specific anomaly after these controls; confirmed failures remain FAIL.

## Component checklist

| Category | Status | Evidence / rationale / limitation |
| --- | --- | --- |
| Functional correctness | FAIL | DIV-G03 / DIV-F01–02; ordinary props, native hidden/ref/style and semantic updates pass in v2/v3. |
| Behavioral correctness | PASS | DIV-I01/S01: no owned state/action; prop updates, native event counts and focus skip verified; v1 fixture input failure preserved and rerun. |
| Visual correctness | FAIL | DIV-F01–02 visible rule bleed in viewed three-engine v4 images; ordinary themes/variants viewed; no baseline or Figma approval. |
| Motion correctness | NOT APPLICABLE | Divider owns no intrinsic animation or transition. Parent-driven coupling is exercised and reported under layout/integration, not invented component motion. |
| Layout stability | FAIL | DIV-G03 vertical containment failures. DIV-M01 paired samples pass in all six normal/reduced contexts including rapid retargeting. |
| Accessibility | PASS | DIV-S01/I01: manual native/static/decorative ARIA snapshots, orientation and focus; scoped axe has zero violations in each engine. Actual screen-reader output unverified. |
| Keyboard interaction | PASS | DIV-I01: Tab/Shift+Tab skip default rule; WebKit native button preference isolated with bare hr, text-input path and Option+Tab controls. |
| Touch interaction | PASS | Chromium emulated touch 390x844, correct CSS viewport; native pointerdown/click forwarding once each. Static Divider has no gesture contract. Physical devices unverified. |
| Responsive behavior | FAIL | DIV-F01–02 short/inset parent containment; horizontal 64/160/319.5/720px plus 320px reflow pass without page overflow. |
| Integration | FAIL | DIV-F01–02 in constrained parents; actual nested Dialog/Popover, hidden/scroll/transformed parents, dynamic parent and production RSC compositions otherwise checked. |
| Theme compatibility | PASS | DIV-V01: nested light/dark resolve outlineVariant correctly; forced CanvasText background verified all engines. Production forest theme observed. Typography-driven containment belongs to DIV-F01. |
| RTL | PASS | DIV-G01: actual horizontal fullWidth/inset/middle edges mirror correctly in LTR/RTL, all engines. No owned directional keyboard interactions. |
| SSR and hydration | PASS | Native Node public subpath SSR; production essentials/streaming/server-toolbar HTML and styled DOM; no page errors. No-JS production server toolbar renders1x18px rule. |
| RSC compatibility | PASS | Public Divider subpath used by production server toolbar and streamed RequestTimeContent; distributed module has no client directive/browser/hooks; native Node graph is CSS-free. No full package-wide RSC/bundler suite rerun. |
| Browser compatibility | FAIL | Same DIV-F01–02 in Chromium156, Firefox157 and WebKit27.2 on macOS27.2.1; all other stated browser checks are scoped current evidence, not mobile Safari/device claims. |

## Findings and handoff

- **DIV-F01, low/P3, DIV-G03** — Vertical Divider exceeds a definite-height icon row when inherited text size is larger. Reproduce in `harness-v4.html`:24px icon row/font32 becomes32px rule with8px overflow; font16 control fits. Root mechanism: `minBlockSize:1em`. Three-engine geometry and inspected high-density screenshots retained.
- **DIV-F02, low/P3, DIV-G03** — Vertical inset/middle Dividers overflow definite-height non-flex containers. Reproduce64px flow-root parent:64px line starts16px down and extends16px below parent; flexItem middle is32px and fits. Mechanism:100% block-size plus block margins. Same evidence/engines.

Full English issue-ready fields, sources, steps, acceptance and regression recommendations are in `findings.json`. Fixes and independent re-verification are pending by design; this audit changed no implementation/tests/baselines. Reverify both parent-containment defects using the retained initial contract/amendment and normal controls after fixes.

### Existing-test audit / method gaps

- Existing Divider browser test covers normal horizontal middle and a tall vertical row, checks computed properties, and accepts height>15px. It misses actual parent-relative short-height/large-font and noncollapsing inset containment, decorative semantics, forwarding, native hidden and browser controls.
- Source access needs a rendered-browser fallback: web text tool JavaScript shell and raw-URL cache miss did not mean official source unavailable.
- A color oracle must inspect the painted property instead of assuming border-color; the retained diagnostic false assertions were corrected, not hidden.
- macOS WebKit keyboard preference requires an equivalent bare native control; failure to Tab to a native button is not automatically Divider focus interference.
- The installed Playwright FFmpeg build lacks the attempted fps/tile filter syntax; native videos were decoded through Chromium and actual frames viewed. Failed extraction log retained.

### Images actually opened with vision tooling

Only the following images earn visual-inspection claims; merely retained captures are not implicitly reviewed:

- `images/v2/chromium-no-preference-overview.png`
- `images/v3/chromium-short-parents.png`
- `images/v2/webkit-no-preference-narrow.png`
- `images/v2/firefox-no-preference-nested-overlays.png`
- `images/v2/chromium-no-preference-parent-intermediate.png`
- `images/v2/chromium-no-preference-native-motion-sheet.png`
- `images/v2/firefox-no-preference-native-motion-sheet.png`
- `images/v2/webkit-no-preference-native-motion-sheet.png`
- `images/v4/chromium-font-and-insets.png`
- `images/v4/firefox-font-and-insets.png`
- `images/v4/webkit-font-and-insets.png`
- `images/v2/webkit-reduce-native-motion-sheet.png`
- `images/v2/chromium-reduce-native-motion-sheet.png`
- `images/v2/firefox-reduce-native-motion-sheet.png`
- `images/v3/chromium-forced-colors.png`
- `images/v2/storybook-vertical.png`
- `images/v2/production-essentials.png`
- `images/sources/material-divider-specs.png`
- `images/sources/material-divider-guidelines.png`
- `images/sources/material-divider-specs-measurements.png`
- `images/sources/material-divider-specs-color.png`
- `images/sources/material-divider-guidelines-vertical-divider.png`
- `images/v2/storybook-playground.png`
- `images/v2/storybook-inset.png`
- `images/v2/firefox-no-preference-overview.png`
- `images/v2/webkit-no-preference-overview.png`
- `images/v2/webkit-no-preference-nested-overlays.png`
- `images/v2/production-toolbars-server.png`
- `images/v2/chromium-no-preference-native-rapid-sheet.png`
- `images/v2/firefox-no-preference-native-rapid-sheet.png`
- `images/v2/webkit-no-preference-native-rapid-sheet.png`
- `images/v2/chromium-reduce-native-rapid-sheet.png`
- `images/v2/firefox-reduce-native-rapid-sheet.png`
- `images/v2/webkit-reduce-native-rapid-sheet.png`
- `images/v4/production-no-js.png`
- `images/v4/webkit-dismissed-settled.png`
- `images/v2/chromium-touch.png`

### Accessible references

Public docs/types/exports at HEAD, AGENTS/README/architecture and UI workflow/template/custom QA configuration were read. Official exact URLs: Material Divider specs/guidelines (actual browser200 on2026-11-28), Android developer Divider guide (updated2026-11-10), pinned AndroidX Divider.kt1608250 above (directHTTPS), WAI-ARIA1.2 separator Recommendation2023-06-06, WHATWG hr and hidden Living Standard updated2026-11-27. Initial source-reader limitations and later browser/directHTTP access are preserved in amendments/raw logs. Some lazy-loaded official guideline illustration was still blurred in its captured viewport, so no claim of matching that illustration or Figma is made. Readable text/color/measurement guidance was compared.

### Remaining limits / approval

- Figma parity (not required by user) and complete visual parity with every official illustration; no Figma source opened.
- Physical touch devices, physical keyboards and actual assistive technologies; only browser input and Chromium emulated touch executed.
- Canonical Linux screenshot comparisons, human baseline signoff, full package-wide build/lint/tests/bundler checks and performance benchmarks were not run by this component reviewer.
- Exact official vertical inset adaptation and subminimum horizontal spacing below16/32px have no resolved detailed contract. No unsupported strict oracle or PASS is assigned to those exact gaps.
- Only Divider was independently audited; parent overlay/toolbar implementations and other catalog components retain their own reviewers.

Baseline candidates/human review: UNVERIFIED; no candidates generated and no signoff requested or submitted. No merge/release approval. Parent orchestrator owns issue creation, duplicate review and permanent evidence hosting.
