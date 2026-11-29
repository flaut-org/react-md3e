# Avatar independent UI QA report

Overall result: **FAIL**. Two confirmed medium/P2 defects after the bounded enlargement followup: native hidden semantics and initials wrapping out of view in ListItem. Original execution/results remain below; the dated followup addendum records the new scope.

Task / original requirements: comprehensive independent catalog audit and backlog only, one dedicated reviewer per public component. Original request and orchestration brief read first. This report owns Avatar, not its List/Dialog/Popover hosts.
Component purpose and public contract: visual profile identity using photo, fallback initials/icon; default40px, optional32/56px; three shapes; fixed outer span; root naming; native span/img props; SSR-compatible initials and private image client boundary.
Worktree: /Users/abriginets/react-md3e; HEAD7d51532e4ab8785c9ccca063079a47de7272f435. Only avatar diagnostic-directory files written. No package/test/baseline/GitHub changes.
Reviewer: dedicated independent Avatar QA subagent.

## UI Invariant Discovery — complete before testing

Initial inventory: [initial-inventory.md](initial-inventory.md), v1, saved **2026-11-28T21:43:03.198Z**.
First library UI check: **2026-11-28T21:46:08.228Z**.
Prior exposure: public docs/architecture contain historical implementation-verification claims; encountered while reading the contract, not used as correctness evidence. No library images/results/source implementation/test assertions were inspected before inventory save. Official-source screenshots were inspected during discovery.

All six discovery bases and seven categories are recorded in the immutable initial inventory, including counterexamples, anatomy/state/input map, explicit/derived/hypothesis sources, predeclared0.5CSSpx geometry tolerance,100ms maximum rAF gap, paired-sample adequacy, finite scenario matrix and transition envelopes.

| Discovery basis | Consulted source / independent consequence |
| --- | --- |
| Official specification | Exact MD3 Lists/specs rendered HTTP200 in real Chromium,10,871 body characters; official screenshot viewed. Pinned AndroidX ListTokens at revision89d9aa6a5b9fc6e4847002be42f3c6891b091c9e gives40dp, full corner, PrimaryContainer/OnPrimaryContainer and TitleMedium. No standalone MD3 Avatar spec or Figma parity claimed. Base UI1.9.0 Avatar docs consulted for keepMounted/lazy/native source behavior. |
| Component purpose | Recognizable identity must survive failed/slow image without moving nearby content. |
| Public contract | docs/components/avatar.md; avatar.types.ts/index.ts; root/subpath exports. Native span and img props, fixed size, fallback/name, server boundary. |
| Spatial relationships | Root/image/fallback share a stationary box; sibling offset stays fixed during source-only changes. Cropping is allowed; long arbitrary fallback text may clip; constrained parents may themselves clip. |
| Expected interactions | Passive default has no Tab stop; explicit native handler/ref/tabIndex forwards; real callbacks/latest source preserved; no button semantics invented. |
| General UI quality | WCAG non-text alternatives, readable initials, native HTML hidden semantics, theme/forced-color visibility. Numeric contrast criterion declared before observation; exact WCAG1.4.3 source opened later as source clarification, not a threshold change. |

| Invariant category | IDs / applicability |
| --- | --- |
| geometry | AV-G1, AV-M1 |
| layout | AV-L1 |
| motion | AV-M1 stationary lifecycle envelope. Geometric animation/interpolation and expressive overshoot are NOT APPLICABLE because Avatar owns no promised spatial transition. |
| visual | AV-V1 |
| state | AV-S1, AV-S2 |
| interaction | AV-I1, AV-A1 |
| integration | AV-N1, AV-X1 |

Anatomy, journeys, boundary conditions and legitimate counterexamples are preserved in initial-inventory.md. No render/as/function-render API is accepted by Avatar's public types, so polymorphic activation scenarios are NOT APPLICABLE.

Inventory amendments (initial remains unchanged):

