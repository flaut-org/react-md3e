# UI QA report — MenuCheckboxItem

Task/original requirements: independent catalog audit and actionable backlog only; original request and execution contract are in ../orchestration/. Own scope: public MenuCheckboxItem composed in Menu. HEAD7d51532e4ab8785c9ccca063079a47de7272f435; review date2026-11-29, retained within the original2026-11-28 audit directory. No component/test/threshold/baseline changes. Reviewer: independent component agent /root/qa_menu_checkbox_item.

## UI Invariant Discovery — completed before testing

Initial immutable inventory: [initial-inventory.md](initial-inventory.md), mechanically saved **2026-11-29T19:41:50.046Z**. First library UI check **2026-11-29T19:43:08.717Z**. The initial file contains all six discovery bases, anatomy/state/input map, counterexamples,12 falsifiable invariants, seven categories, fixed tolerances and finite scenario matrix. No component UI/test outcomes/sibling reports were seen before saving. Design documentation contained implementer descriptions and historical claims; this exposure is explicitly recorded in the initial version and was not treated as current verification.

| Discovery basis | Actual source and role |
|---|---|
| Official specification | Exact MD3 menus overview/specs/guidelines/accessibility rendered HTTP200 in Chromium before inventory; November2025 Expressive update. Pinned AndroidX MenuTokens v0_210 at33b3d2d28722bf91670634ab0e707192330de497 fetched200; baseline tokens distinguished from living Expressive guidance. |
| Purpose | Multiple independent setting toggles while popup remains usable/open until dismissal. |
| Public contract | docs/components/menu.md; menu.types.ts/index.ts checked/defaultChecked, cancellation, disabled, closeOnClick, content, native div attributes/ref. No form-name/value, polymorphic render or native input-reset promise. |
| Spatial relationships | Label/support/leading/check/trailing within row; popup inheritance and vertical unfolding;48px coarse targets and density-specific fine targets. |
| User interactions | Actual MD3 accessibility plus WAI-ARIA APG menu composite; fresh pointer/keyboard entry, setting activation, cancellation and dismissal. |
| General UI quality | Repository workflow/config/template; WCAG resize/contrast; HTML hidden semantics. Figma and physical AT were not accessed. |

| Invariant category | Initial IDs |
|---|---|
| geometry | MCI-06/09 |
| layout | MCI-06/07 |
| motion | MCI-09 |
| visual | MCI-05 |
| state | MCI-01/02/03/11 |
| interaction | MCI-01/03/04 |
| integration | MCI-07/08/10/11/12 |

Pre-test motion contract: constant width/x at a fixed anchor; popup height0.001–1.05×settled height allows documented Expressive overshoot. Glyph dimensions remain stable; label center travels between anchor and final center with5% popup-height allowance. Intentional reveal clipping/compressed row spacing allowed; no full row containment oracle during unfolding. Tolerance0.75CSSpx; target minimum measurement tolerance0.5px. Paired coverage≥2; nontruncated; max rAF gap≤50ms; normal interpolation requires≥3 distinct poses. Reduced motion uses same endpoints without interpolation requirement. Selection replacing an existing leading icon should preserve label geometry.

## Inventory amendments and disclosed leads

[inventory-amendments.json](inventory-amendments.json) saved2026-11-29T19:47:05.463Z retains reasons/timing. Original inventory remains unchanged.

| Revision | Affected IDs | Observation and justified correction |
|---|---|---|
| AM-01 after observation, before fresh rerun | MCI-09 | Original diagnostic constrained the label top against a CENTER envelope. Convert to top by subtracting half its settled text height. Original failures preserved in motion-touch-results.json; fresh v2 recordings apply the same original center contract. No tolerance widened. |
| AM-02 after first dependent state timeout | MCI-02 | Public docs explicitly couple onClick cancellation with activation/dismissal; onChange cancellation guarantees selection but does not explicitly cancel closeOnClick=true. Isolate these outcomes. Default cancellation is required and verified; the explicit-close promise remains a clarification limit. |
| EX-01 post-discovery | MCI-07/08 | Parent disclosed MenuItem shortcut-collapse and possible AX-name leads after this inventory was saved. Own long-content/name matrix already existed; own raw results and controls used. No sibling report was read. |
| AM-03 post-observation | MCI-05/09 | A production checkbox screenshot exposed transient vibrant role mismatch. color-investigation-contract.json saved the hypothesis before the targeted run; native normal/reduced comparison and color samples reproduce it. Exact intermediate contrast policy was not predefined, so this stays an improvement proposal. |

## Execution and invariant results

