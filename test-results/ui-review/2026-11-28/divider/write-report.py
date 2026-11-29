from pathlib import Path
import json

p = Path('test-results/ui-review/2026-11-28/divider')
base = str(p)
repo = 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/'
android = 'https://raw.githubusercontent.com/androidx/androidx/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Divider.kt'
env = 'macOS 27.2.1 (26B131), arm64; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2; built public package at HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; diagnostic Vite 6206; viewport 1000x700, deviceScaleFactor 2.'
sources = [
    {'url': repo + 'docs/components/divider.md', 'note': 'Public vertical definite-height/flexItem contract; no text-relative minimum or variant/orientation restriction documented.'},
    {'url': 'https://m3.material.io/components/divider/guidelines', 'note': 'Rendered in Chromium, 2026-11-28; simple line for separating content, including vertical layout. Web containment criterion is derived, not a quoted MD3 minimum.'},
    {'url': android, 'note': 'Pinned official AndroidX reference successfully read by direct HTTPS; vertical line fills supplied maximum height without a font-based minimum. Android implementation is supporting rationale, not automatic web parity.'},
]
evidence = [base + '/images/v4/chromium-font-and-insets.png', base + '/images/v4/firefox-font-and-insets.png', base + '/images/v4/webkit-font-and-insets.png', base + '/raw/audit-controls-v4.json', base + '/harness-v4.tsx']
findings = [
    {
        'id': 'DIV-F01', 'component': 'Divider', 'title': 'Vertical Divider exceeds a definite-height icon row when inherited text size is larger',
        'category': 'bug', 'severity': 'low', 'priority': 'P3', 'confidence': 'confirmed',
        'description': 'Vertical Divider has an undocumented one-em minimum height. In a valid 24px icon-only flex row with inherited 32px font size, its rule becomes 32px and extends 8px below the row even with flexItem. The icons still fit the 24px row. Smaller definite-height parents show the same mechanism. This violates the documented vertical stretch contract and the derived containment invariant; the issue is visual bleed in compact or enlarged-text compositions.',
        'steps': ['Open the immutable harness-v4.html with the built public package.', 'Compare the two 24px icon rows, which differ only in inherited font size: 16px versus 32px.', 'Inspect the vertical Divider flexItem rule and compare its bounding rectangle with its parent.'],
        'expected': 'The vertical rule spans the configured 24px row and stays within it, independent of irrelevant inherited text size. A supported minimum would need an explicit contract and an alternative way to fit definite-height icon layouts.',
        'actual': 'At font-size:16px the rule is 1x24px; at font-size:32px it is 1x32px, with 8px bottom overflow. Identical outcome in all three engines. Parents of 8px and 12px at 16px font render a 16px rule; native styled hr control fits the configured 8px height.',
        'environment': env, 'invariantIds': ['DIV-G03', 'DIV-G02', 'DIV-L01'], 'sources': sources,
        'evidence': evidence + [base + '/raw/audit-boundaries-v3.json'],
        'rootCause': "divider.styles.ts applies minBlockSize:'1em' to every vertical divider, including explicitly sized containers and flexItem. The minimum wins over percentage/stretch sizing.",
        'suggestedSolution': 'Allow the vertical rule to fit a definite parent or flex cross-size. If a fallback minimum is needed for unconstrained standalone usage, restrict it to that case rather than making explicit parent sizing depend on inherited text metrics.',
        'acceptanceCriteria': ['24px icon-only rows contain the Divider at both 16px and 32px inherited font sizes.', 'Vertical flexItem and definite-height standalone cases preserve one-pixel thickness and fit supported short parents.', 'No new client-side measurement is introduced for this passive component.'],
        'regressionRecommendations': ['Assert actual paired parent/divider rectangles for fixed 24px icon rows under 200% text size in Chromium, Firefox and WebKit.', 'Include 8px, 12px and 24px parent boundary controls and a normal auto-height flex row.', 'Preserve the existing decorative, orientation, SSR and RTL checks.'],
        'affectedComponents': ['Divider'],
    },
    {
        'id': 'DIV-F02', 'component': 'Divider', 'title': 'Vertical inset and middle Dividers overflow a definite-height non-flex container',
        'category': 'bug', 'severity': 'low', 'priority': 'P3', 'confidence': 'confirmed',
        'description': 'The public API permits inset and middle variants with vertical orientation without flexItem. Inside an ordinary definite-height container that prevents margin collapse, the line retains 100% height and then adds block-start spacing, extending beyond its parent. Plain blocks can mask the problem through margin collapse. The same-size flexItem control remains contained.',
        'steps': ['Create a 64px-high, display:flow-root container.', 'Render <Divider orientation="vertical" variant="inset" /> or variant="middle" without flexItem.', 'Compare actual divider top/bottom with the parent; compare a 64px flex row using middle and flexItem.'],
        'expected': 'A supported vertical variant in a definite-height parent stays within that parent; insets reduce usable rule length or use another contained layout. Enabling flexItem should not be required for the documented non-flex definite-height case.',
        'actual': 'Both inset and middle render a 64px-high line whose top is 16px below the 64px parent top, so the rule ends 16px below the parent. The flexItem middle control is 32px high with 16px space at both ends. All three engines reproduce this.',
        'environment': env, 'invariantIds': ['DIV-G03', 'DIV-L01'], 'sources': sources[:2] + [{'url': repo + 'packages/react-md3e/src/components/divider/divider.types.ts', 'note': 'All variants are accepted with both orientations; flexItem is optional.'}],
        'evidence': evidence,
        'rootCause': "Vertical default blockSize:'100%' is combined with marginBlockStart:16 or marginBlock:16. The percentage height does not subtract these margins. Noncollapsing parent layout exposes the overflow; flexItem switches blockSize to auto and fits.",
        'suggestedSolution': 'Account for vertical variant spacing when calculating available block size, while preserving native CSS layout and the intended 16px block insets. Document the vertical adaptation explicitly.',
        'acceptanceCriteria': ['Inset and middle vertical dividers fit a 64px non-flex definite-height container, including flow-root, padding or overflow contexts.', 'Middle retains usable contained spacing at both ends; inset retains its intended logical start spacing.', 'The existing flexItem and horizontal variants keep their dimensions and RTL behavior.'],
        'regressionRecommendations': ['Assert actual parent-relative top and bottom bounds for vertical fullWidth, inset and middle without flexItem in a noncollapsing definite-height parent.', 'Include a plain block control to reveal margin-collapse masking, plus flexItem controls.', 'Run at least the three current browser engines; do not use only computed height or margin assertions.'],
        'affectedComponents': ['Divider'],
    },
]
(p / 'findings.json').write_text(json.dumps(findings, indent=2) + '\n')

