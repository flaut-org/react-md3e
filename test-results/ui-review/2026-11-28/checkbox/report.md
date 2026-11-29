# Checkbox independent UI QA report

Current closure update: **FAIL — four confirmed medium/P2 findings** after the bounded native uncontrolled reset investigation (A7). Original conclusions and corrective history remain preserved below; current machine-readable findings/summary include CB-FIND-05.

Original requirements: ../orchestration/original-user-request.md. Scope: Checkbox public API only. HEAD7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer /root/qa_checkbox.

## UI Invariant Discovery

Initial immutable inventory: initial-inventory.md; discovery-timestamps.json records saved22:04:42.295Z and first component UI22:07:51.413Z on2026-11-28. Six bases, all seven categories and finite scenario matrix are retained there. Original contract remains authoritative.

## Inventory amendments

| Revision / timestamp | Affected IDs | Timing / trigger | Source and rationale | Required rerun |
| --- | --- | --- | --- | --- |
| A1 / 2026-11-28T22:13:26.657Z | CB-M01 | After observation of recorder inadequacy | The reduced-motion DOM ripple surface intentionally has no box; the40px state layer is a pseudo-element. Preserve v1 zero-paired-sample failures. Record actual root/indicator/glyph rectangles in reduced mode, classify absent ripple geometry NOT APPLICABLE, and inspect computed pseudo40px plus native paint. Color interpolation is the actual finite presentation transition, so real intermediate background/border colors and native frames establish interpolation even though spatial poses remain fixed. This clarifies observation method, does not loosen geometry/cadence. | Short nontruncated normal/reduced segments, native frames, both directions. |
| A2 / 2026-11-28T22:13:26.657Z | CB-G02 (new) | After observed14px SVG prompted source cross-check | AndroidX CheckboxTokens.kt pinned89d9aa6a5b9fc6e4847002be42f3c6891b091c9e VERSION14_1_0 explicitly gives IconSize18dp; official Google Material Web checkbox/internal/_checkbox.scss at main (accessed today) also uses18px icon canvas and mark strokes2px. New explicit adapted-CSSpx invariant: checked/mixed SVG/icon presentation canvas is18×18px±0.5px inside the18px container; borders must not shrink it. SVG implementation is not required, only equivalent18px intended icon geometry. Consumer icon sizing override excepted; no such override here. Protect visual legibility and MD3 proportions. | Fresh on/off/mixed geometry + source evidence; classify if measurable. |
| A3 / 2026-11-28T22:13:26.657Z | CB-N01/CB-L01 | After diagnostic controls | Main audit v3 Chromium fieldset coordinate was offscreen, invalid positive; preserve. Rerun minimal onscreen native-form/fieldset controls incl first-legend exemption, pointer/Space/Tab, :disabled, callbacks and FormData. Main320px page overflow361px may be fixture min-content/grid constraints; attribution unresolved until a no-minimum consumer control. | Isolated fieldset fixture and compact control. |

## Execution and invariant results

Final execution uses initial inventory v1 plus timestamped A1–A4 amendments; raw diagnostic failures remain retained.

Post-observation amendment A4 / 2026-11-28T22:17:32.823Z: CB-V01 forced-colors requires system-color presentation across error as well as ordinary states, per public design phrase forced colors use system colors. The viewed forced-colors image retained reddish error controls, prompting a discriminating comparison with actual computed CanvasText/Highlight/HighlightText/GrayText under the same browser emulation. This is an explicit public requirement with derived per-state mappings (ordinary/error outline CanvasText, selected ordinary/error Highlight+HighlightText, disabled GrayText). If a system color itself is red, that is allowed; compare resolved values rather than appearance.


## Final execution evidence

Original request and scope are preserved in ../orchestration/original-user-request.md. Six discovery bases, anatomy/state/input map, counterexamples, seven categories, predeclared bounds and finite scenarios are in [initial-inventory.md](initial-inventory.md), saved **2026-11-28T22:04:42.295Z** before first library UI **2026-11-28T22:07:51.413Z**. This is a dedicated independent session. Public-doc descriptions of existing tests were exposed before discovery, but no test results, library images or component implementation were read before the inventory. Date paths follow the parent audit's2026-11-28 UTC identity; local Kyiv execution crossed midnight.

