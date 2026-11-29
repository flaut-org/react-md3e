# UI QA report — Typography

Task / original requirements: comprehensive independent component catalog audit and actionable backlog,
audit only. See [original request](../orchestration/original-user-request.md) and [execution brief](../orchestration/agent-brief.md).
Component purpose/public contract: server-compatible native/custom text; independent MD3 visual role,
emphasis, color, alignment and noWrap, native attributes/ref/events. Typography owns no widget state or animation.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Reviewer: independent component agent `/root/qa_typography`. Only this diagnostic directory was written.

## UI Invariant Discovery — complete before testing

Preserved [initial-inventory.md](initial-inventory.md), TYP-I1. Actual save time from filesystem metadata:
**2026-11-28T21:08:16.046Z**; the initial file’s 21:07 draft label predates its actual save. First UI:
**2026-11-28T21:12:24.879Z**. Browser checks started after saved discovery. Six bases, anatomy/state/input map,
seven category assessment, 12 initial invariants, numeric tolerances, counterexamples and finite scenario
matrix are recorded there. This report incorporates that inventory by reference rather than replacing it.

Exposure: the Typography design document’s verification paragraph lists implementer coverage claims;
recorded before testing, never used as an oracle. No existing screenshots/results/traces were opened
before inventory. The parent’s other-component hidden-prop lead arrived after saved discovery and is
explicitly recorded in [amendments.md](amendments.md); it disclosed no Typography outcome.

Official references actually consulted: the MD3 applying-type and type-scale-tokens URLs returned a JS
shell through web access; Android Developer Typography API was accessible. Pinned AndroidX
TypeScaleTokens.kt and TypefaceTokens.kt at `160825094a81825468a95b115bfb1b541e549856`, v0_103, were
retrieved by direct HTTPS after web cache misses. Their numeric size/line-height/weight/emphasized
tracking facts informed TYP-02 before UI. Local docs/types define web semantics, rem metrics and scope.
WCAG reflow/resize-text and WHATWG native semantics/hidden sources were accessible. Figma not accessed.

| Basis | Applied expectations / gaps |
| --- | --- |
| Official specification | AndroidX 30-role numerical reference; Android API naming. MD3 rendered-page and Figma visual parity unavailable. |
| Purpose | Text remains readable, meaningful and native in normal document flow. |
| Public contract | span/bodyLarge defaults, 15 roles + inherit, independent component/emphasized, named color/align/noWrap/native props/ref, no hydration for static use. |
| Spatial relationships | Parent-constrained wrapping/ellipsis; ordered siblings; native inline behavior; direction-aware alignment. |
| User interactions | Passive text adds no stops; native label/link/button/ref semantics and consumer handlers preserved. |
| General UI quality | 320px and 200% root text, semantics/axe/manual focus, native forced-color adjustment where engine supports it. |

Category map: geometry TYP-04/05/07/09; layout TYP-04/05/07/10; visual TYP-02/03/06/12;
state TYP-01 consumer props and native TYP-08 disabled host; interaction TYP-08; integration TYP-10/11/13.
Motion TYP-09 protects static stability. Transition interpolation/overshoot/retargeting are NOT APPLICABLE:
Typography has no owned animated surface. No generic spring or no-overshoot oracle was applied.

### Inventory amendments

The initial inventory remains immutable. Full timing/reason/source entries are in [amendments.md](amendments.md).

| Amendment | Trigger / source / disposition |
| --- | --- |
| TYP-A1 / TYP-06 | Initial nested-theme assertion expected inheritance across a new default provider. docs/theming.md explicitly says nested providers reset theme. Corrected oracle: default nested metrics/color; explicitly reapplied custom CSS scope independently tested. Original six assertion failures retained. |
| TYP-A2 / TYP-12 | Axe region violation on outside-provider sample was a fixture landmark omission. Named aside added in unique fresh module; all three complete fixture scans rerun. Original violations retained. |
| TYP-A3 / TYP-08 | WebKit Tab initially reached BODY; later heterogeneous-chain comparison also failed. Final equivalent isolated native/Typograpy chains establish same policy: both skip links/buttons to next input in this WebKit setup. No product assertion was weakened. |
| TYP-A4 / TYP-12 | WebKit lacks forced-color-adjust support. Native host and Typography both return absent property; coverage UNVERIFIED, never promoted to PASS. |
| TYP-13 | Parent lead prompted own hidden native-prop contract before case observation. Default span/p/button compared with native hosts, no display override. Layout/hit/AX absence passes all three engines. |