| Revision / timing | IDs | Trigger / independent justification / rerun |
| --- | --- | --- |
| v1a, after first observation before native-v2 | AV-I1 | Runner expected next native button; WebKit plain Tab reached explicit tabindex span. Refined oracle to native-equivalent focus order rather than assuming macOS buttons always join plain Tab. Both original failures retained. Bare control with/without Avatar and Alt+Tab rerun in all3 engines, equivalent default exclusion verified. |
| v1a, after first observation | AV-N1 | Additional no-CSS minimal consumer using subpath imports tests both initials/image branches and hidden toggling; no criteria weakened. Defect reproduced all3 engines. |
| Source clarification, after tests | AV-V1 | Exact WCAG1.4.3 Understanding page accessed; supports previously declared4.5:1 criterion, no changed bound. |

See [inventory-amendments.md](inventory-amendments.md) and [recorder-artifacts.md](recorder-artifacts.md). Raw run metadata accidentally overwrote the motion-preference string; context creation and per-run filenames retain normal/reduced identity. Raw records preserved.

## Execution and invariant results

Browsers actually executed: Chromium156.0.8078.4, Firefox157.0, WebKit27.2, macOS arm64, Playwright1.64.1, Node26.13.1 via asdf.
Each engine ran normal and reduced motion at1000×1800, resizing to320×1100 RTL. Chromium also ran390×844 emulated touch, forced colors, production streaming and native-video review. Firefox used the parent-documented isolated CFFIXED_USER_HOME; no failed launch in this Avatar audit.
Sources: built Storybook6106, diagnostic Vite6206 built public package root/subpath imports, production Next3100. No global builds/suites or baseline updates.

Commands:

- `asdf exec node .../source-probe.mjs`: exact official source HTTP200; pinned AndroidX direct curl succeeded.
- `asdf exec node .../run-audit.mts`:241 independent checks across six contexts; six hidden failures and two invalid WebKit-next-button-oracle failures retained; no fatal/page errors. Existing component test suite was read after discovery for missing requirements, not executed or used as an oracle.
- `asdf exec node .../finish-audit.mts`: minimal native hidden/keyboard controls, all3-engine production no-JS+hydration, Chromium streamed Avatar/touch; completed.
- Native ffmpeg extraction attempts exited234 (missing compiled filters/VP9 decoder); Chromium video seek decoding succeeded through view-native-video.mjs and view-native-lifecycle.mjs.
- reduced-visual.mjs timed out due a TypeScript generic in .mjs predicate; v2 timed out because a valid SVG body can load even with HTTP404. Native-image control proved the latter. v3 undecodable404 produced proper error and viewed reduced-state screenshots. Preserve these attempts; no product conclusion comes from their timeouts.
- fixture-control.mjs: Avatar and bare native img both load decodable404SVG and both reject undecodable404text. raw/fixture-control.json.

Raw aggregate: [raw/audit-results.json](raw/audit-results.json); [raw/supplemental-results.json](raw/supplemental-results.json). Per-engine files and six actual-rectangle recordings retained under raw/.