Environment: macOS arm64; Playwright1.64.1; Node26.13.1; Chromium156.0.8078.4, Firefox157.0 (isolated CFFIXED_USER_HOME), WebKit27.2; built public package HEAD7d51532e4ab8785c9ccca063079a47de7272f435. Services: built Storybook6106, diagnostic Vite6206, production Next3100. Only diagnostic files were written; no build, package/test/baseline edits, retries in repository tests, baseline updates or signoff performed. Firefox's already documented isolated browser app-data control was used from first launch; no normal launch failure occurred in this component session.

Commands: asdf exec node source-discovery.mjs (official live pages), audit-v1/v2/v3.mts, investigation-v1.mts, fieldset-check-v1.mts, motion-v1/v2/v3/v4.mts, final-controls-v1.mts, forced-colors-v1.mts, last-evidence.mjs, native-frame export/contact-sheet scripts; all relative to this directory in the recorded shell invocations. Direct HTTPS fetched the pinned AndroidX source after web extractor cache miss; no source unavailability inferred from that miss. Final general audit executed63 check records:55PASS/8FAIL; the Chromium fieldsetPASS used an offscreen coordinate and was invalid; proper minimal reproductions separately confirm the issue in all three. Assertion tally is not signoff.

| Discovery category | Contract and final status scope |
| --- | --- |
| geometry | CB-G01 PASS48/18/40px centered+edge hits; post-observation CB-G02 original inner-SVG oracle invalidated by A5; exact drawing parity remainsUNVERIFIED without a product finding. |
| layout | CB-L01 PASS actual stable rectangles, constraints, corrected narrow consumer. |
| motion | CB-M01 PASS bounded observed on/off/press/cancel/rapid/mixed normal and reduced scopes; recording caveats retained below. |
| visual | CB-V01 FAIL supported Chromium/Firefox error forced palette; ordinary theme/focus roles pass. WebKit native forcing isUNVERIFIED (A6). |
| state | CB-S01/S02 PASS controlled/uncontrolled/veto/mixed ownership. |
| interaction | CB-I01 FAIL hidden and inherited disabled access; CB-I02 PASS counts/cancel/disableRipple. |
| integration | CB-N01 FAIL hidden/fieldset; CB-F01 PASS explicit native form/validation values; CB-X01 PASS bounded overlay/parent composition; CB-H01 production SSR/hydration PASS, full RSC graph UNVERIFIED. |

### Per-invariant results