## Execution and invariant results

Real browsers on macOS arm64: Chromium **156.0.8078.4**, Firefox **157.0**, WebKit **27.2**.
Node **26.13.1** via asdf. Firefox launched using isolated
`CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-typography`; the known host lookup failure was
not encountered because the supplied workaround was used from the first launch. Locale en-US/timezone
UTC in main run, deviceScaleFactor 1. Desktop 1280×900; resize 320/768/1280×700; touch 390×844 with
viewport meta and actual innerWidth/clientWidth=390 asserted. Local Roboto weights 400/500/700 loaded.

Commands (all scripts under this directory; no global suites/builds/cleaners/formatters/baseline updates):

- `asdf exec node generate-theme.mjs`: diagnostic static theme CSS/JSON only; UI harness imports built public package and precomputed data, no theme generator.
- `asdf exec node run-audit.mjs`: 172 checks, 161 PASS and 11 initial diagnostic failures retained in raw-results.json. Completed in all three engines, no console/page errors.
- `asdf exec node run-controls.mjs`: 33 controls, 32 PASS and one heterogeneous WebKit Tab comparison failure retained. Final isolated Tab control rerun below resolves attribution.
- `asdf exec node run-tab-control.mjs`: all three equivalent-chain controls PASS.
- `asdf exec node run-overlay-control.mjs`: all three default/custom dark nested-overlay typography controls PASS.
- `asdf exec node server-control.mjs`: root/subpath ordinary native Node SSR markup and emitted-module checks PASS.
- `node --conditions=react-server` pure Typography subpath: PASS, native h2 with text. Raw whole-barrel attempt fails because plain Node cannot interpret other exports’ use-client boundaries; retained raw-root-react-server-attempt.json. Production Next provides the compatible-bundler root-import control.
- Native video capture retained. Bundled ffmpeg contact-sheet extraction failed (unavailable requested filters); native Chromium video decoding succeeded. Initial video-player screenshots included a player loading spinner; canvas copies of the same native decoded frames remove that review artifact (readyState 4). Original review captures retained.
- Built Storybook type scale ran in all engines; type scale and semantic story actually viewed. Production Next /typography JS-on/JS-off and /streaming ran in all three engines.

Harness freshness: main first-load module v1; later v3/v4 and isolated tab-v1 are immutable unique module
URLs with actual data-harness-version checked. v2 was prepared but not requested before v3. No stale-fixture
attempt was accepted. All UI components import `@flaut-travel/react-md3e` or its public subpath, never source.