Actual browsers: Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS27 arm64. Firefox used its documented isolated CFFIXED_USER_HOME directory. Viewports1000×900,320×480 and320×420-style constrained scenarios; mouse, keyboard, Chromium emulated coarse touch; light/dark standard, vibrant; normal/reduced; Chromium forced colors confirmed with native auto/none controls. All consumer imports use the built package. No global tests/builds/cleaners executed.

Commands: asdf exec node source-probe.mjs (official source reference reading); probe.ts (built Storybook and own consumer); audit.ts (actual3engine finite matrix); followup.ts (isolated cancellation/default state/ref and Next RSC); motion-touch.ts then motion-touch-v2.ts (shared recordMotion/analyzeSpatialConstraints); keyboard-control.ts then keyboard-control-v2.ts; selection-and-typing.ts; final-controls.ts; color-investigation.ts; native extraction/contact scripts. All scripts and raw JSON are retained here. Main audit state cases hit a30s timeout after a vetoed explicit-close click; this was a dependent diagnostic/oracle failure, preserved in browser-results.json and replaced by fresh isolated cases. Original keyboard-control axe invocation failed because browser.newPage's implicit context is unsupported by AxeBuilder; v2 uses explicit context and retained all rules. PIL was unavailable; native frame extraction used installed Playwright ffmpeg without installing tools. Contact v1 caption encoding was corrected in new v2 artifacts; original pixels were unchanged.

| Invariant | Status | Expected vs actual / evidence / limits |
|---|---|---|
| MCI-01 | PASS | One click/change per activation, six toggles returnfalse, default staysopen, controlled/uncontrolled persistence and disposable keepMounted=false defaults exercised all3. followup-results.json and browser-results.json. |
| MCI-02 | UNVERIFIED | Controlled frozenfalse and live updatingtrue; four cancellation modes protect selection; onClick veto also prevents dismissal even with closeOnClicktrue, all3. onChange veto+explicitclose changes no selection but does dismiss. Broader dismissal criterion not explicitly promised; retained as clarification limit. |
| MCI-03 | PASS | Disabled item arrow-focusable with aria-disabledtrue; Enter/Space/pointer produce no change/action; all3 event logs. |
| MCI-04 | UNVERIFIED | Fresh pointer and keyboard paths, Home/End, fresh z typeahead, Enter/Space, Escape and both Tab exits pass all3. A mixed rapid sequence including Space on disabled before End/Home/z retains a buffer and prevents z from moving. Fresh matching and Enter activation work; Space after120ms extends buffer, after700ms toggles. Exact navigation-reset expectation remains unresolved; parent Menu owner notified. |
| MCI-05 | UNVERIFIED | Endpoint selected checkmark replaces star, focus visible, disabled distinct; viewed light/dark/vibrant and forced-color images. Scoped axe has no contrast violation. MCI-P01 transient role mismatch remains proposed; no blanket visual signoff. |
| MCI-06 | FAIL | Fine density targets48/44/40/36px across all3; coarse density-3 retains48px and tap activates once. Label/slot fit fails in the enlarged long-shortcut case (MCI-F01). |
| MCI-07 | FAIL | All3 reproduce zero-width content/3504px row in initial long text case. Default-width realistic control confirms0px/1064px versus normal91.875px/68px and large short-shortcut151.844px/160px.220px RTL and open resize exercised. final-controls-results.json, browser-results.json, viewed layout-finding-contact-v2.png. |
| MCI-08 | UNVERIFIED | Correct role/check state, primary name Sidebar, support description Shows the sidebar, decorative icon excluded, full primary names retained; checkbox-scoped axe clean all3. Whole-page scans expose parent focus guards (aria-hidden-focus in Chromium/Firefox, unnamed button guards in WebKit), popup/fixture region warnings, and fixture missing lang/main. No checkbox-name mismatch reproduced. Parent issues routed; physical AT untested. |
| MCI-09 | UNVERIFIED | Corrected actual spatial recordings pass all8rules for full opening, closing,65ms interruption in normal/reduced Chromium, all paired/nontruncated, worst gap19.70ms. Full opening9/closing6 distinct intermediate poses; interruption only1 so its interpolation evidence criterion unmet.44 paired selection samples per mode preserve label x/y/width/height after star→check; native frames viewed. Temporal color contract remains open. |
| MCI-10 | PASS | Own constrained/transformed/overflow parent normal popup remains hittable; submenu checkbox in Dialog toggles and staysopen; Escape closes submenu then root, leaving Dialog open all3. Portal theme/direction values and viewport resize recorded. Parent focus-guard accessibility concern not waived. |
| MCI-11 | PASS | hidden=true item matches bare hidden div displaynone, omitted from AX and Home/typeahead paths; basic id/data/ref maps to actualDIV all3. No form-control semantics or render API are promised, so reset/fieldset and function-render tests N/A. |
| MCI-12 | PASS | Built Storybook selection actually observed; production Next /menus200, selection interaction all3 and clean console. Server-authored Show details checkbox true→false in Chromium; real text/x-component200 includes checkbox content/client refs. Narrow actual framework/server-authored integration claim, not pure-leaf server compatibility or Node simulation. |