| ID / inventory | Status | Expected versus observed / evidence / adequacy |
| --- | --- | --- |
| CB-G01/v1 | PASS |3 engines root48px, box18px centered15px,40px layer inset4px,2px corners/outline.5point mouse and4edge touch actions activate intended target. audit-v3-results.json, investigation-v1-results.json, final-controls-results.json; state images viewed. |
| CB-G02/A2→A5 | NOT APPLICABLE (initial fixed inner-SVG oracle); exact paint parity UNVERIFIED |Original A2 test found SVG14px against assumed18px. Pinned AndroidX draws box+mark on one18px/legacy20px canvas; Material Web uses different normalized SVG/rect anatomy. Inner SVG size alone is not equivalent mark paint. A5 withdraws this oracle with sources; fresh geometry retained, no distinct legibility/public-contract defect established and no issue. |
| CB-L01/v1 | PASS |Paired rectangles and label position stable±0.5px. Constrained96px target stays48px; corrected320px/200% consumer has no page overflow inthree engines. Consumer word wrapping allowed. final-controls-results.json; chromium-compact-valid.png viewed. |
| CB-V01/v1+A4 | FAIL |Ordinary selected/error/disabled roles and focus distinguish states, branded light/dark inherit. Token contrast calculations active pairs≥6.02:1 and normal label≥12.09:1 (contrast-results.json); forced-color error keeps authored red. Source/actual-color probes prevent interpreting legitimate red GrayText as bug. Native auto/none controls show UA forcing in Chromium/Firefox; WebKit support=false limits its result to media/cascade observation. forced-colors-results.json+forced-support-results.json and viewed images. CB-FIND-04. |
| CB-S01/v1 | PASS |Actual mouse/Space/wrapping+for-label toggle once; fixed controlled values stay fixed; updating owner tracks; veto unchanged. Events are native Event and next booleans. rapid10click parity and countsthree engines. audit-v3-results.json. |
| CB-S02/v1 | PASS |Retained mixed stays aria=mixed while checked toggles; owner-cleared mixed becomes checked; submitted mixed checked/unchecked independently included/omitted. audit-v3-results.json, native forms and viewed state grid. |
| CB-I01/v1 | FAIL |Normal Space/tab/label paths, explicit disabled/readOnly and required focus pass; readonly exposes aria-readonly. hidden and inherited-disabled controls remain in Tab order. audit-v3-results.json, fieldset-control-results.json, last-evidence.json. CB-FIND-01/02. |
| CB-I02/v1 | PASS |Repeated actual clicks exactly10callbacks; mouse drag-out and emulated touch-scroll cancel preserve state and clear ripple; disableRipple ink0 while focus remains visible. investigation-v1-results.json/final-controls-results.json; native cancel frames viewed. |
| CB-F01/v1+A7 | FAIL |Duplicate valuesA/B, mixed-on, external associated input submitted; unchecked/explicit disabled omitted. Required valueMissing blocks submit and focuses visible control; accepted checked submits. The original reset snapshot was observed but its visible/native divergence was not investigated then. A7 independently confirms settled uncontrolled reset failure, CB-FIND-05; controlled reset policy remains consumer-owned. Native inherited-disabled value omission works, but controller mismatch is CB-N01 FAIL. audit-v3-results.json/fieldset-control-results.json. |
| CB-N01/v1 | FAIL |RootSPAN/inputINPUT refs, native names/for/id/ARIA work. hidden leaves48px visible operable target and AX node. Native fieldset input:disabled is true while visible/controller stays enabled. Explicit disabled and first legend positive controls isolate discrepancy. CB-FIND-01/02. |
| CB-M01/v1+A1 | PASS |Finalv4 actual paired root/box/layer/glyph/label+mixed rectangles, no violations all sixnormal/reduced; normal19/53/25distinct fill samples and native frames establish real interpolation. Reduced2states,0s transitions and no ripple; pseudo40px inset4checked indirectly. See sampling table and caveats. |
| CB-X01/v1 | PASS |Checkbox toggles within Dialog→Popover and overlay stays usablethree engines; constrained/scroll/transformed/overflow-hidden parents and Arabic RTL activation work. Consumer controls' other contracts not independently audited here. audit-v3-results.json, viewed chromium-nested.png/chromium-constraints.png. |
| CB-H01/v1 | PASS (SSR/hydration scope); UNVERIFIED (full RSC validation) |Production HTTP200 no-JS explicit-name checked Checkbox and native input styled48px. Hydrated real toggle and streamed checked Checkbox succeed. Distribution headers preserve use-client and root barrel no directive; complete independent package/RSC suite not executed. production-server.html, distribution-inspection.json, audit-v3-results.json. |

### Spatial/native-frame evidence

Bounds were fixed before recording:48×48root,18×18box centered15px,40×40layer inset4px, glyph contained in box and stable label;±0.5px,≥5paired samples/rule, max gap50ms and nontruncation. Expressive ripple can grow within its clipped40px layer; root/box/label cannot travel. No global ban on expressive overshoot was applied. Normal transition is background/border color interpolation, with static outer geometry. Reduced motion removes ripple geometry; it has no interpolation requirement.

| Final v4 run | Paired samples per rule | Max rAF gap | Truncated | Violations |
| --- | --- | --- | --- | --- |
| chromium-false | 66 | 43.20ms | false | 0 |
| chromium-true | 68 | 41.40ms | false | 0 |
| firefox-false | 131 | 11.00ms | false | 0 |
| firefox-true | 132 | 11.00ms | false | 0 |
| webkit-false | 72 | 25.00ms | false | 0 |
| webkit-true | 72 | 25.00ms | false | 0 |

No violating frame/interval or excursion occurred in adequate final samples. Native25fps frame crops were actually viewed for normal/reduced all threeengines (native-*.png), bounded controls (v2-native-*-false.png), and the v3Chromium reduced cadence-gap clip (v3-native-chromium-true.png). Video is40ms paint sampling, not sub-frame proof. v1Firefox hit240frame cap and215/166ms gaps; v3Chromium reduced56.7ms exceeded50ms. These attempts remain inadequate and retained, never retroactivelyPASS. Subsequent bounded controls/additional mixed scenario reruns used unchanged thresholds and fresh actual geometry; they close the named current scenarios rather than erasing earlier limits. The root's pseudo state layer cannot have its own DOM bounding rectangle; computed40px/inset4px and viewed paint supplement actual root/indicator data, not a claim of direct pseudo-element sampling.