| Invariant | Result | Actual scope/evidence and limits |
| --- | --- | --- |
| TYP-01 | PASS | Defaults, all 30 role/emphasis appearances, native h1/h2/p/span/strong/em/label/a/button, custom attrs/class/ref and 30 rerenders; raw-results.json. Emitted semantics remain independent of visual role. |
| TYP-02 | PASS for predeclared numeric metrics; exact baseline-source parity UNVERIFIED | All 90 role/engine samples have independently prescribed size/line-height/weight and emphasized tracking. Viewed three role sheets. Baseline tracking logged; observed pinned values also agree, but initial hypothesis does not authorize full MD3 visual parity. Labeled raw metric table is labeled-metrics.json. |
| TYP-03 | PASS | inherit 21/31/600/1.1 Georgia with emphasized both ways; nested strong/b native700, em/i italic; component=strong body weight400; color/alignment inherited. |
| TYP-04 | PASS for breakable content | 240px parent, 320/768/1280 viewport, 32px root => body32/48; siblings ordered, no paragraph horizontal overflow, 200% screenshots viewed in all engines. Inline noWrap at 200% deliberately extends in native flow; predefined exception, not a hidden wrapping failure. |
| TYP-05 | PASS | Constrained p and inline-block visibly ellipsize, full DOM text retained; inline span stays inline. LTR/RTL screenshots viewed. No automatic width/block promise imposed. |
| TYP-06 | PASS for palette/metrics; WebKit forced-color theme UNVERIFIED | 46 named color selectors × light/dark × three engines match generated scheme values. Independent baseline19/29 vs emphasized21/31/600; brand Georgia/plain Arial. Default nested reset and explicit custom dark scope verified; onSurface/surface contrast 12.14 light / 15.31 dark. Arbitrary consumer colors are not contrast guarantees. |
| TYP-07 | PASS | All align values computed; actual text edges confirm start/end versus left/right in both directions, short Arabic/numeral lines, multilingual wrapped content. |
| TYP-08 | PASS in executed input scope | Label focuses input, Enter/click anchor and Space/click button give exactly one event each, disabled button none, custom link forwards event. Native-equivalent Tab control all engines. Chromium emulated touch actual390px viewport passes. |
| TYP-09 | PASS for static stability; owned transitions NOT APPLICABLE | Actual paired shared recorder/spatial utility samples, normal/reduced; no active typography animation, translation or overlap. See spatial table and decoded native frames. No animated-surface signoff implied. |
| TYP-10 | PASS for text integration | Dialog/nested Popover default and custom dark 19/29 Arial text present, wrapped within parent content, native link actually activates in all engines. 768px custom view pictured. Parent widget trajectories/open-resize behavior remain owner scope. |
| TYP-11 | PASS | Production Next root usage styled with JS disabled (30 roles in each engine), client native refs/events work, streamed typography24px present. Pure subpath evaluates under react-server; emitted module lacks hooks/client directive/generator. Native SSR produces requested tags. |
| TYP-12 | PASS supported core scope; UNVERIFIED WebKit forced colors | Three corrected axe scans zero violations; native semantics/focus visually inspected. Chromium/Firefox forced UA colors and auto adjustment checked/viewed. WebKit unsupported property, same native control: UNVERIFIED for that platform feature. |
| TYP-13 | PASS | Hidden span/p/button each display:none, zero rects/size, no hit at origin, omitted from ariaSnapshot; equivalent native hosts same in three engines. |

### Spatial evidence

Tolerances from inventory: 0.5 CSS px geometry, 0.02px font metrics, 1px integer overflow rounding;
min20 paired samples, max100ms rAF gap, real clock, no truncation. Rules: containment in fixed parent,
13px x inset, 8px following-sibling gap, same-input stable x/y against initial reference geometry.
All rules retain paired parent/child/sibling measurements; no computed-transform-only assertion.

| Scenario | Frames / paired samples per rule | Max rAF gap ms | Violations | Truncated |
| --- | ---: | ---: | ---: | --- |
| chromium: no-preference paired static geometry | 38 | 18.10 | 0 | false |
| chromium: reduce paired static geometry | 38 | 17.60 | 0 | false |
| firefox: no-preference paired static geometry | 71 | 10.00 | 0 | false |
| firefox: reduce paired static geometry | 71 | 11.00 | 0 | false |
| webkit: no-preference paired static geometry | 38 | 31.00 | 0 | false |
| webkit: reduce paired static geometry | 38 | 28.00 | 0 | false |

No interpolation pose requirement exists for this static primitive. Native 25fps video decoded/viewed
at 0.5/2.5/3.5s and static screenshot states support the scoped reading/placement observations, not
continuous sub-frame certainty or parent Dialog/Popover motion correctness.

## Anomalies and investigation beyond assertions

- **TYP-A1, intended nested reset / wrong oracle:** actual 16/24 Roboto/default dark text inside default
  nested provider initially contradicted assumed19/29/custom color. Public theming contract explicitly
  resets nested scope. Custom baseline/emphasized values already correct outside reset. Controls now
  confirm both default reset and explicit custom dark scope. Preserved failures do not become product defects.
- **TYP-A2, fixture artifact:** region violation solely #outside-provider outside landmark. Component
  intentionally adds no roles; putting sample in aside corrects consumer landmarks. Complete rerun all
  engines zero axe violations, with no rule exclusions or test changes.
- **TYP-A3, intended native platform policy / control artifact:** WebKit skipped anchors/buttons during
  Tab; original oracle expected next link/button. First control compared unequal surrounding chains and
  still failed. Final isolated identical chains: Chromium/Firefox both link; WebKit both next input.
  Direct-focus Enter/Space and viewed focus rings work. Evidence tab-control-results.json; initial failures retained.