viewed = [
 'images/v2/chromium-no-preference-overview.png', 'images/v3/chromium-short-parents.png',
 'images/v2/webkit-no-preference-narrow.png', 'images/v2/firefox-no-preference-nested-overlays.png',
 'images/v2/chromium-no-preference-parent-intermediate.png',
 'images/v2/chromium-no-preference-native-motion-sheet.png', 'images/v2/firefox-no-preference-native-motion-sheet.png', 'images/v2/webkit-no-preference-native-motion-sheet.png',
 'images/v4/chromium-font-and-insets.png', 'images/v4/firefox-font-and-insets.png', 'images/v4/webkit-font-and-insets.png',
 'images/v2/webkit-reduce-native-motion-sheet.png', 'images/v2/chromium-reduce-native-motion-sheet.png', 'images/v2/firefox-reduce-native-motion-sheet.png',
 'images/v3/chromium-forced-colors.png', 'images/v2/storybook-vertical.png', 'images/v2/production-essentials.png',
 'images/sources/material-divider-specs.png', 'images/sources/material-divider-guidelines.png',
 'images/sources/material-divider-specs-measurements.png', 'images/sources/material-divider-specs-color.png', 'images/sources/material-divider-guidelines-vertical-divider.png',
 'images/v2/storybook-playground.png', 'images/v2/storybook-inset.png', 'images/v2/firefox-no-preference-overview.png', 'images/v2/webkit-no-preference-overview.png',
 'images/v2/webkit-no-preference-nested-overlays.png', 'images/v2/production-toolbars-server.png',
 'images/v2/chromium-no-preference-native-rapid-sheet.png', 'images/v2/firefox-no-preference-native-rapid-sheet.png', 'images/v2/webkit-no-preference-native-rapid-sheet.png',
 'images/v2/chromium-reduce-native-rapid-sheet.png', 'images/v2/firefox-reduce-native-rapid-sheet.png', 'images/v2/webkit-reduce-native-rapid-sheet.png',
 'images/v4/production-no-js.png', 'images/v4/webkit-dismissed-settled.png', 'images/v2/chromium-touch.png',
]