Spatial details: [motion-touch-v2-results.json](motion-touch-v2-results.json), raw motion-v2-*.json and [selection-and-typing-results.json](selection-and-typing-results.json). No sampled geometry violation after correcting the coordinate error. Native opening/closing/reduced frame contact shows actual changing poses without glyph stretch. Overshoot allowed, not globally prohibited. Surface/glyph paired coverage45 opening,24 closing,5 interrupted normal; reduced45/2/4. Native video precision is not sub-frame certainty. Selection geometry has44samples each and maxgap18.5ms. Colors are a separate limited claim.

## Anomalies and investigation beyond assertions

**A-01 / MCI-06/07 — confirmed defect, MCI-F01 (medium/P2).** Zero-width primary/support and character-stream rendering in all3. Competing explanation was excessive caller width restriction. The final-control consumer removes inline popup sizing, uses realistic short label/support, and compares normal font and shorter shortcut. Default popup remains280, primary/support0 and row1064 at doubled typography. Callback still works, ruling out loss of activation. Shared trailing flex allocation explains the failure. Viewed evidence: layout-finding-contact-v2.png. FAIL; no fix was authorized, independent re-verification remains pending.

**A-02 / MCI-02 — oracle overreach / unresolved public detail.** Initial multi-item script assumed onChange veto cancels explicit closeOnClick; the popup closed, making its next locator timeout. Fresh isolated cases in all3 show state veto works; onClick cancellation also prevents dismissal. closeOnClick explicitly requests click dismissal, while onChange wording primarily guarantees state cancellation. Original failure preserved; broader dismissal claim UNVERIFIED, no confirmed bug issued.

**A-03 / MCI-09 — diagnostic coordinate error, closed after rerun.** Original motion failures were5.935px max against an incorrectly implemented top bound. The inventory states center; translating center→top mathematically, preserving tolerance, produces no violations in new recordings. Native frames also show intended clipped/transparent intermediate glyphs. Original failures are retained rather than suppressed.

**A-04 / MCI-04 — buffered typeahead edge, unresolved parent integration.** Fresh z succeeds immediately all3; mixed rapid selection/disabled Space/navigation before z leaves focus atfirst. A fresh z followed by Space120ms later does not activate, while Enter does and Space700ms later does. Floating UI's official useTypeahead documents a transient buffered string; Base UI explicitly treats Space while typing as text. This explains the latter case, but whether disabled Space should affect a later navigation/typeahead query is not settled by that evidence. No callback/state mutation occurs. Raw keyboard/selection-and-typing JSON retained; parent owner notified. Affected broader keyboard claim UNVERIFIED.

**A-05 / MCI-08 — whole-page AX integration warnings, routed.** Checkbox-scoped scans pass, but unfiltered scans retain focus-guard warnings in all3 plus popup-region and diagnostic html-lang/main/region issues. Fixture-only document issues are not component bugs; focus guards belong to parent popup primitives and are not cleared merely because Tab exits work. Parent has their independent audit. Own component AT/tree integration remains limited.

**A-06 / MCI-05/09 — confirmed observation, improvement proposal MCI-P01 (low/P3).** Native normal light-vibrant checking uses pale label on pale previous fill; unchecking uses dark label on dark previous fill. CSS base-color contrast min≈1.49, below4.5 in4/3 sampled changed-state frames (sample span≈47/30ms). Reduced control immediately matches≈6.07; underlying native frames confirm visual dip. Competing recorder artifact rejected by screenshot-free video and normal/reduced control. Exact normative transient criterion was not fixed before initial observation; do not promote to a formal Material/WCAG failure. Improve readability policy/effect; affected broad motion/theme claim UNVERIFIED.

Other observations: geometry/hit testing, state/event counts, focus, console, clipping/scrolling, checked cue, colors and integration were examined beyond assertions. No console warnings/errors arose in the finite browser matrix. RTL primary/support and slot placement remain usable; consumer-provided neutral shortcut symbols follow native bidi ordering, with no separate isolation contract claimed. Native hidden forwarding works rather than merely carrying an attribute.