- **TYP-A4, unsupported environment capability:** WebKit forced-colors media emulation reports active,
  but CSS.supports('forced-color-adjust','auto') false, both native/Typograpy computed property absent.
  The affected appearance claim remains UNVERIFIED. Chromium/Firefox true support and auto property verified.
- **TYP-A5, raw-root Node oracle artifact:** whole root barrel under raw react-server Node reaches
  unrelated client hook imports, error retained. React official use-client documentation requires compatible
  bundlers to recognize that boundary. Existing check-package commentary makes the same distinction.
  Pure Typography subpath succeeds and production Next root/streaming/no-JS controls succeed. No root-barrel
  native react-server support claim is made; no Typography defect attributed from that attempt.
- **TYP-A6, video-review artifact:** spinner observed on native-player screenshots after seeking was
  player UI, absent from direct canvas copies of same decoded native frames. Source video preserved;
  images native-chromium-* are review-player captures, decoded-native-* are content frames.
- **TYP-A7, diagnostic metadata collision:** all-metrics.json entries spread DOM 'role' over intended
  scale-role label, producing null label metadata. Named original raw checks still contain every variant
  and actual/expected numbers. labeled-metrics.json reconstructs names from those unchanged checks;
  no assertion or metric result changed. Original files remain for audit.
- **Additional visual observations:** arbitrary fixture blue inherited text is hard to read on dark
  background because consumer supplies a fixed RGB; the contract promises inherit, so intentionally
  preserves it. Inline noWrap clipping and scrolling-parent partial visibility follow explicit consumer
  conditions already excluded from universal reflow. Native glyph fallback/wrapping differs slightly in
  Arabic between WebKit and Chromium/Firefox, with full text retained and no clipped ordinary flow.
  No unexplained Typography deviation remained after these controls.

## Component checklist