checklist = [
 ('Functional correctness','FAIL','DIV-G03 / DIV-F01–02; ordinary props, native hidden/ref/style and semantic updates pass in v2/v3.'),
 ('Behavioral correctness','PASS','DIV-I01/S01: no owned state/action; prop updates, native event counts and focus skip verified; v1 fixture input failure preserved and rerun.'),
 ('Visual correctness','FAIL','DIV-F01–02 visible rule bleed in viewed three-engine v4 images; ordinary themes/variants viewed; no baseline or Figma approval.'),
 ('Motion correctness','NOT APPLICABLE','Divider owns no intrinsic animation or transition. Parent-driven coupling is exercised and reported under layout/integration, not invented component motion.'),
 ('Layout stability','FAIL','DIV-G03 vertical containment failures. DIV-M01 paired samples pass in all six normal/reduced contexts including rapid retargeting.'),
 ('Accessibility','PASS','DIV-S01/I01: manual native/static/decorative ARIA snapshots, orientation and focus; scoped axe has zero violations in each engine. Actual screen-reader output unverified.'),
 ('Keyboard interaction','PASS','DIV-I01: Tab/Shift+Tab skip default rule; WebKit native button preference isolated with bare hr, text-input path and Option+Tab controls.'),
 ('Touch interaction','PASS','Chromium emulated touch 390x844, correct CSS viewport; native pointerdown/click forwarding once each. Static Divider has no gesture contract. Physical devices unverified.'),
 ('Responsive behavior','FAIL','DIV-F01–02 short/inset parent containment; horizontal 64/160/319.5/720px plus 320px reflow pass without page overflow.'),
 ('Integration','FAIL','DIV-F01–02 in constrained parents; actual nested Dialog/Popover, hidden/scroll/transformed parents, dynamic parent and production RSC compositions otherwise checked.'),
 ('Theme compatibility','PASS','DIV-V01: nested light/dark resolve outlineVariant correctly; forced CanvasText background verified all engines. Production forest theme observed. Typography-driven containment belongs to DIV-F01.'),
 ('RTL','PASS','DIV-G01: actual horizontal fullWidth/inset/middle edges mirror correctly in LTR/RTL, all engines. No owned directional keyboard interactions.'),
 ('SSR and hydration','PASS','Native Node public subpath SSR; production essentials/streaming/server-toolbar HTML and styled DOM; no page errors. No-JS production server toolbar renders1x18px rule.'),
 ('RSC compatibility','PASS','Public Divider subpath used by production server toolbar and streamed RequestTimeContent; distributed module has no client directive/browser/hooks; native Node graph is CSS-free. No full package-wide RSC/bundler suite rerun.'),
 ('Browser compatibility','FAIL','Same DIV-F01–02 in Chromium156, Firefox157 and WebKit27.2 on macOS27.2.1; all other stated browser checks are scoped current evidence, not mobile Safari/device claims.'),
]
unverified = [
 'Figma parity (not required by user) and complete visual parity with every official illustration; no Figma source opened.',
 'Physical touch devices, physical keyboards and actual assistive technologies; only browser input and Chromium emulated touch executed.',
 'Canonical Linux screenshot comparisons, human baseline signoff, full package-wide build/lint/tests/bundler checks and performance benchmarks were not run by this component reviewer.',
 'Exact official vertical inset adaptation and subminimum horizontal spacing below16/32px have no resolved detailed contract. No unsupported strict oracle or PASS is assigned to those exact gaps.',
 'Only Divider was independently audited; parent overlay/toolbar implementations and other catalog components retain their own reviewers.',
]
gaps = [
 'Existing Divider browser test covers normal horizontal middle and a tall vertical row, checks computed properties, and accepts height>15px. It misses actual parent-relative short-height/large-font and noncollapsing inset containment, decorative semantics, forwarding, native hidden and browser controls.',
 'Source access needs a rendered-browser fallback: web text tool JavaScript shell and raw-URL cache miss did not mean official source unavailable.',
 'A color oracle must inspect the painted property instead of assuming border-color; the retained diagnostic false assertions were corrected, not hidden.',
 'macOS WebKit keyboard preference requires an equivalent bare native control; failure to Tab to a native button is not automatically Divider focus interference.',
 'The installed Playwright FFmpeg build lacks the attempted fps/tile filter syntax; native videos were decoded through Chromium and actual frames viewed. Failed extraction log retained.',
]
r2 = json.loads((p/'raw/v2/audit-v2.json').read_text())
summary = {
 'component':'Divider','slug':'divider','result':'FAIL','discoverySavedAt':'2026-11-28T21:26:45Z','firstUiCheckAt':'2026-11-28T21:30:58.808Z',
 'originalFirstUiCheckAt':'2026-11-28T21:30:58.808Z','worktreeHead':'7d51532e4ab8785c9ccca063079a47de7272f435',
 'browsers':[{'name':e['engine'],'version':e['version'],'platform':'macOS27.2.1 arm64','normalAndReducedMotion':True} for e in r2['engines']],
 'checklist':[{'category':c,'status':s,'evidence':d} for c,s,d in checklist],
 'findingsCount':len(findings),'findingsByConfidence':{'confirmed':2,'investigation':0,'proposal':0},'methodologyGaps':gaps,'unverified':unverified,
 'imagesViewed':[base+'/'+s for s in viewed], 'reports':[base+'/initial-inventory.md',base+'/report.md',base+'/findings.json'],
 'sourceAccess':{'materialSpecs':'Rendered browser200; initial text-tool shell limitation corrected with preserved amendment.','materialGuidelines':'Rendered browser200.','androidxRevision':'160825094a81825468a95b115bfb1b541e549856','figma':'UNVERIFIED'},
}
(p/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')

report = (p/'report.md').read_text()
report = report.split('## Execution and invariant results')[0]
report += '''## Execution and invariant results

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

'''
report += '| Category | Status | Evidence / rationale / limitation |\n| --- | --- | --- |\n'
report += '\n'.join('| '+c+' | '+s+' | '+d+' |' for c,s,d in checklist) + '\n'
report += '''
## Findings and handoff

- **DIV-F01, low/P3, DIV-G03** — Vertical Divider exceeds a definite-height icon row when inherited text size is larger. Reproduce in `harness-v4.html`:24px icon row/font32 becomes32px rule with8px overflow; font16 control fits. Root mechanism: `minBlockSize:1em`. Three-engine geometry and inspected high-density screenshots retained.
- **DIV-F02, low/P3, DIV-G03** — Vertical inset/middle Dividers overflow definite-height non-flex containers. Reproduce64px flow-root parent:64px line starts16px down and extends16px below parent; flexItem middle is32px and fits. Mechanism:100% block-size plus block margins. Same evidence/engines.

Full English issue-ready fields, sources, steps, acceptance and regression recommendations are in `findings.json`. Fixes and independent re-verification are pending by design; this audit changed no implementation/tests/baselines. Reverify both parent-containment defects using the retained initial contract/amendment and normal controls after fixes.

### Existing-test audit / method gaps

'''
report += '\n'.join('- '+g for g in gaps) + '\n'
report += '''
### Images actually opened with vision tooling

Only the following images earn visual-inspection claims; merely retained captures are not implicitly reviewed:

'''
report += '\n'.join('- `'+s+'`' for s in viewed) + '\n'
report += '''
### Accessible references

Public docs/types/exports at HEAD, AGENTS/README/architecture and UI workflow/template/custom QA configuration were read. Official exact URLs: Material Divider specs/guidelines (actual browser200 on2026-11-28), Android developer Divider guide (updated2026-11-10), pinned AndroidX Divider.kt1608250 above (directHTTPS), WAI-ARIA1.2 separator Recommendation2023-06-06, WHATWG hr and hidden Living Standard updated2026-11-27. Initial source-reader limitations and later browser/directHTTP access are preserved in amendments/raw logs. Some lazy-loaded official guideline illustration was still blurred in its captured viewport, so no claim of matching that illustration or Figma is made. Readable text/color/measurement guidance was compared.

### Remaining limits / approval

'''
report += '\n'.join('- '+u for u in unverified) + '\n'
report += '\nBaseline candidates/human review: UNVERIFIED; no candidates generated and no signoff requested or submitted. No merge/release approval. Parent orchestrator owns issue creation, duplicate review and permanent evidence hosting.\n'
(p/'report.md').write_text(report)