| Invariant / version | Status | Expected vs observed / actual evidence / limits |
| --- | --- | --- |
| AV-G1 / v1 | PASS | All nine size×shape cases in6 contexts retain32/40/56px squares; constrained large56px, List default40px. Viewed engine matrices. Radius roles checked by computed values and visible silhouettes. Consumer overrides excluded. |
| AV-L1 / v1 | FAIL | Source-only lifecycle is stationary in all6 recordings; hidden root still reserves40×40 instead of disappearing. See AV-F01. Full browser zoom and every possible parent layout unexecuted. |
| AV-M1 / v1 | PASS | Actual root/neighbor/image geometry satisfies predeclared envelope with complete coverage, zero sampled violations, no truncation, nativeAnimations0. Normal/reduced states and native video samples viewed. No spatial animation/interpolation promise invented. |
| AV-V1 / v1 | PASS | Avatar's own default palette/shape/crop/readability pass viewed matrix/light/dark/forced-color images. Initial contrast6.068:1 light and6.036:1 dark. Explicit focusable span outline appears; default passive Avatar has no interactive state layer requirement. Generic native hidden paint defect reported separately AV-N1. No Figma/pixel parity claim. |
| AV-S1 / v1 | PASS | Children priority, trimmedA, astral first codepoint👩, silhouette; held pending/error renderSR with hidden image; success renders image, fallback gone. Normal/reduced visual poses viewed. Long fallback clipping is the predeclared allowed counterexample. |
| AV-S2 / v1 | PASS | srcSet-only source resolves; img/ref/attrs and exact load,error,load callbacks pass6 contexts; old slow completion cannot replace new source; empty resets toSR; offscreen lazy0→1request after real scroll. Native cached/prehydration callback replay excluded by contract. |
| AV-A1 / v1 | PASS | Exactly one expected root role/name in success/pending/error, chosen aria-label/labelledby, decorative and explicit suppression; six scoped axe scans0violations, extra touch scan0. Browser accessibility tree is evidence; physical AT unverified. Native-hidden exposure is a separate AV-N1 defect. |
| AV-I1 / v1a | PASS | Native pointer handler/ref/data/title forwarded; click once, Enter does not synthesize span click; passive default skipped. Native-v2 corrected keyboard controls pass3 engines; touch callback exactly1. Initial WebKit oracle failures retained. |
| AV-N1 / v1 | FAIL | Native hidden=true left both branches visible40×40 and hit-testable in no-CSS minimal subpath consumer; bare span0×0. Toggling back to hidden fails again. Browser role snapshot includes both names. Inner imgProps.hidden passes; native until-found unexecuted. |
| AV-X1 / v1 | FAIL | Native span visibility integration fails. Named40px Avatar in Dialog→Popover can coexist with real host action; List40px and nested theme/scoped state preserved. Production no-JS HTML contains real src and initials; hydrated source loads3 engines with no page errors; streamed Avatar40px Chromium. Source replacement while nested overlay open not executed. |

Spatial evidence:6 complete recordings;15–36frames; each root/neighbor rule15–36samples; each visible image pair9–19samples. Max gaps: Chromium normal45.2ms/reduced44.6ms; Firefox13/11ms; WebKit18/17ms. All≤100ms;0sampled excursions beyond0.5px; zero truncation/insufficient pairs. Native video25fps/6.24seconds retained; six broad seeked frames and eight0.1s lifecycle frames actually viewed. The images show SR→blue photo→green latest photo→SR without travel. These discrete frames do not establish sub-frame certainty or every native frame; no unsupported interpolation claim is made.

## Anomalies and investigation beyond assertions

**AV-AN01 → confirmed defect AV-F01, AV-N1/AV-L1.** All6 initial runs observed hidden Avatar painted40px while bare hidden span had no box. Competing causes: diagnostic global CSS, prop not forwarded, component author display override, intended documented exception. Fresh native-v2 imports only public Avatar/ThemeProvider subpaths, includes no diagnostic CSS and uses native bare controls. hidden=true is present, initials root is elementFromPoint hit, both named roots appear in browser snapshot, both branches remain40×40 through false→true toggling in all3 engines. There is no source-supported visibility exception. Author root display:inline-flex overrides user-agent hidden rule. Medium/P2; functional/visual/layout/accessibility/integration/browser claims FAIL. No fix or re-verification performed because audit-only scope.

**AV-AN02 → wrong oracle closed by control, AV-I1.** WebKit plain Tab went from Before to explicit tabindex Avatar rather than scheme button. Native-v2 shows Before→trailing input both with and without default passive Avatar, and Alt+Tab reaches After. Native macOS keyboard behavior, not added default Avatar focusability. Initial two failures remain in raw/audit-results.json; justified v1a criterion and rerun recorded.

**AV-AN03 → unrelated-owner unconfirmed observation.** Under dark scope, the harness List item appeared on a light surface with pale text; Avatar itself retained correct dark colors/contrast. Potential causes include List's transparent/owner-surface contract or component theme behavior. Parent received exact harness/source/background context and screenshot images/chromium-dark.png for a later independent List owner. No Avatar defect or List conclusion asserted; this report does not recursively audit the host.

**AV-AN04 → fixture/recorder artifacts closed for covered checks.** Missing ffmpeg decoder, JS predicate and decodable404 response documented in recorder-artifacts.md. Native decoder control and undecodable-response rerun resolve the relevant observation. Native bare-img comparison proved valid404SVG load is ordinary native behavior. Original artifacts/timeouts retained.

