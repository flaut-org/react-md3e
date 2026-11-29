# UI QA report — MenuRadioGroup

Task / original requirements: Comprehensive independent catalog audit/backlog, assigned only MenuRadioGroup. Original request and execution contract are in orchestration/original-user-request.md and agent-brief.md. No product/test/baseline fixes, Issues, uploads or approvals by this reviewer.
Component purpose/public contract: A named menu setting group with mutually exclusive string selection, independent from neighboring groups; controlled/uncontrolled ownership, disabled propagation and cancelable change callback; native div props/ref. It participates in its parent Menu navigation/layout/portal; it is not a native form radio input.
Commit/worktree: /Users/abriginets/react-md3e at7d51532e4ab8785c9ccca063079a47de7272f435. Own writes only this diagnostic directory. Reviewer: /root/qa_menu_radio_group.

## UI Invariant Discovery — completed before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), v1, saved **2026-11-29T20:13:30.412Z**. SHA256 d2189b48289f12afb0067cc9baf39eed9fe6e26c5fe9c494f560d24299dd6d2f.
First library UI check: **2026-11-29T20:17:32.201Z**. Report saved 2026-11-29T20:30:39.799Z.
The initial document records all six discovery bases, seven categories, anatomy/state/input map, explicit/derived criteria, legitimate counterexamples, fixed tolerances, spatial envelopes and finite scenarios. No component UI, existing screenshots/traces/outcomes or sibling findings were examined before it was saved. Required design/architecture docs contain implementation descriptions/past verification statements; exposure was disclosed, and those claims were not evidence of present correctness.

Sources actually accessed: official exact Material menu overview/specs/guidelines/accessibility pages rendered HTTP200 in Chromium; living November2025 Expressive update. W3C APG menu pattern and ARIA1.2, Base UI1.9.0 public docs, pinned AndroidX MenuTokens.kt revision33b3d2d28722bf91670634ab0e707192330de497. Public menu types/exports and repository contract/workflow/utilities read. WHATWG hidden standard supplemented MRG-09 after observation. Exact access metadata: [source-access-control.json](source-access-control.json). Wholesale reference material stays in source-local/ and must not be published. No Google Figma node/pixel parity claimed. Grouped surfaces are the explicit repository web adaptation; official M3 recommends web dividers. No exact Android baseline token geometry was imposed on this wrapper.

### Inventory amendments / retained failures

Recorded 2026-11-29T20:19:39.837Z. Initial inventory preserved unchanged.

- A1 / MRG-01: audit-v1 unexpectedly required the cumulative callback count to remain2 after reactivating checked Beta. That assertion was stricter than v1's distinct-value commit/callback contract. The public onChange contract does not guarantee suppression on selected-option activation, and a menu action can legitimately report the selected command on repeated activation. Keep the original failure/raw event log. Verify per-activation <=1 callback and unchanged selection on repeat; continue to require exactly one callback when choosing a different value. This is a diagnostic oracle correction, not a product fix or a threshold change. Supporting sources: docs/components/menu.md Public API; public MenuRadioGroupProps; APG menu action/selection contract. No corresponding existing baseline or green test used as authority. Rerun independent groups/persistence in all3 engines.
- A2 / MRG-03: audit-v1 used locator.click() on aria-disabled items. Playwright correctly refused actionability and timed out, so the attempted click did not exercise the disabled control. Retain that diagnostic failure; use browser.mouse.click at measured control center and actual key input, then inspect event/ARIA values and neighboring enabled-group selection. No product expectation changed.
- Exposure E1 (after discovery): parent reported a MenuRadioItem sibling lead about group-callback cancellation closing the menu and a MenuGroup long-compound-caption lead. Own v1 already allowed dismissal after group-level selection veto; tests independently retained previous group value and compared explicit item onClick veto. No cancellation defect inferred. Compound caption remains only a source-informed exploratory lead until own controls establish geometry/impact.
- Source supplement S1 / MRG-09 (after hidden observation): WHATWG HTML Living Standard, https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute, last updated27Nov2026, accessed via web tool29Nov2026. The Hidden state is nonrendered; stylesheet display rules can override it, and authors must preserve expected hiding. This supports the predeclared native-div visibility criterion; it does not revise it. Raw hidden observation is retained.