| Functional correctness | PASS | TYP-01, TYP-02, TYP-05, TYP-06, TYP-13; `raw-results.json`, `controls-results.json`, `server-results.json`. All 30 visual roles, native tags/attrs/ref/custom forwarding, noWrap and all 46 named colors; no owned value/validation/form state. |
| Behavioral correctness | PASS | TYP-01, TYP-08, TYP-09; `raw-results.json`, `tab-control-results.json`. 30 consumer prop changes, exactly-once native activation, disabled control and static presentation. No owned cancellation/dismissal lifecycle. |
| Visual correctness | UNVERIFIED | TYP-02, TYP-03, TYP-04, TYP-05, TYP-06, TYP-12; `chromium-scale.png`, `firefox-scale.png`, `webkit-scale.png`, `chromium-320-200percent.png`, `chromium-corrected-forced.png`. Viewed three-engine role sheets, rich text, ellipsis, themes, RTL and 200% text. Pinned numerical comparison passes; unavailable MD3 rendered page/Figma parity and exact baseline-source conformance are not signed off. |
| Motion correctness | NOT APPLICABLE | TYP-09; `chromium-static-no-preference-analysis.json`, `chromium-static-reduce-analysis.json`, `decoded-native-3.5s.png`. Typography owns no animation or finite transition. Normal/reduced real-clock static rectangle stability checked; no interpolation/overshoot/retargeting claim for other components. |
| Layout stability | PASS | TYP-04, TYP-05, TYP-09, TYP-13; `raw-results.json`, `chromium-static-no-preference-analysis.json`, `firefox-static-no-preference-analysis.json`, `webkit-static-no-preference-analysis.json`. Paired text/parent/sibling geometry, containment and 8px sibling gap stable in normal/reduced. Resize/root-size reflow allowed; no zero-CLS claim during intended changes. |
| Accessibility | UNVERIFIED | TYP-01, TYP-08, TYP-12, TYP-13; `chromium-corrected-axe.json`, `firefox-corrected-axe.json`, `webkit-corrected-axe.json`, `controls-results.json`. Corrected axe scans clear; native roles, label/focus, full DOM text and hidden AX omission checked. Chromium/Firefox forced colors visible; WebKit lacks forced-color-adjust support. Screen reader/OS high-contrast not executed. |
| Keyboard interaction | PASS | TYP-08; `raw-results.json`, `tab-control-results.json`, `chromium-corrected-detail.png`, `webkit-corrected-detail.png`. Real Enter/Space, Tab and focus. Equivalent native chain resolves WebKit native Tab policy; passive Typography adds no stop. Physical keyboard not separately tested. |
| Touch interaction | PASS | TYP-08; `raw-results.json`, `chromium-touch.png`. Chromium emulated touch: actual 390px CSS viewport, label focuses input, native button/link each activate once. No physical-device claim. |
| Responsive behavior | PASS | TYP-04, TYP-07; `raw-results.json`, `chromium-320-200percent.png`, `firefox-320-200percent.png`, `webkit-320-200percent.png`. 320/768/1280 resizing and 200% root text reflow tested in all engines; constrained breakable text stays readable. Native inline noWrap/long unbreakable consumer exceptions retained. |
| Integration | PASS | TYP-03, TYP-06, TYP-10, TYP-11, TYP-13; `overlay-control-results.json`, `chromium-custom-dark-overlay.png`, `raw-results.json`, `controls-results.json`. Default and custom dark typography inherit through Dialog/nested Popover; native link usable. Scrolling/transformed/hidden parents and public root/subpath consumers exercised. Parent-widget mechanics and open-overlay resize trajectories not signed off. |
| Theme compatibility | UNVERIFIED | TYP-06, TYP-12; `controls-results.json`, `overlay-control-results.json`, `chromium-dark-detail.png`. Default/custom light/dark, nested reset/reapplied custom scope, 46 named role selectors and contrast pairs pass. WebKit forced-color rendering remains unsupported/unverified. |
| RTL | PASS | TYP-07; `raw-results.json`, `controls-results.json`, `chromium-rtl-boundary.png`. Actual short-line edges verify start/end vs physical left/right in RTL and LTR; Arabic/Ukrainian/Latin content viewed. Native bidi rendering retained. |
| SSR and hydration | PASS | TYP-11; `raw-results.json`, `server-results.json`, `chromium-production-nojs.png`, `firefox-production-nojs.png`, `webkit-production-nojs.png`. Production Next /typography styled with JS disabled in all three engines; hydrated native refs/events and streamed Typography verified; no console errors. |
| RSC compatibility | PASS | TYP-11; `react-server-subpath.json`, `server-results.json`, `raw-root-react-server-attempt.json`, `raw-results.json`. Pure subpath imported/evaluated under react-server; emitted Typography has no hooks/client directive/generator. Production Next root import and streamed text verified. Raw Node whole-barrel attempt retained as incompatible client-boundary oracle, not an RSC bundler result. |
| Browser compatibility | UNVERIFIED | TYP-01, TYP-02, TYP-04, TYP-06, TYP-08, TYP-11, TYP-12; `raw-results.json`, `controls-results.json`, `tab-control-results.json`. Core cases pass in actual Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2 on macOS arm64; WebKit forced-color adjustment unsupported. Real Safari/iOS, physical touch, other OS/browser revisions unexecuted. |

## Findings and handoff

**No actionable Typography defect confirmed.** findings.json is an empty array. No proposed feature was
invented from unexecuted coverage or intentional absence of paragraph spacing/widget behavior. No
component fixes/tests/baselines were edited. Fix re-verification is NOT APPLICABLE because no fix was made.
Overall **UNVERIFIED** denotes remaining coverage/reference limits, especially WebKit forced colors;
it is not a product FAIL or baseline approval. No human baseline review or signoff requested/submitted.

Existing test audit / methodology follow-up:

- Existing Typography browser metric oracle derives expected values from createTheme, the same token generator under audit; preserve an independently sourced numerical token check.
- The seed ui-requirements.json has no Typography-specific requirement IDs; existing colocated Typography tests have no Typography requirement registry mapping.
- Existing Typography tests omit equivalent native hidden-property hosts and a plain native WebKit Tab-policy control; add targeted cases without imposing another engine’s native focus policy.
- The audit’s initial nested-theme expectation was wrong. Reading the complete ThemeProvider reset contract before judging nested typography avoids this false failure.
- Playwright bundled ffmpeg lacks requested extraction filters; native browser video decoding plus canvas frame copy succeeded. Player controls/spinner must not be mistaken for product pixels.

Remaining unverified claims:

- WebKit 27.2 forced-color-adjust/forced-color appearance: CSS.supports is false and native host has the same absent property; Chromium/Firefox supported emulation verified.
- Rendered official MD3 pages and Figma visual parity: MD3 pages returned only JS shells via accessed web source; Figma was not supplied/accessed and full parity was not requested.
- Exact baseline tracking source-version conformance remains the inventory’s open hypothesis, although observed numerical values align with the accessed pinned AndroidX values; no visual pixel-parity inference.
- Physical touch/keyboard devices, screen readers, native OS high contrast, real iOS/Safari, Linux baseline equality, font raster parity and other browser/OS revisions were not executed.
- No exhaustive audit of Dialog/Popover transition geometry, velocity/overshoot, focus algorithms or resizing while nested surfaces are open; those owners have independent reviews.
- No performance benchmark or production bundle-size budget claim; stable style-element counts during 30 updates are a narrow runtime-style-insertion observation.

Accessible official reference URLs/revisions are listed in initial-inventory.md. Additional investigation
sources: docs/theming.md lines40–43; WHATWG hidden attribute (Living Standard 2026-11-27),
https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute;
W3C CSS Color Adjustment Level1 CR 2025-12-16,
https://www.w3.org/TR/css-color-adjust-1/#forced-color-adjust-prop;
React19.3 compatible bundler/client-boundary guidance https://react.dev/reference/rsc/use-client.

### Images actually viewed with vision tooling

- [chromium-scale.png](chromium-scale.png)
- [firefox-scale.png](firefox-scale.png)
- [webkit-scale.png](webkit-scale.png)
- [chromium-detail-focused.png](chromium-detail-focused.png)
- [webkit-detail-focused.png](webkit-detail-focused.png)
- [chromium-320-200percent.png](chromium-320-200percent.png)
- [firefox-320-200percent.png](firefox-320-200percent.png)
- [webkit-320-200percent.png](webkit-320-200percent.png)
- [chromium-rtl-boundary.png](chromium-rtl-boundary.png)
- [chromium-overlay.png](chromium-overlay.png)
- [chromium-forced-colors.png](chromium-forced-colors.png)
- [chromium-dark-detail.png](chromium-dark-detail.png)
- [chromium-storybook-scale.png](chromium-storybook-scale.png)
- [chromium-storybook-semantics.png](chromium-storybook-semantics.png)
- [chromium-corrected-detail.png](chromium-corrected-detail.png)
- [firefox-corrected-detail.png](firefox-corrected-detail.png)
- [webkit-corrected-detail.png](webkit-corrected-detail.png)
- [chromium-ltr-nowrap.png](chromium-ltr-nowrap.png)
- [webkit-corrected-forced.png](webkit-corrected-forced.png)
- [chromium-corrected-forced.png](chromium-corrected-forced.png)
- [firefox-corrected-forced.png](firefox-corrected-forced.png)
- [native-chromium-0.5s.png](native-chromium-0.5s.png)
- [native-chromium-2.5s.png](native-chromium-2.5s.png)
- [native-chromium-3.5s.png](native-chromium-3.5s.png)
- [native-chromium-4.5s.png](native-chromium-4.5s.png)
- [native-chromium-5.5s.png](native-chromium-5.5s.png)
- [decoded-native-0.5s.png](decoded-native-0.5s.png)
- [decoded-native-2.5s.png](decoded-native-2.5s.png)
- [decoded-native-3.5s.png](decoded-native-3.5s.png)
- [chromium-production-nojs.png](chromium-production-nojs.png)
- [firefox-production-nojs.png](firefox-production-nojs.png)
- [webkit-production-nojs.png](webkit-production-nojs.png)
- [chromium-touch.png](chromium-touch.png)
- [chromium-custom-dark-overlay.png](chromium-custom-dark-overlay.png)

Other generated screenshots/videos are retained but do not receive visual signoff merely by existing.
No Figma parity, canonical Linux pixel equality, baseline approval or release/merge approval is claimed.


## Official-source-access closure — 2026-11-28T23:40:37.907Z

The earlier report’s claim that the rendered official MD3 articles were unavailable is superseded.
It described a **text-extractor limitation**, not site access. The exact articles were opened/read in
real Chromium 156.0.8078.4; all returned HTTP 200 without redirect:

- [https://m3.material.io/styles/typography/type-scale-tokens](https://m3.material.io/styles/typography/type-scale-tokens): article ready 2026-11-28T23:35:10.081Z; 8926 visible body characters, relevant article headings confirmed.
- [https://m3.material.io/styles/typography/applying-type](https://m3.material.io/styles/typography/applying-type): article ready 2026-11-28T23:35:13.240Z; 9205 visible body characters, relevant article headings confirmed.
- [https://m3.material.io/styles/typography/overview](https://m3.material.io/styles/typography/overview): article ready 2026-11-28T23:35:15.187Z; 4206 visible body characters, relevant article headings confirmed.

Preflight source correction saved mechanically at **2026-11-28T23:35:08.086Z**. Original inventory save
2026-11-28T21:08:16.046Z and first original library UI 2026-11-28T21:12:24.879Z remain unchanged.
This correction follows the original completed UI audit and disclosed site-access control; it is not
a claim of blind source derivation. Per-page content revision is **unknown/null**. Overview visibly dates
language-height support to August 2026 and the expressive emphasis update to May 2025; these dates do
not identify the exact article revision. The original direct-read AndroidX v0_103 reference and all
original numerical/browser evidence are reused. No broad UI matrix was rerun.

Sanitized metadata/fact reconciliation and finding delta: [source-access-control.json](source-access-control.json).
The 15+15 role/emphasis sets, customizable brand/plain fonts, rem web sizing, CSS line-box/padding method
and contrast guidance support existing invariants. The public inherit-color default remains a documented
web adaptation; guidance about surface/link colors does not rewrite that polymorphic API automatically.
Approximate readability ratios do not replace exact pinned token measurements. No new parity defect
is inferred, and full Figma parity is not claimed.

### Timed source-informed hypothesis TYP-H14

The newly read language-height guidance raised a bounded legibility question. Its criterion and
exceptions were saved at **2026-11-28T23:37:50.847Z** in [language-height-hypothesis.json](language-height-hypothesis.json),
before the first new component observation **2026-11-28T23:37:54.409Z**. No automatic detection,
mandatory medium category or numerical percentage increase became a requirement.

One Chromium-only Thai/Hindi multiline control used default bodyLarge16/24 and equivalent bare
paragraphs at independently specified16/24, plus native normal line height. Both fixed-metric hosts
were72px high over three lines, had the same DOM text, computed properties, and per-line rectangles.
Native normal line height produced66px Thai and75px Hindi, illustrating legitimate font-dependent
variation. Chromium reports identical fallback-font sets in each control: Thonburi for Thai, Kohinoor
Devanagari for Hindi, with Roboto handling available glyphs. The initial optional CDP font probe lacked
CSS.enable; that diagnostic failure is preserved and the metadata-only enabled-agent retry is retained.

The [actual image](language-height-chromium.png) was viewed: no Typography-only clipping/overlap was
observed in these strings. This supports **PASS only for the tested strings/default metrics/fonts/platform**.
Range rectangles do not independently measure painted ink. All-script/platform completeness, latest
live-token version parity and automatic adaptation remain **UNVERIFIED**. A next check needs a concrete
text/font/scale repro, equivalent native controls and ink inspection; no feature Issue is forced by
source advice alone. Raw evidence: language-height-results.json and language-height-platform-fonts.json.

### Reference artifact handling and result delta

Selected local-only official views actually opened with vision tooling:

- `official-source-local/type-scale-view-1.png`
- `official-source-local/type-scale-view-3.png`
- `official-source-local/applying-type-view-2.png`
- `official-source-local/applying-type-view-3.png`
- `official-source-local/overview-view-1.png`

Whole article text, full reference screenshots, viewport source images and raw article metadata live
under **official-source-local/** and are explicitly listed in localOnlyDoNotPublish. They must not be
published/uploaded as audit evidence. Some reference illustrations remained blurred/lazy placeholders;
only loaded text/metadata and viewed text regions establish the source-access facts.

**Findings unchanged: 0; added0, removed0.** findings.json is unchanged. Overall status
remains UNVERIFIED for retained platform/coverage limits, particularly WebKit forced colors. The official
article access gap is closed. No product/tests/baselines changed and no baseline approval was issued.