## Component checklist

| Category | Status | Evidence / limitation |
|---|---|---|
| Functional correctness | PASS | MCI-01/02/03; followup-results.json all3: one boolean request, controlled frozen/live, cancellation, stay-open, closeOnClick, persistence/remount. Native form/reset N/A: API is a menuitem div, not a form input. |
| Behavioral correctness | UNVERIFIED | Fresh and repeated paths pass; mixed rapid disabled-Space/typeahead sequence remains a parent-level buffer ambiguity. Explicit closeOnClick+onChange-veto dismissal promise is also not explicit. |
| Visual correctness | FAIL | MCI-F01/MCI-06/07: zero-width enlarged label; native color proposal MCI-P01 is separately classified.26 images actually viewed. |
| Motion correctness | UNVERIFIED | MCI-09 spatial envelope/glyph/replacement checks pass in Chromium normal/reduced; full opening9 and closing6 intermediate poses.65ms interruption has only1 intermediate pose against original≥3 evidence criterion; color contract unresolved. |
| Layout stability | FAIL | MCI-F01: content column collapses. Narrow steady reveal geometry passes actual paired spatial rules; not a blanket layout PASS. |
| Accessibility | FAIL | MCI-F01 enlarged visible content loses readability. Scoped checkbox axe passes all3, names/states/descriptions/manual focus verified; whole-page parent focus-guard warnings retained/routed. Physical AT untested. |
| Keyboard interaction | UNVERIFIED | MCI-03/04 fresh pointer/keyboard entry, arrows/Home/End/typeahead, Enter/Space and both Tab exits pass all3. Mixed disabled-Space then navigation/typeahead buffer edge remains unresolved; see report. |
| Touch interaction | PASS | MCI-01/06 Chromium emulated coarse tap: one click+change, checkedtrue, CSS viewport320 confirmed, dense target48px. Physical touch not claimed. |
| Responsive behavior | FAIL | MCI-F01 at320px and doubled text.220px RTL parent/resize exercised; default/short-shortcut controls retain positive width. |
| Integration | PASS | MCI-10 constrained/transformed/overflow parent and nested submenu inside Dialog tested all3; Escape dismisses submenu then root while Dialog stays open. Parent focus-guard AX limit remains separately routed. |
| Theme compatibility | UNVERIFIED | Light/dark standard and dark vibrant endpoints exercised all3, meaningful images viewed. Chromium forced-colors verified against native auto/none controls. Light-vibrant transient criterion unresolved (MCI-P01); forced colors in other engines unexecuted. |
| RTL | PASS | MCI-07/10 tested220px RTL with Arabic primary/support, logical icon/trailing mirroring and actual activation all3; Chromium image viewed. Parent submenu horizontal RTL navigation belongs to its owner. |
| SSR and hydration | PASS | MCI-12 production Next /menus200 in all3, hydrated selectionfalse→true. Server-authored Show details true→false in Chromium with no console warnings/errors. |
| RSC compatibility | PASS | Narrow MCI-12 scope: actual server page imports public MenuCheckboxItem, text/x-component200 includes Show details/client references; actual hydration and interaction succeed. No claim this interactive leaf is hook-free or that pure Node simulates RSC. |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4, Firefox157.0 and WebKit27.2 on macOS arm64. Core paths pass; MCI-F01 reproduces all3. Firefox isolated app-data control used. |

## Images actually viewed and accessible references

- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/probe.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/storybook-selection.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/chromium-layout-large-long.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/chromium-layout-large-short.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/chromium-layout-rtl-narrow.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/chromium-dark-vibrant.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/webkit-keyboard-focus.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/forced-colors-v2.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/native-motion-contact.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/default-width-normal-long-shortcut.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/default-width-large-long-shortcut.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/default-width-large-short-shortcut.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/selection-native-no-preference.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/selection-native-reduce.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/firefox-dark-standard.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/production-server-authored-checkbox.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/touch-v2.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/vibrant-no-preference-checking.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/vibrant-no-preference-unchecking.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/vibrant-reduce-unchecking.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/vibrant-native-checking-40.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/vibrant-native-unchecking-40.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/layout-finding-contact.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/vibrant-color-contact.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/layout-finding-contact-v2.png
- test-results/ui-review/2026-11-28/menu-checkbox-item/artifacts/vibrant-color-contact-v2.png