- A4 / MRG-07, discovered during native-frame review after the geometry run: WebKit glyph paint disagreed with stable line-box/Range rectangles; Chromium reduced first-visible native image also appeared narrower than later frames without a matching rectangle-width change. The original glyph-dimension and paired-geometry contract is unchanged. Both observations were retained; bounded screenshot-free repeats and separate screenshot controls followed. Native-versus-layout discrepancy remains an open attribution hypothesis, not an exception fitted to green assertions. Details below.

## Execution and invariant results

Commands: asdf exec node read-sources.mjs; node --experimental-strip-types audit-v1.mts, controls-v2.mts and paint-controls.mts; node final-controls.mjs (all full paths under this directory). Browser/HTTP calls used authorized require_escalated. Own services/builds/global tests/cleaners were never started. Firefox uses only spawned browser CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-menu-radio-group, the predeclared host workaround. V1 harness remained immutable and its menu-radio-group-v1 marker and actual DOM props were checked; Vite cache/HMR was not relied on. Mobile meta viewport and actual innerWidth/clientWidth390 verified.

Actual browsers: Chromium156.0.8078.4; Firefox157.0; WebKit27.2; macOSarm64, Node26.13.1 / Playwright1.64.1. All own browsers/contexts closed in finally blocks. Browser warnings/page errors: none in the monitored audit/control runs. Installed public-package imports only for the consumer harness; testing utilities alone import source. Emitted group JS retains use client. No standalone react-server Node oracle used.

Failed attempts retained: audit-v1 has one overstrict repeat-callback assertion and one disabled locator-actionability timeout per engine; corrected cases pass in controls-v2 without changing product behavior or the immutable inventory. Hidden assertion failures remain genuine FAIL, even though later diagnostic confirmation checks use PASS to mean successful reproduction. Initial Python contact helper failed because Pillow is unavailable; retained script, then used installed sharp and Playwright ffmpeg for unaltered native decode/crops. ffmpeg metadata-only invocation exits1 because no output was requested; it was a probe, not a product check.

| Invariant / version | Status | Expected vs observed and scope | Evidence / adequacy |
|---|---|---|---|
| MRG-01 v1+A1 | PASS | Distinct selection exactly one callback; at most one checked child/group; second group unaffected; both values survive reopen. Repeated checked activation reports one same-value callback and leaves state stable; no unsupported suppression promise. | controls-v2.json all3; audit-v1 raw failure retained. |
| MRG-02 v1 | PASS | Frozen owner retains Alpha while reporting requested Beta; owner update switches without new user callback; normal controlled update and missing default value covered. | audit-v1.json all3. |
| MRG-03 v1+A2 | PASS | False/newly preventDefault retain prior value; default item dismissal may still close. Explicit item onClick veto cancels activation/dismissal. Disabled group/item withstand actual mouse coordinates and Enter/Space; independent group works. | audit-v1 cancellation; controls-v2 actual disabled input all3. |
| MRG-04 v1 | PASS for visible groups | Fresh pointer opens parent container, fresh keyboard focuses Alpha; Home/Down crosses into Gamma without change; End/activation, Tab to after input, Shift+Tab to opener and Escape restoration work in all3. Group/caption adds no extra focus stop. Hidden exception is a defect underMRG-09. | audit-v1 focus/event snapshots, real inputs. |
| MRG-05 v1 | PASS for declared nonhidden boundaries | Group captions precede own choices and wrap; 200% Arabic text at320×480 and480×320 remains scroll-reachable/selectable; compound caption320×240 fits the chosen case without horizontal scrollbar. Endpoint grouped gap2px; ordinary geometry stable. Scrolling rows beyond popup viewport is the predeclared exception. | Viewed boundary images; audit-v1/controls-v2 and paired settled boxes. Longer unbroken strings not universally claimed. |
| MRG-06 v1 | PASS for static checked/disabled/themes; transient paint UNVERIFIED | Viewed static captions/selection/checkmarks/focus and actual supported Chromium forced-colors are legible. Native WebKit opening text appearance is unresolved underMRG-07/I02. | Static images and axe all3; native frames/paint-controls. Figma/AT unavailable. |
| MRG-07 v1 | UNVERIFIED overall | Actual rect envelope/alignment/scaled gap/trigger stability and caption line height pass; normal real interpolation and reduced instant endpoints evidenced. WebKit rasterized glyph distortion repeats despite constant Range/line-box bounds; capture/compositor attribution unresolved. | All motion JSON + viewed native contacts; no blanket motion PASS from geometry. |
| MRG-08 v1 | PASS | Selection works beyond160px overflow-hidden parent; nested Dialog stays when Menu escapes, next Escape closes Dialog; resize keeps long choices reachable. Rapid interrupted toggles do not duplicate the distinct accepted change. | audit-v1 + viewed constrained/nested images, Chromium scoped integration. |
| MRG-09 v1+S1 | FAIL | Native id/class/style/title/ref/names work; hidden=true group is ~209×90px/display:flex, AX-visible, focusable and touch-hittable versus bare hidden div0×0. | all3 raw and viewed hidden contact; final-controls trusted touch. MRG-F01. |
| MRG-10 v1 | UNVERIFIED overall | Built Storybook group selection/persistence works all3. Production Next controlled/uncontrolled group works, HTTP200 no-JS triggers/portal omission expected and no hydration console errors. Server-authored/streamed group specimen unavailable. | audit-v1/final-controls; actual client directive preserved. SSR/hydration scoped PASS, RSC group path unexecuted. |