## Anomalies and investigations beyond assertions

| ID / invariants | Observation and competing explanations | Discriminating checks / disposition / status |
| --- | --- | --- |
| CB-A01 / CB-N01,I01 | hidden rendered/hit/tab/AX despite attribute; could be deliberate consumer CSS or library override. |Bare hidden span/input under identical consumer rules disappear; all three actual hidden clicks/Space toggle. No consumer display override. Confirmed defect CB-FIND-01; FAIL. |
| CB-A02 / CB-N01,I01,F01 | Fieldset descendant edits while input:disabled; possible native span semantics vs form/widget expectation or offscreen test mistake. |Initial Chromium coordinate falselyPASS offscreen, retained. Fresh minimal form-owned fixture scrolls and measures;three engines pointer/Space callbacks+Tab persist, native input stays unedited. First-legend custom/native correctly enabled; explicit disabled correctly blocked. Disabled FormData omission and re-enabled latent value captured. Derived interoperable checkbox requirement violated; confirmed CB-FIND-02, FAIL. Bare span ancestry alone was not the oracle. |
| CB-A03 / CB-G02 | Mark SVG14px vs assumed18px; possible chosen viewBox/path anatomy vs token mismatch. |A2 initial18px-inner-SVG criterion was too strong. A5 pinned drawing comparison shows whole-canvas token anatomy and different normalized paths/strokes. No direct legibility/contract violation demonstrated. Corrected invalid oracle; no product issue. Exact optional paint parity remainsUNVERIFIED. |
| CB-A04 / CB-V01 | Error red survives forced-colors; could be actual red system GrayText. |Computed system probes distinguish legitimate disabled red (GrayText96,0,0) from error authored168,54,75. Chromium/Firefox native auto/none controls prove supported UA forcing and error-state bypass; WebKit support=false, native colors not forced. WebKit proves authored cascade only; physical UA/OS behaviorUNVERIFIED. CB-FIND-04; FAIL in supported emulation. |
| CB-A05 / CB-L01 |320px page scrollWidth361 and compact image shows fading previous overlay. Could be Checkbox overflow or consumer grid/fieldset minima/exit timing. |Fresh immutable checkbox-v2 marker, grid uses min(250px,100%), fieldset min-inline-size0, no open/closing overlay; all three scrollWidth320 with same48px target and200% text. Prior screenshot/fixture retained; closed as consumer/diagnostic artifact, not Checkbox defect. |
| CB-A06 / CB-M01 | v1Firefox recorder truncation/gaps; reduced ripple0paired samples; v3Chromium reduced56.7ms gap. |Preserved initial failures and A1 correction. Bounded actual-rectangle runs+native frames; finalv4 all six adequate with no violations. Failed run claims remainUNVERIFIED, final named-scenario scopePASS. |
| CB-A07 / discovery gap |One solid gray native video crop at v1Chromium frame18(~.68s) during simultaneous clipped screenshot capture. Could be recorder/screenshot interaction, decoder artifact or product paint. |Direct clipped screenshots do not show gray; no-screenshot native control video contains no gray and has actual interpolation; final spatial scopes unchanged. Treat as isolated unconfirmed recorder artifact with unknown exact cause; that single video frame isUNVERIFIED, no demonstrated product defect. Preserve native-frames-chromium-normal/frame-018.png. |
| CB-A08 / CB-M01 |WebKit native frames show selected label text after dragging out of the control. |Mouse cancel leaves state unchanged and clears ripple; label text is consumer content with normal text-selection behavior. Subsequent clicks clear selection. Intended native text-selection behavior; no generic user-select:none requirement. |
| CB-A09 / integration |Production console404. Could be Checkbox resource/CSS failure. |Response listener isolates /missing-avatar.png from existing Avatar fallback fixture; no Checkbox resource/hydration/page errors. Routed as unrelated fixture observation, no Checkbox defect. |
| CB-A10 / diagnostic |v1ambiguous span selector;v2Playwright rejected disabled label clicking before input. |Original script failures retained. v3 uses actual onscreen mouse coordinates, minimal controls separately reproduce; diagnostic guards were not product failures. |