The native-motion contact visibly contains6 native frame crops (normal opening60/100/160ms, closing50/100ms, reduced opening100ms); source full PNGs/videos and metadata retained. Final public-friendly evidence is layout-finding-contact-v2.png and vibrant-color-contact-v2.png. v1 contact captions had encoding artifacts and are not preferred publishing evidence.

Accessible references: exact official https://m3.material.io/components/menus/overview, https://m3.material.io/components/menus/specs, https://m3.material.io/components/menus/guidelines, https://m3.material.io/components/menus/accessibility (real-browser200; sanitized source-access-control.json). Pinned https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt (200/v0_210). APG https://www.w3.org/WAI/ARIA/apg/patterns/menubar/, WCAG https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html and https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html, native hidden https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute and typing rationale https://floating-ui.com/docs/usetypeahead. Figma not accessed/parity not claimed. All wholesale reference payloads in source-local/ are LOCAL ONLY; do not publish them.

## Findings and handoff

Overall **FAIL**:1 confirmed medium visual/layout defect and1 low improvement proposal in findings.json. MCI-F01 should consolidate with independently evidenced shared MenuItemContent findings. No Issues, uploads, source fixes or baseline updates/signoff performed. Human baseline review and post-fix independent QA are UNVERIFIED. All own browser contexts/processes closed; shared services untouched.

Existing test audit (after discovery): menu.browser.spec.ts covers state persistence/cancelled preference, basic keyboard/focus and primary name/description; menu-unfolding.browser.spec.ts covers parent unfolding and grouped selection preferences; types cover callbacks/private-event rejection. No existing test observed protects the default-width leading+long-shortcut+200% text allocation or intermediate selection foreground/background readability. Add requirements/regressions in implementation work without weakening existing assertions. No Menu IDs found in the seed registry; local MCI IDs retained.

Remaining limits: Physical touch devices, screen readers, native Linux baselines and Figma parity were not exercised. Firefox/WebKit native intermediate motion and forced-colors substitution were not executed. 65ms interrupted reveal has only one actual intermediate pose; spatial pairs are adequate but the initial three-pose interpolation criterion is unmet. Mixed rapid disabled-Space→Home→z behavior can retain a typeahead buffer; fresh paths work. Exact reset/navigation expectation remains unresolved and was routed to parent Menu owner. Whether an onChange veto should cancel explicit closeOnClick dismissal is not stated as clearly as onClick cancellation; selection cancellation is verified. Exact normative transient-color readability criterion remains unresolved; MCI-P01 is an improvement proposal, not a confirmed conformance failure. Human baseline review/signoff and post-fix independent verification are unexecuted; no baselines were generated or approved.

## Final bounded paint supplement — 2026-11-29T20:15:25.722Z

AM-04, after initial color observation and before affected control run: [paint-control-contract.json](paint-control-contract.json), saved **2026-11-29T20:13:53.756Z**, records keyboard-only activation, public disableRipple=true, pointer positioned outside the popup and actual state-layer/backing sampling. This is an addition to investigation evidence; no original invariant/tolerance or baseline was rewritten.

In [paint-control-results.json](paint-control-results.json), both checking/unchecking normal and reduced controls use actual Space activation. Every sampled rippleInkCount is0. The pointer remains at800,700, outside the fixed popup. Actual label/item/popup colors plus ::before color/opacity are paired in rAF samples. Compositing the item's actual CSS fill over popup, then its actual state layer, yields first-sample approximate contrast minima1.438/1.442 in normal checking/unchecking; reduced control minima5.062/5.427. Base-only minima are1.486/1.488 versus6.069/6.077. Thus the selected/unchecked color-pair mismatch persists without ripple or pointer hover, and the state layer reduces rather than rescues the contrast. The analytic values model the recorded solid layers; native frame review independently confirms the visual dip, without asserting exact raster-pixel contrast or sub-frame duration.

Actually viewed [artifacts/paint-control-contact.png](artifacts/paint-control-contact.png), containing native keyboard checking/unchecking normal40ms and reduced unchecking40ms crops. Videos vibrant-paint-control-no-preference.webm / vibrant-paint-control-reduce.webm and full PNGs are retained. Geometry/hit behavior did not change. This strengthens the causal evidence for MCI-P01, which remains a **low improvement proposal** because an exact permitted transient-color readability contract was not independently fixed before the initial observation. Stable label readability is a justified UI rationale, but this audit does not declare every finite fade illegal.

Final deliverables:2 findings (1confirmed medium defect,1low proposal),15 checklist rows,27 actual viewed images. All own browser instances closed; no shared services altered. No fixes, Issues, uploads, baseline candidates or approvals.