### Spatial and native-motion evidence

Pre-test envelope allowed deliberate1.05 vertical overshoot; the actual peak147px from140px settled group is within that contract. Gap scales0–2.1px, inline edges/width stay coupled, caption line box16px stays within its declared1px tolerance, trigger remains stable. Shared recordMotion armed before real input; analyzeSpatialConstraints and expectSpatialConstraints used actual paired intermediate rectangles. No fake clock, altered duration or animation pause. Zero sampled spatial violations, no truncation or missing pairs in the first-run contracts.

| Run | Frames | Max rAF gap | Paired group samples | Distinct normal interior heights | Violations / truncated |
|---|---:|---:|---:|---:|---|
| chromium-normal | 77 | 19.1ms | 57 | 10 | 0 / false |
| chromium-reduced | 78 | 19.3ms | 36 | 0 | 0 / false |
| firefox-normal | 151 | 13.0ms | 115 | 22 | 0 / false |
| firefox-reduced | 152 | 17.0ms | 72 | 0 | 0 / false |
| webkit-normal | 79 | 26.0ms | 57 | 11 | 0 / false |
| webkit-reduced | 80 | 31.0ms | 37 | 0 | 0 / false |

Screenshot-free repeat recordings have max gaps47.8/54.5ms Chromium normal/reduced,27/23ms Firefox and30/30ms WebKit; all below100ms predeclared bound, paired geometry adequate. Normal native animation/interior poses exist; reduced motion has no interior-pose obligation. Native videos640×600 were decoded at25fps without resize/interpolation and contact crops retain native pixel scale. Metadata records frame indices; selected contacts and full WebKit frames were actually viewed. This is sampled evidence, not every native/sub-frame absence assurance. Native WebKit paint anomaly means glyph correctness remains UNVERIFIED despite adequate rectangles/cadence.

## Anomalies and investigation beyond assertions