## Component checklist

| Category | Status | Invariant/anomaly evidence and limits |
| --- | --- | --- |
| Functional correctness | FAIL | CB-S01/S02/F01 pass for booleans, mixed ownership, veto, refs and native validation/data; CB-N01 hidden/fieldset faults remain. |
| Behavioral correctness | FAIL | Real cancellation/rapid10click parity pass; inherited-disabled controller still changes/calls back (CB-FIND-02). |
| Visual correctness | FAIL | Viewed state/theme/focus images; corrected icon oracle is not a defect. Supported forced-error palette fails(CB-FIND-04); WebKit UA forcingUNVERIFIED. |
| Motion correctness | PASS | CB-M01: v4 all six normal/reduced on/off+rapid+mixed paired runs nontruncated, no violations, max gaps11–43.2ms; v1/v3 inadequacy retained. Native frames actually viewed. |
| Layout stability | PASS | CB-L01/M01: actual48/18/40px rectangles and label positions stable;96px constraints and corrected320px/200% fixture no overflow. |
| Accessibility | FAIL | Axe0violations in all three and public labels/error semantics verified; hidden control appears in AX snapshot and disabled-fieldset state not exposed; forced error palette bypass. Physical AT untested. |
| Keyboard interaction | FAIL | Space, refs, labels, required focus, readOnly and disabled prop pass; hidden/inherited-disabled targets remain Tab-operable. |
| Touch interaction | PASS | Chromium390px real CSS viewport; emulated center/edge taps, readOnly rejection and touch-scroll cancellation (no toggle/stuck ripple). Physical touch untested. |
| Responsive behavior | PASS | CB-L01:320×640 and640×320,200% text,96px constrained target; after fixing consumer grid/fieldset minima, scrollWidth=innerWidth320 in all three. |
| Integration | FAIL | Nested Dialog→Popover and transformed/scroll/hidden parents usable; native fieldset/UI mismatch and hidden native-prop defect. |
| Theme compatibility | FAIL | Material light/dark, forest dark and expressive light/RTL viewed, nested opposite scheme; role contrasts≥6.02 for active pairs. Forced error palette fails; separate standard-motion theme not executed. |
| RTL | PASS | RTL expressive state grid and Arabic wrapped label/200% text viewed; actual toggle works. Checkbox has no arrow-navigation direction contract. |
| SSR and hydration | PASS | Production/selection-controls HTTPS-equivalent local HTTP200: no-JS48px named checked control+input; hydrated real toggle; streamed Checkbox observed; no hydration/page error. Expected Avatar404 isolated. |
| RSC compatibility | UNVERIFIED | Built browser/native Checkbox retains use-client; root barrel does not. Production RSC parent/stream succeeds. Full independent package validation/consumer bundler graph not run. |
| Browser compatibility | FAIL | Chromium156.0.8078.4/Firefox157.0/WebKit27.2 actually exercised; hidden/fieldset defects reproduced across3; forced-error bypass demonstrated in supported Chromium/Firefox emulation. WebKit native forced-color behaviorUNVERIFIED. Real iOS/Windows untested. |

## Images actually viewed