Other observations examined: real native callback logs/currentSrc/ref targets, image visibility/fallback text, root geometry, paired sibling offsets, accessibility names/tree, hit testing, console/page errors, themes/forced-color boundary, tight layouts and nested overlay action. Source error requests intentionally emit404 resource logs; no Avatar page/hydration exception observed. Firefox console has React development timestamp diagnostics, retained without treating them as product errors.

## Component checklist

Statuses apply only to executed scopes and do not imply all possible content/devices are verified.

| Category | Status | Evidence / scope / limits |
| --- | --- | --- |
| Functional correctness | FAIL | AV-N1 root hidden fails; AV-S1/S2 fallback/lifecycle/srcSet/ref/callback checks pass in all six engine-motion runs. |
| Behavioral correctness | FAIL | AV-N1 repeated native hidden toggling fails in minimal consumer; rapid source replacement/recovery and passive focus pass. |
| Visual correctness | FAIL | AV-N1 visible hidden avatars confirmed in viewed minimal images; ordinary size/shape/crop/fallback images inspected in all3 engines. |
| Motion correctness | PASS | AV-M1 stationary source-swap contract:6 complete actual-rectangle recordings,0 sampled violations,15–36 frames, max rAF gaps11–45.2ms; normal/reduced poses and native video frames viewed. No geometric animation is promised or observed; interpolation/overshoot requirement N/A. |
| Layout stability | FAIL | AV-L1 source-only box and sibling alignment pass; hidden root incorrectly retains40×40 allocation. |
| Accessibility | FAIL | AV-N1 hidden avatars remain in browser role snapshot; AV-A1 names/decorative suppression and six axe scans plus touch scoped scan pass. Physical AT unverified. |
| Keyboard interaction | PASS | AV-I1 passive Avatar excluded from sequential focus; native equivalence control passes all3 engines. WebKit plain Tab differs from button-order assumption; retained initial failures and justified oracle correction. |
| Touch interaction | PASS | AV-I1 Chromium emulated390×844 touch: actual viewport390, explicit root callback once, source-control tap successful. Physical device unverified. |
| Responsive behavior | FAIL | AV-G1/L1 original size/viewport controls pass in constrained120px parent and320/390px viewports. Bounded followup AV-E4/AV-F02 fails at actual root200%: shortAB wraps out of view in ListItem32/40px masks. Original wrapper200 did not enlarge Avatar rem glyphs. Native browser zoom remains UNVERIFIED. |
| Integration | FAIL | AV-N1 native visibility contract fails; named Avatar within Dialog→Popover, List default40px and nested theme composition pass. Source replacement while nested overlay open unexecuted. |
| Theme compatibility | PASS | AV-V1 Avatar own light/dark/nested theme colors correct in all3 engines; initial contrast6.07:1 and dark6.04:1; Chromium forced-colors1px boundary visually inspected. Unrelated List surface observation routed unconfirmed to parent. |
| RTL | PASS | AV-G1/X1 actual RTL320px in all3 engines; Chromium touch390px native panel viewed. Avatar's own geometry/contents preserved. |
| SSR and hydration | PASS | AV-X1 production Next /selection-controls no-JS HTML/image-src and hydrated image in all3 engines; initials/images retained documented dimensions; no hydration/page errors. Prehydration native event replay is not promised. |
| RSC compatibility | PASS | AV-X1 actual server-owned Next page imports Avatar from built public package, passive initials render without JS, Chromium streamed Avatar40px. Built wrapper lacks use-client; private image branch retains directive. Native Node export graph/import was not independently executed. |
| Browser compatibility | FAIL | AV-N1 reproduced in Chromium156.0.8078.4/Firefox157.0/WebKit27.2; remaining finite core matrix passes after native-keyboard oracle control. macOS only. |

## Findings and handoff

**AV-F01 — medium/P2 bug:** Avatar overrides the native hidden attribute in both rendering branches.
Repro: native-v2.html, hidden initials + successful image alongside bare hidden span; toggle false→true. Expected no paint/layout/hit/role exposure; actual40×40 visible named avatars in all3 engines. Root author display overrides UA hidden styling. See [findings.json](findings.json), [images/chromium-minimal-hidden.png](images/chromium-minimal-hidden.png), [images/webkit-minimal-hidden.png](images/webkit-minimal-hidden.png), [raw/supplemental-results.json](raw/supplemental-results.json). Fix identity: none, audit-only; affected contract requires independent rerun after a fix.