- **A1 / MRG-01 — diagnostic wrong oracle, resolved.** Selected Beta reactivation emitted a third cumulative callback, contradicting the script's stricter assertion. Source/public contract does not promise suppression. The preserved failure is followed by an explicitly documented per-activation control; independent groups/persistence pass all3. No new product defect inferred.
- **A2 / MRG-03 — diagnostic actionability failure, resolved.** locator.click refused aria-disabled, so it did not perform an input. Actual mouse coordinates plus actual Arrow/Enter/Space reproduced blocked selection without callbacks while the enabled neighboring group selected successfully in all3. No product failure hidden.
- **A3 / MRG-09 — confirmed defect MRG-F01.** hidden=true is forwarded yet author flex overrides native hiding. All3 engines, bare-div control, AX/focus/hit checks, actual mouse and trusted touch establish the violation. Shared group-style source explains the mechanism. User consequence: unintentionally exposed/operable settings. Remains FAIL; no fixes/reverification performed.
- **A4 / MRG-07 — unconfirmed paint anomaly MRG-I02.** Initial clean WebKit normal native frames030–032 (25fps sampled times~1.16–1.24s) show tall/narrow captions/glyphs, frame033 ordinary glyphs. A bounded screenshot-free repeat reproduces it in both cycles (viewed contact f36/f38 andf68). Viewport, video and decoded frame are640×600 with unaltered crops; loadedRoboto verified; no simultaneous screenshots. Competing explanations: actual WebKit paint/compositor/inverse-scale synchronization; native video capture/timing artifact; font/raster path. The text Range remains14.0625px and line box16px, so the original green BCR assertion cannot discriminate paint. Separate no-video screenshots at40/90ms display ordinary glyphs, but before/after geometry jumps to a later/full pose during capture, making those captures inadequate to establish same-pose real rendering. Native distortion is reproducible; whether actual display users see it is unresolved. Next discriminating check: headed/native OS display capture or alternative capture backend against this exact fixture; no recursive pipeline audit here. Motion/paint conformance UNVERIFIED, not a confirmed bug.
- **A5 / MRG-07 — retained first-visible Chromium reduced native-width anomaly.** One original native frame appears to paint a narrower first group despite width156.609px in paired layout samples. A separate two-cycle screenshot-free reduced recording does not show the narrower treatment in viewed frames. Could be capture/first-paint artifact; not explained by endpoint correctness. Retain original native contact and repeat; no standalone product bug asserted, first-visible reduced paint claim UNVERIFIED pending independent display capture. This shares the capture-versus-layout investigation limit above.

Observation review included geometry, actual native pixels, caption readability, independent selected state, event counts/types/cancellation, focus, AX names/snapshots, hit testing, console, scroll reachability and nested integration. A green axe/geometry result did not dismiss A3/A4.

## Component checklist

| Category | Status | Evidence / scope / limitation |
|---|---|---|
| Functional correctness | FAIL | MRG-01/02/03 pass nonhidden selection/ownership/cancellation; MRG-09 fails native visibility. controls-v2.json, final-controls.json. |
| Behavioral correctness | FAIL | MRG-04 ordinary focus/exit and rapid interaction pass; hidden group receives End focus and input (MRG-09). |
| Visual correctness | FAIL | Viewed static themes/groups are readable; hidden group is painted. Native WebKit glyph paint remains unverified (MRG-I02). No Figma/baseline signoff. |
| Motion correctness | UNVERIFIED | Actual paired geometry passes normal/reduced across3 engines; native WebKit paint discrepancy and first-visible Chromium reduced capture remain unresolved. |
| Layout stability | FAIL | MRG-07 measured permitted overshoot/alignment/gap pass; hidden group unexpectedly reserves90px (MRG-09); native paint limits retained. |
| Accessibility | FAIL | Axe group scans zero violations across3 engines; names and checked/disabled states pass manually. Hidden group remains in AX and keyboard traversal (MRG-09). Physical AT unverified. |
| Keyboard interaction | FAIL | Fresh pointer/keyboard, Home/End/arrows, Enter, Tab/Shift+Tab and Escape pass for visible groups; End reaches hidden secret. |
| Touch interaction | FAIL | Ordinary coarse390px selection and48px targets pass. Actual trusted touch click activates the visible child of hidden=true group (final-controls.json). Emulation only. |
| Responsive behavior | PASS | Declared nonhidden boundaries: RTL200% typography320×480 to480×320; long caption/scroll reachability; German compound320×240; actual390px mobile viewport. No full viewport/content Cartesian claim. |
| Integration | FAIL | Constrained160px overflow-hidden parent and nested Dialog selection/Escape pass. Native div visibility integration fails against bare control (MRG-09). |
| Theme compatibility | PASS | Declared static Chromium light/dark, material/forest, standard/vibrant and real supported forced-colors control reviewed. Normal/reduced input/geometry run all3 engines. Untested cross-engine brand combinations not claimed. |
| RTL | PASS | Arabic caption/options at200% typography, logical alignment, scrolling and selection verified in Chromium. Cross-engine RTL Cartesian coverage not claimed. |
| SSR and hydration | PASS | Production Next3100/menus HTTP200, no-JS triggers/omitted portal control, actual controlled/uncontrolled group hydration and persistence; zero own console errors. |
| RSC compatibility | UNVERIFIED | Emitted group client directive preserved and actual Next client composition works. Available server-authored route lacks MenuRadioGroup; server-authored/streamed group path not executed. |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4, Firefox157.0, WebKit27.2: hidden repro in each; WebKit paint claim additionally unverified. macOSarm64, not iOS/LinuxCI. |