- test-results/ui-review/2026-11-28/checkbox/chromium-states.png
- test-results/ui-review/2026-11-28/checkbox/firefox-states.png
- test-results/ui-review/2026-11-28/checkbox/webkit-states.png
- test-results/ui-review/2026-11-28/checkbox/chromium-hidden-prop.png
- test-results/ui-review/2026-11-28/checkbox/chromium-fieldset-control.png
- test-results/ui-review/2026-11-28/checkbox/chromium-focus.png
- test-results/ui-review/2026-11-28/checkbox/theme--scheme-dark.png
- test-results/ui-review/2026-11-28/checkbox/theme--brand-expressive-dir-rtl.png
- test-results/ui-review/2026-11-28/checkbox/chromium-constraints.png
- test-results/ui-review/2026-11-28/checkbox/chromium-compact.png
- test-results/ui-review/2026-11-28/checkbox/chromium-nested.png
- test-results/ui-review/2026-11-28/checkbox/native-chromium-normal.png
- test-results/ui-review/2026-11-28/checkbox/native-chromium-reduced.png
- test-results/ui-review/2026-11-28/checkbox/native-firefox-normal.png
- test-results/ui-review/2026-11-28/checkbox/native-firefox-reduced.png
- test-results/ui-review/2026-11-28/checkbox/native-webkit-normal.png
- test-results/ui-review/2026-11-28/checkbox/native-webkit-reduced.png
- test-results/ui-review/2026-11-28/checkbox/v2-native-chromium-false.png
- test-results/ui-review/2026-11-28/checkbox/v2-native-firefox-false.png
- test-results/ui-review/2026-11-28/checkbox/v2-native-webkit-false.png
- test-results/ui-review/2026-11-28/checkbox/chromium-compact-valid.png
- test-results/ui-review/2026-11-28/checkbox/forced-colors.png
- test-results/ui-review/2026-11-28/checkbox/production-no-js.png
- test-results/ui-review/2026-11-28/checkbox/storybook-default.png
- test-results/ui-review/2026-11-28/checkbox/glyph-checked-close.png
- test-results/ui-review/2026-11-28/checkbox/glyph-mixed-close.png
- test-results/ui-review/2026-11-28/checkbox/chromium-forced-colors.png
- test-results/ui-review/2026-11-28/checkbox/firefox-forced-colors.png
- test-results/ui-review/2026-11-28/checkbox/theme--brand-forest-scheme-dark.png
- test-results/ui-review/2026-11-28/checkbox/v3-native-chromium-true.png

- test-results/ui-review/2026-11-28/checkbox/chromium-forced-native-controls.png
- test-results/ui-review/2026-11-28/checkbox/firefox-forced-native-controls.png
- test-results/ui-review/2026-11-28/checkbox/webkit-forced-native-controls.png

No claim that other captured images were viewed. Native contact sheets preserve cropped real video pixels; captions indicate nominal25fps frame timing. No screenshot baseline comparison or baseline approval was performed.

## Accessible references and source limits

- Official Material Checkbox overview/specs/guidelines/accessibility: https://m3.material.io/components/checkbox/overview , /specs , /guidelines , /accessibility. Exact4URLs in source-access.json, HTTP200 in actual Chromium after JS loading; accessed2026-11-28T22:02:50.849Z onward. Official measurements and state/purpose guidance consulted. The accessibility keyboard table references chips; APG Checkbox semantics supersede that typo for this review.
- Pinned AndroidX token: https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/CheckboxTokens.kt , VERSION14_1_0; direct HTTPS success. Full download kept local only, not intended for public wholesale attachment.
- Official Google web corroboration: https://raw.githubusercontent.com/material-components/material-web/main/checkbox/internal/_checkbox.scss (main unpinned, accessed2026-11-28); icon geometry corroboration, not a claim this package must copy all web implementation choices.
- APG Checkbox: https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/ ; HTML checkbox: https://html.spec.whatwg.org/multipage/input.html#checkbox-state-(type=checkbox) ; native hidden: https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute ; fieldset: https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element . Living standard access2026-11-28, update2026-11-27.
- CSS Color Adjustment: https://www.w3.org/TR/css-color-adjust-1/#forced-colors-mode (CR snapshot2025-12-16); WAI-ARIA1.2 role/readOnly consulted; no readOnly anomaly found (aria-readonly=true in all three).
- Local AGENTS.md, README.md, docs/architecture.md, docs/components/checkbox.md, public Checkbox types, UI quality workflow/template, .codex/agents/ui-qa.toml and shared motion/spatial tools. Component/test/style sources were read only after discovery to explain observations/audit coverage.
- Figma not accessed; full Figma parity neither required nor claimed.

## Findings and handoff

Overall **FAIL**,three confirmed medium/P2 findings: CB-FIND-01 hidden native-prop behavior, CB-FIND-02 disabled fieldset/controller inconsistency, CB-FIND-04 forced-color error palette (supported Chromium/Firefox emulation). The inner-SVG icon-size claim was an invalid oracle corrected by A5 and is not a product issue. Full reproduction, expected/actual, severity, sources, evidence, root-cause confidence, acceptance criteria and regression recommendations are in findings.json. Parent consolidates/deduplicates and creates Issues; this reviewer did not create Issues or publish assets.

Test-oracle gaps and follow-up regressions:

- The seed requirement registry has no Checkbox-specific requirements; promote the validated local invariants and add regressions for the3 confirmed findings.
- Existing tests cover state/required/forms, but do not protect native hidden semantics, disabled fieldset/first-legend behavior, actual mark geometry, or error-specific forced-color values. forced-color-adjust:none alone is insufficient.
- The shared recorder cannot directly sample pseudo-element rectangles; reduced mode hides the DOM ripple surface while the pseudo state layer remains. Record actual root/glyph and inspect pseudo geometry/paint, with absent ripple explicitly NOT APPLICABLE.
- Fixed frame caps truncate high-refresh Firefox long scenarios; segment bounded transitions while retaining original failures. Combined clipped screenshots/native video produced one gray frame; retain and compare no-screenshot controls.
- Consumer fixtures need native fieldset/grid min-width controls and overlay-exit settlement before compact screenshots; invalid harness layout/transition captures must not become component defects.
- Official MD3 Checkbox accessibility page contains a chip keyboard table typo; APG resolved Space semantics instead of importing chip keys.

Remaining limits:

- Figma parity (not required; no Figma node accessed).
- Physical touch/keyboard devices, assistive technologies and Windows forced-color palettes; emulation is not physical-device verification.
- Full independent package/RSC consumer validation, production tree-shaking/performance benchmark, CI and canonical Linux visual baseline comparisons.
- Independent standard-motion theme transition variant; executed native normal/reduced motion used the supplied default expressive scheme.
- Exact cause of the isolated gray native-video frame in the screenshot+video recorder remains unknown; bounded no-screenshot controls do not reproduce it. This limits that artifact, not the adequate later transitions.
- No fixes were made or independently reverified; confirmed findings remain FAIL.

Baseline candidates/human image-diff review: **UNVERIFIED**, none generated or approved. Signoff identity/reviewURL/head: none. No fixes performed; independent re-verification is pending future fixes against the retained contract. Full package test/build/format commands intentionally not run in this shared immutable audit. Current diagnostics do not establish production bundle/tree-shaking performance.

## A5 oracle correction (after observation and reviewer challenge) / 2026-11-28T22:24:55.352Z

CB-G02 direct18px inner-SVG requirement was too strong. Pinned AndroidX Checkbox.kt draws box and check on one canvas (18px under styling-fix flag, legacy20px); a separate14px SVG may represent a different viewBox/path coordinate system legitimately. The fixed-mode path segment spans9px with2px square-cap stroke; the library path normalized into its14px SVG spans8.17px with1.46px butt stroke; Material Web uses a distinct18px SVG/rect anatomy (mixed rectangle10px). Comparing only SVG bounding boxes is not equivalent paint geometry. Preserve A2 and its initial failed criterion; revised CB-G02 has unresolved paint/proportion adaptation criteria, statusUNVERIFIED, a corrected invalid oracle rather than confirmed specification defect. No distinct supported legibility/public-contract violation remained, so this is retained as a report limitation and not a product investigation issue. Source: direct HTTPS pinned Checkbox.kt at89d9aa6a5b9fc6e4847002be42f3c6891b091c9e; official Material Web checkbox.ts/_checkbox.scss at main. No current implementation-derived numeric tolerance is substituted.

## A6 forced-colors support qualification / 2026-11-28T22:25:20.691Z

Native positive controls per engine in forced-support-results.json separate authored @media behavior from actual UA forcing. Chromium/Firefox: matchMedia active=true, CSS.supports(forced-color-adjust,none/auto)=true, native auto button forces authored red/green/blue to the UA palette while none retains it; native checkbox auto resets authored accent toauto while none retains red. Checkbox error retains red with adjust:none: confirmed bypass in those supported emulations. WebKit: matchMedia active=true but CSS.supports none/auto=false, computed property absent; both native buttons retain authored colors, and both native checkbox accents remain authored. Therefore WebKit proves only authored media-query/cascade behavior, not UA/OS forced-color conformance. Error-state forced palette finding is narrowed to Chromium/Firefox emulated support; WebKit native forced-color behavior remainsUNVERIFIED. Physical Windows palettes remainUNVERIFIED. Native control screenshots were actually viewed.

## Final corrected handoff

Three confirmed medium/P2 findings remain in findings.json: hidden native-prop failure, native disabled-fieldset/controller inconsistency, and error-state system-palette bypass in supported Chromium/Firefox forced-colors emulation. The icon-size candidate was withdrawn after equivalent-anatomy counterexamples; its failed initial oracle, sources, geometry and A5 correction remain recorded. WebKit native forced-color behavior isUNVERIFIED based on CSS support/native controls, while its authored media cascade was observed. All15 checklist rows are explicit in summary.json. No component changes or baseline approvals were made.