Existing-test gaps: colocated Avatar tests cover SSR/streaming, lifecycle/callbacks/lazy, stable endpoint height, theme, forced-color boundary and axe. They do not protect native hidden semantics in either branch; explicit first-codepoint boundary/srcSet-only/latest-source race and paired intermediate geometry are also absent. No Avatar IDs currently match the central seed registry; local AV IDs used. A regression should compare actual hidden box/roles/hit behavior against bare span with native prop toggling, rather than asserting attribute forwarding alone. Tests/registry unchanged by audit.

Methodology gaps found: native prop acceptance needs equivalent native semantic controls; browser keyboard setting differences require native sequence controls; HTTP status alone is an invalid image-failure oracle; diagnostic scripts need bounded waits/type syntax checking, and recorder metadata should separate preference from spatial results. These are QA improvements, not additional product Issues.

Remaining UNVERIFIED: Figma/full official visual parity; physical touch/AT; browser zoom of all typography; hidden-until-found; every img-native attribute; additional OS/real-browser distributions; source changes while nested overlay open; native Node export import/CSS-free graph execution; production tree-shaking/performance benchmarks; baseline comparison/human signoff. None is inferred PASS. No baseline candidate generated, no human signoff/approval requested or submitted.

## Images actually viewed and accessible references

Viewed official source: official-list-specs.png.
Viewed diagnostic images: chromium-no-preference-matrix.png, chromium-no-preference-native-hidden.png, chromium-dark.png, chromium-no-preference-rtl320.png, nested-overlays.png, lifecycle-loading.png, lifecycle-success.png, lifecycle-error.png, firefox-no-preference-matrix.png, webkit-no-preference-matrix.png, chromium-forced-colors.png, story-in-list.png, story-image.png, chromium-minimal-hidden.png, webkit-minimal-hidden.png, next-ssr-nojs.png, touch390-rtl-native.png, native-video-contact.png, native-lifecycle-contact.png, reduced-loading.png, reduced-v2-success.png, reduced-v3-success.png, reduced-v3-error.png. Other captured files are not claimed viewed.

Accessible official sources:

- [Material Lists specs](https://m3.material.io/components/lists/specs), real-browser HTTP200 accessed2026-11-28; official page revision not exposed. Default web CSS-px adaptation of dp documented.
- [Pinned AndroidX ListTokens](https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ListTokens.kt), accessed directly, local private reference retained; default40/corner/color/type roles.
- [Base UI Avatar](https://base-ui.com/react/components/avatar),1.9.0 docs accessed2026-11-28; native stacked image/lazy/SSR guidance.
- [HTML hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), Living Standard updated2026-11-27, accessed2026-11-28.
- [HTML images](https://html.spec.whatwg.org/multipage/embedded-content.html), native source semantics.
- [WCAG non-text content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html), accessed during discovery.
- [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), accessed after run to clarify predeclared criterion.

No GitHub Issue, asset upload, source fix, baseline approval or review action was performed by this component reviewer.


## Bounded original-owner enlargement followup — 2026-11-29

New pre-control inventory: enlargement-inventory.md, mechanically saved2026-11-29T00:18:21.180Z; first new component UI2026-11-29T00:20:09.247Z. Original initial-inventory.md remains unchanged. Parent/ListItem observation was disclosed before controls; not blind discovery. No original suite/product/tests/baselines rerun or changed. Independent sources/graphic exceptions/criteria were saved BEFORE new controls; observed wrapping prompted enlargement-wrap-amendment.md BEFORE the direct-string discriminator.

Scope:3engines,3font modes,3accepted sizes, standalone/ListItem and bare unbounded/rem-mask/fixed16px/SVG controls, plus3engine root200 direct-string/span/nowrap/native-anywhere discriminator. Exact API/props/fonts/geometry/platforms/timestamps/results are in enlargement-control.json. All12contexts complete with no page errors; main9contexts no console warnings/errors. First3mode matrix glyph spans are diagnostic children; direct-string followup excludes that as an explanation. Native browser text-only/full-page zoom was not exercised, and these CSS controls do not establish globalWCAG1.4.4 conformance.

| ID | Status | Bounded result |
| --- | --- | --- |
| AV-E1 | PASS | All3engines: baseline root16/wrapper16/Avatar16px; wrapper200 root16/wrapper32/Avatar16px; root200 root32/wrapper16/Avatar32px. Roots remain32/40/56px. Prior wrapper200 case enlarged surrounding inherited text only, not Avatar's explicit rem glyphs. |
| AV-E2 | PASS (mechanical scope only) | Standalone/ListItem own roots and computed fonts match within0.5px. Their line layouts differ; do not infer equal appearance from this mechanical pass. AV-E4 judges that difference. |
| AV-E3 | UNVERIFIED | StandaloneAB partially side-clips in32/40px at root32; text advance~42.22px. Large56fits. Rem native mask reproduces; unboundedAB and complete fixed16px/SVG controls demonstrate legitimate alternative graphic policies. Public Avatar policy does not settle standalone resize behavior; roleimg/fixed dimensions do not independently excuse clipping, while WCAG permits at least one scaling mechanism and certain graphic exceptions. Resolve policy and native resizing evidence separately. |
| AV-E4 | FAIL | Default40/small32 directAB inherits ListItem overflow-wrap:anywhere, wraps into two48px-spaced text rectangles (combined85.5–86px), and becomes nearly empty through clipping in all3engines. Bare mask+anywhere reproduces; nowrap control restores one line but leaves separate side-clipping policy unresolved. Span children match direct-string failure; large56remains complete. |

**New confirmed findingAV-F02 — medium/P2 visual defect:** Avatar initials wrap out of view inside ListItem when the root font is enlarged. OrdinaryAB in the documented integration must remain recognizable; arbitrary long-child truncation and complete fixed-size graphics are legitimate counterexamples but do not justify losing almost both letters. This is a reasoned visual/identity requirement, not a claim that Material mandates a particular200% type policy. Source mechanism is root-relative typography inside a pixel mask plus inherited prose wrapping; Avatar owns its identity presentation, and ListItem is the evidenced integration host. No independent ListItem-only defect assigned. Suggested fix must adopt a coherent complete-graphic/adaptive-text policy and protect initials from prose wrapping; nowrap alone does not close all scale issues. See findings.json and the direct-wrap images.

AnomalyAV-AN05 disposition: reported clipping is physically reproduced; standalone policy remainsUNVERIFIED(AV-E3), whereas integration loss is confirmedFAIL(AV-E4/AV-F02). Canvas single-line ink metrics cannot model the2line case, so no vertical ink-loss pixel count was inferred from them; real Range rectangles and viewed native screenshots support the finding. Small raster/metrics differences across engines are not parity defects.

Updated checklist impact: Responsive behavior becomesFAIL forAV-E4; Visual/Layout/Integration/Browser remainFAIL with this additional finding. Accessibility alreadyFAIL for native hidden; new followup makes no universalWCAG failure claim. Other original checklist statuses apply only to their retained execution scope. Original SSR/motion/input evidence is unchanged.

Actually viewed8new images: enlargement-images/chromium-baseline.png, enlargement-images/chromium-wrapper200.png, enlargement-images/chromium-root200.png, enlargement-images/firefox-root200.png, enlargement-images/webkit-root200.png, enlargement-images/chromium-root200-direct-wrap.png, enlargement-images/firefox-root200-direct-wrap.png, enlargement-images/webkit-root200-direct-wrap.png. Other new captured images are not claimed viewed. Main raw snapshots and direct-wrap fields remain in enlargement-control.json/enlargement-wrap-control.json; immutable harness modules are enlargement-v1.tsx and enlargement-wrap-v2.tsx.

Followup references accessed2026-11-29: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html(updated2026-09-06), https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html(updated2026-06-28); reuse original exact accessible MD3/pinnedAndroidX sources. Remaining next checks: chosen standalone graphic/text resize policy; native browser200% resizing/zoom; independent exact rerun after any future fix. No baseline, source fix or approval performed.