Native form reset/fieldset/submission and polymorphic render/as are NOT APPLICABLE: this menu setting group exposes div attributes and string selection, no native input name/form/reset participation or polymorphic API. No missing reset behavior inferred from defaultValue. Its inherited native hidden attribute remains applicable.

## Findings and handoff

Overall **FAIL**: MRG-F01 confirmed medium/P2; MRG-I02 medium/P2 investigation with affected motion claims UNVERIFIED. Full structured issues: [findings.json](findings.json). No Issues/assets uploaded by this reviewer; orchestrator owns consolidation/publication. MenuGroup shared styling may warrant consolidation only with its owner's actual evidence; this report's affected-component claims remain MenuRadioGroup.

Existing test audit: family menu.browser.spec.ts112–155 checks radio close/persistence and disabled ARIA; it does not independently prove two-group isolation, actual disabled group input, either group-level veto, ref/native visibility or canceled/normal native form reset (the latter inapplicable here). The motion test starting~330 slows the token to5s/seeks transforms; it is not evidence of real-speed cross-engine caption paint. Add native hidden regression with geometry/AX/focus/touch control, and keep glyph native-image review separate from line boxes. No tests or thresholds edited here.

Baseline candidates/human signoff: **UNVERIFIED**, none created or approved. Post-fix independent re-verification pending; same preserved contract must be reused. Physical devices/AT, Figma parity, CI/Linux and server-authored group RSC path unverified; exhaustive parent Menu audit is outside this owner.

Images actually opened with vision tooling (30; a contact's source screenshots are not individually claimed as opened):

- [images/chromium-storybook-selection.png](images/chromium-storybook-selection.png)
- [images/chromium-hidden-vs-native.png](images/chromium-hidden-vs-native.png)
- [images/chromium-theme-0.png](images/chromium-theme-0.png)
- [images/chromium-forced-colors-disabled.png](images/chromium-forced-colors-disabled.png)
- [images/chromium-rtl-large-320x480.png](images/chromium-rtl-large-320x480.png)
- [images/firefox-storybook-selection.png](images/firefox-storybook-selection.png)
- [images/webkit-storybook-selection.png](images/webkit-storybook-selection.png)
- [images/webkit-hidden-vs-native.png](images/webkit-hidden-vs-native.png)
- [images/chromium-theme-1.png](images/chromium-theme-1.png)
- [images/chromium-rtl-large-480x320.png](images/chromium-rtl-large-480x320.png)
- [images/chromium-compound-320x240.png](images/chromium-compound-320x240.png)
- [images/native-chromium-normal-contact.png](images/native-chromium-normal-contact.png)
- [images/native-chromium-reduced-contact.png](images/native-chromium-reduced-contact.png)
- [images/native-firefox-normal-contact.png](images/native-firefox-normal-contact.png)
- [images/native-firefox-reduced-contact.png](images/native-firefox-reduced-contact.png)
- [images/native-webkit-normal-contact.png](images/native-webkit-normal-contact.png)
- [images/native-webkit-reduced-contact.png](images/native-webkit-reduced-contact.png)
- [native-frames/webkit-normal/frame-030.png](native-frames/webkit-normal/frame-030.png)
- [native-frames/webkit-normal/frame-031.png](native-frames/webkit-normal/frame-031.png)
- [native-frames/webkit-normal/frame-032.png](native-frames/webkit-normal/frame-032.png)
- [native-frames/webkit-normal/frame-033.png](native-frames/webkit-normal/frame-033.png)
- [images/webkit-paint-screenshot-40ms.png](images/webkit-paint-screenshot-40ms.png)
- [images/webkit-paint-screenshot-90ms.png](images/webkit-paint-screenshot-90ms.png)
- [images/paint-repeat-webkit-contact.png](images/paint-repeat-webkit-contact.png)
- [images/paint-repeat-chromium-contact.png](images/paint-repeat-chromium-contact.png)
- [images/hidden-three-engines-contact.png](images/hidden-three-engines-contact.png)
- [images/chromium-touch.png](images/chromium-touch.png)
- [images/chromium-constrained.png](images/chromium-constrained.png)
- [images/chromium-nested.png](images/chromium-nested.png)
- [images/chromium-touch-hidden.png](images/chromium-touch-hidden.png)