## A7 bounded native uncontrolled reset closure / 2026-11-29T00:02:47.083Z

Prior exposure: parent disclosed a Radio reset finding, which is not evidence of Checkbox impact. Retained own audit-v3-results.json reset snapshots already contain aria=true/native checked=false in all three engines, but their immediate timing lacked settled/FormData/default-state proof. The original CB-F01 claim that reset was observed did not establish reset correctness. Accepted defaultChecked:boolean permits explicit uncontrolled false/true controls. Before the new run, CB-F01-R1 requires actual user toggles to nondefault followed by native reset-button or HTMLFormElement.reset, with visible indicator/aria/native checked/submitted FormData returning coherently to initial defaults like equivalent bare checkboxes. Measure before/toggled/immediate/settled1s and callback logs. No native change callback obligation is invented; no controlled policy, remount or application reset handler substitutes for the native mechanism. Controlled checked and indeterminate reset policy remain consumer-owned and outside this closure. No prior findings are changed by the Radio lead.

## A7 execution and anomaly disposition — native uncontrolled reset

**CB-F01-R1: FAIL; CB-FIND-05 confirmed medium/P2 bug.** Source-discovery amendment saved 2026-11-29T00:02:47.083Z before new execution 2026-11-29T00:02:51.200Z. Both explicit defaultChecked values are accepted. The immutable fixture checkbox-native-reset-v1 imports the built public package, supplies no checked prop, does not remount controls, and logs reset events without changing application state or preventing reset.

In Chromium156.0.8078.4, Firefox157.0 and WebKit27.2, actual clicks first establish coherent nondefault visual/ARIA/native/FormData states. Both the real native reset button and existing-form HTMLFormElement.reset() then produce the same divergence after a settled one-second wait:

| Uncontrolled default | Visible glyph / aria-checked after reset | Native checked/defaultChecked | Submitted FormData | Bare control |
| --- | --- | --- | --- | --- |
| false | checked / true | false / false | omitted | unchecked/false, omitted |
| true | unchecked / false | true / true | included | checked/true, included |

All six method/browser cases retain that mismatch. Native form reset fires once; no additional custom or bare change callbacks occur. This callback observation is consistent with native reset and is not asserted as a defect. Competing explanations were invalid fixture/remount, application-controlled reset, native reset not occurring, and temporary pending render. Fresh immutable marker, absent controlled props, before/toggled snapshots, paired bare checkboxes, native defaultChecked restoration and settled one-second snapshots rule these out within the tested scope. Root-cause certainty is limited to the observed native/UI state split; no product internals were changed or inspected for this closure.

The earlier audit-v3-results.json already contained aria=true/native checked=false immediately after reset. That missed anomaly is acknowledged rather than treated as prior PASS evidence. The original scope’s controlled-reset caveat does not justify internally inconsistent uncontrolled presentation. CB-F01 reset coverage and affected Functional/Behavioral/Visual/Accessibility/Integration/Browser checklist claims are FAIL; other findings and checks remain unchanged. Controlled checked and indeterminate ownership remain consumer policy and were excluded.

Raw sanitized API/method/timing/state/callback evidence: [native-form-reset-control.json](native-form-reset-control.json). Saved initial amendment: native-form-reset-discovery.json. Reproduction: native-form-reset.html / native-form-reset-v1.tsx / native-form-reset-control.mts. Images actually viewed:

- test-results/ui-review/2026-11-28/checkbox/native-reset-chromium-button.png
- test-results/ui-review/2026-11-28/checkbox/native-reset-firefox-button.png
- test-results/ui-review/2026-11-28/checkbox/native-reset-webkit-button.png

Public-source references: accepted defaultChecked/native form contract in docs/components/checkbox.md at original HEAD; WHATWG input reset algorithm https://html.spec.whatwg.org/multipage/input.html#the-input-element (accessed2026-11-29). No new requirement for onChange on native reset is introduced. No fix or baseline change was made. Native TextField reset was not re-audited or changed. Current findings.json has four confirmed medium/P2 entries; no impact on Checkbox was inferred from Radio.
