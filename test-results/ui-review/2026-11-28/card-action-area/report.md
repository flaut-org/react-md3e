# CardActionArea independent UI QA report

Overall result: **FAIL** — CAA-09, native `hidden` is overridden on both button and link action areas in all three engines. One confirmed medium/P2 finding, CAA001, is supplied for the parent's shared native-hidden backlog consolidation. No product fixes, tests, baselines, shared builds or Issue publication were performed.

Task / original requirements: comprehensive independent catalog audit and evidence-backed backlog; this owner audits only public CardActionArea. Card, CardContent, CardActions and CardMedia have separate independent owners. Original request and execution brief: ../orchestration/original-user-request.md and ../orchestration/agent-brief.md.

Component purpose/public contract: one primary action region for a single Card subject. Native button by default, native anchor when href exists; native props/ref, disabled, disableRipple, keyboard/pointer/touch feedback, independent sibling controls. No polymorphic component/render, selection/value ownership, uncontrolled default value, or intrinsic overlay API is public.

Worktree: /Users/abriginets/react-md3e, main, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer: independent /root/qa_card_action_area. Pinned asdf Node26.13.1 and Playwright1.64.1; macOS arm64. Only this artifact directory was changed.

## UI Invariant Discovery — complete before testing

Initial inventory v1: [initial-inventory.md](initial-inventory.md), mechanically saved **2026-11-29T00:57:38.675Z**, unchanged. [discovery-meta.json](discovery-meta.json) records first library UI check **2026-11-29T17:32:12.013Z**. Initial discovery preceded all library observations. User requested a pause at40 finished reports; checkpoint was saved at2026-11-29T01:02:01.498Z with zero UI checks, then the parent relayed explicit user resumption. Historical checkpoint files remain unchanged.

Prior exposure: required Card/motion design documents contained verification claims, which were not accepted as evidence. After discovery, the parent disclosed the separately owned Card held-hover shadow defect and environment controls. No conclusions about that Card-root defect are credited to this audit. No Figma content was accessed; no Figma parity is claimed.

The immutable inventory records all six bases, each source/access/revision, complete anatomy/state/input map, task journeys, legitimate counterexamples, ten component-specific invariants, seven categories, per-invariant scenarios/outcomes/exceptions/methods/checklist mappings, finite scenario matrix and spatial envelopes. Sources were not inferred from the implementation.

| Discovery basis | Source and protected expectation |
| --- | --- |
| Official specification | Exact official MD3 Card specs/guidelines/accessibility rendered HTTPS200 in real Chromium on2026-11-29T00:55:28–41Z. Action/control separation, correct role, focus and input feedback. Pinned AndroidX Card tokens89d9aa6a5b9fc6e4847002be42f3c6891b091c9e, v0_210/v0_192, retrieved HTTPS200 after web-tool cache misses. |
| Component purpose | A subject's primary target stays understandable and operable; independent controls are siblings. |
| Public contract | docs/components/card.md, native button/anchor discriminated types and public exports. Only button/href semantics apply; no supported polymorphism. |
| Spatial relationships | Action/Card/content/sibling rectangles remain related during paint-only press states; expansion ink may exceed its host rectangle internally but is visibly clipped. |
| Expected interactions | HTML button/anchor and APG input semantics, forms, cancel/repeat, disabled/fieldset/first-legend, focus/native link features. |
| General UI quality | WCAG reflow/focus/label-in-name; HTML hidden. Names, readability, state, usable hit regions and actual enlargement are independently checked. |

| Invariant category | Initial IDs |
| --- | --- |
| geometry | CAA-05, CAA-08 |
| layout | CAA-05, CAA-06 |
| motion | CAA-08 |
| visual | CAA-06, CAA-07, CAA-08 |
| state | CAA-03, CAA-04, CAA-09 |
| interaction | CAA-01–04, CAA-09 |
| integration | CAA-04, CAA-06, CAA-09, CAA-10 |

Pre-test spatial contract retained: Card/action/content/sibling boxes stay fixed to initial rectangles within0.5 CSSpx during press/release/cancel/rapid/key paint transitions, without resize/content changes. Action stays within Card; sibling gap is0 with0.5px tolerance. No surface-position overshoot is intended for this press-only component. Ripple disk growth outside its host rectangle is explicitly allowed inside its clipping layer. Minimum2 paired samples/rule, maximum100ms rAF gap, no truncation; normal motion additionally requires actual intermediate ink rectangles and native-frame review. No exact continuous/subframe certainty or screenshot parity is claimed.

Planned boundaries beyond Storybook were executed: native forms/fieldset/first-legend/hidden controls; 220px parents at320px viewport with long Latin/Cyrillic/Arabic text, actual32px typography, RTL and dark mode; scrolling/transformed/inert/hidden ancestors; normal/reduced rapid/cancel/touch states; independent sibling controls; Dialog+Popover composition and real Next consumer. Continuous animation, native selection state, gesture reordering and polymorphic render adapters are NOT APPLICABLE to this public part.

## Inventory amendments

The initial contract is unchanged. [amendments.md](amendments.md) contains mechanically dated post-observation corrections and expanded diagnostic controls. All original failures/files remain available; no assertion/rule/threshold was weakened.


## 2026-11-29T17:33:00.559Z — after observation, fixture correction F01
Chromium axe label-content-name-mismatch on primary/link was caused by diagnostic consumer aria-label text omitting visible body text. CAA-01/CAA-07 expectation is retained; wrapper forwards supplied ARIA labels as specified. New immutable harness-v2 uses names containing visible title and description, preserving v1 and original axe failure. Rerun axe, focus/themes/forced-colors and label/description assertions without rule changes or threshold changes. Source: WCAG2.2 Label in Name https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html (consulted before revised run). No product behavior criteria changed.

## 2026-11-29T17:33:43.742Z — before v3 observation, diagnostic expansion
V2 has not been loaded; immutable v3 adds server-generated standard-motion/forest theme and explicit native forced-color auto/none controls. No UI code generates theme values and no product styling thresholds change. Subsequent checks assert v3 marker. Firefox initial dynamic-disabled assertion lacked an observable prop-commit wait; keep the failure and discriminate on a fresh fixture using actual disabled DOM state before activation plus trace.

## 2026-11-29T17:37:42.929Z — after observation, fixture corrections F02/F03
V3 accessible-name assertions pass, but axe still reports label-content-name-mismatch because fixture title/description sibling text nodes have no actual separator (visible line break was CSS only). V4 adds an explicit space between nodes, retaining supplied accessible names and all axe rules. V3 reverse Tab fails because the deliberate cancellation sample prevents every key default, including Tab; V4 consumer limits preventDefault to activation keys Enter/Space. These are diagnostic consumer defects, not component changes or relaxed accessibility/keyboard criteria; preserve v1/v3 failure outputs. Rerun affected name/axe and fresh actual Tab/Shift+Tab scenarios in3engines. V3 motion remains valid: title spacing/cancel sample do not participate in recorded primary geometry or ripple criteria.

## 2026-11-29T17:40:33.635Z — after observation, enlargement fixture correction F04
V1 long-content assertion passed at actual16px; v4 correctly rejects its claim to200% because setting an ancestor font-size does not enlarge the Card-owned typography role. Preserve both outputs; v1 is adequate for constrained16px text only. Public ThemeOptions.typography/TypeStyle (theme.types.ts, accepted bodyLarge fontSize/lineHeight) supplies32px/48px theme via server/build generator in new v5. Recheck computed32px before judging200% layout; keep original no-clipping/overflow/focus requirements and .5px tolerance unchanged. This is a stronger valid fixture, not a component defect or threshold relaxation.

## 2026-11-29T17:43:45.886Z — after image review, anomaly A06 planned control
Reduced-touch held screenshot appears to lack static press shading whereas normal touch has ink. CAA-08 already requires usable static feedback under suppression. Do not infer from image alone: compare actual :active/pseudo opacity before/after native touch with an equivalent bare button using a diagnostic-only active overlay and manipulation touch action; inspect real input logs and screenshot. No criterion or product CSS change.


## Execution and invariant results

Built Storybook6106, diagnostic Vite6206 and production Next3100 were parent-owned and remained running. Harnesses import the built public package; version markers v1/v3/v4/v5 were asserted. New filenames avoided Vite's ignored test-results watcher cache. V2 was prepared but never loaded. Themes were generated from the public server/build theme entry to this directory, then imported as static JSON.

Actual engines: Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS arm64. Desktop1000×900/720, compact320×700, resized780×500, Chromium mobile-emulation390×700 with actual CSS innerWidth/clientWidth390 and viewport meta verified. Firefox uses isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-card-action-area as instructed; real HOME was unchanged. No launch failures occurred in this resumed run.

Commands: `asdf exec node` followed by `audit.mjs <engine>` (v1 finite browser matrix), `followup.mjs <engine>` (v3 anomaly/native/theme controls), `controls-v4.mjs <engine>` (corrected axe/keyboard control), `layout-v5.mjs <engine>` (actual typography enlargement), `motion-touch.mjs <engine>` (shared recorder/spatial/native recordings), `touch-feedback.mjs` (native touch-state investigation), `extract-native.mjs`, `native-contact-sheets.mjs`, `native-early-frames.mjs` (retained native-video frame review). Each engine's raw results is isolated. Original assertion failures below are preserved. Pillow probing failed because PIL is unavailable; native contacts were composed with browser canvas instead, preserving original frames. A transient metadata-reader command used an incorrect lookup string and was corrected; it did not run or judge UI checks.

| Invariant / v1 contract | Status | Expected vs observed / tested scope | Evidence / adequacy limit |
| --- | --- | --- | --- |
| CAA-01 native action/name/events | PASS | Button ref/tag/type/name/description; exact pointer/Enter/Space clicks, cancellation, ordinary focus, fresh forward/reverse keyboard routes. Corrected consumer axe scans have0 violations in all3engines. | */results.json; */controls-v4/{results,axe}.json. Original consumer-name/Tab errors retained. Physical AT untested. |
| CAA-02 native links | PASS | Native anchor ref/role; Enter navigates once, Space scrolls without click; hash, target, modifier new-page and download filename work all3engines. | */results.json includes actual event/hash/popup/download outcomes and bare native-link control. |
| CAA-03 disabled/native fieldsets | UNVERIFIED | Initially disabled button/link, aux/click prevention, fieldset disabled and first-legend exception match native controls. Five explicit disabled-commit/re-enable cycles perengine and focused disabled keys pass. Initial Firefox immediate-toggle assertion remains inadequately attributed (A03). | */results.json; */followup/results.json; */controls-v4/results.json. Narrow committed-disabled behavior PASS; original pre-commit outcome is not silently dismissed. |
| CAA-04 native forms | PASS | Default action does not submit; submitter/name/value/FormData, external form, preventDefault, explicit native reset after real editing match bare buttons all3engines. | */results.json. No own uncontrolled value/defaultChecked API exists. |
| CAA-05 geometry/hit regions | PASS | Stable paired action/Card/content/sibling bounds; width follows Card inner area; no overlap/position changes during press; actual long-content/scroll targets clickable. | */motion/*/{paired-motion,analysis}.json; */layout-v5/results.json and viewed state/native images. Rounded corners and purposeful scrolling excepted as planned. |
| CAA-06 reflow/enlargement/RTL | PASS | Actual32px bodyLarge verified via public theme; text line rectangles fit220/218px actions, full content height preserved, no horizontal page overflow at320px, sibling remains reachable, focus survives resize. Light/dark all3engines. | */layout-v5/results.json and viewed top/last-lines images. V1's ancestor-only enlargement was invalid for200% and is limited to16px evidence. |
| CAA-07 visual/focus/themes | UNVERIFIED | Inset focus outline is visible in light/dark; pointer/reduced feedback and normal theme states viewed. Chromium/Firefox native auto/none controls prove actual forced-color adjustment. WebKit reports media match but lacks adjustment support (A05). | */followup/results.json and viewed focus/forced images. WebKit true system-color substitution remains unverified; hidden-state defect separately fails CAA-09. |
| CAA-08 finite motion/spatial | UNVERIFIED | Mouse/key real-clock normal/reduced and rapid/cancel keep paired geometry, have intermediate normal ink poses and clean up. Native frames show clipped growth/fade and static reduced pointer feedback. Touch normal ripple/cancel and reduced suppression pass, but reduced/disableRipple held-touch static feedback remains unresolved (A06). | Seven complete motion recordings/native clips; both contact manifests; chromium/motion/touch/analysis.json; chromium/touch-feedback/results.json. Narrow pointer/key spatial-motion scope PASS; touch-static claim UNVERIFIED. |
| CAA-09 native hidden/ref/integration state | FAIL | Both hidden action branches render/block, retain dimensions, focus and receive real clicks; bare hidden button/link and hidden-parent controls disappear. Ref-unmount and inert/sibling/nested actions otherwise pass. | CAA001/A01, all3 */results.json hidden data/events; */followup/results.json provenance, viewed hidden images. No consumer display override; native style attribute null. |
| CAA-10 SSR/hydration/RSC integration | PASS | Actual production /surfaces HTML contains action markup; hydrated pointer/key/sibling counts2/1/0, no console hydration/page errors. Real RSC response200 text/x-component contains the client SurfaceDemo reference; emitted browser/native-node action files retain use-client. | */results.json; */followup/{results.json,rsc-response.txt}; boundary-evidence.json. Scope is intentional client action through real server-authored page; no claim of server-only purity/direct standalone react-server barrel testing. |

All original/diagnostic contexts captured no application page errors or console errors/warnings. This covers exercised local flows, not global network/production performance or the full library graph.

### Spatial and native-frame evidence

| Engine / scheme-motion | Paired frames/rule | Maximum rAF gap | Intermediate ink rectangle samples | Sampled violations | Truncated |
| --- | --- | --- | --- | --- | --- |
| chromium / expressive-no-preference | 178 | 40.3ms | 104 | 0 | false |
| chromium / standard-no-preference | 177 | 42.0ms | 104 | 0 | false |
| chromium / expressive-reduce | 178 | 18.9ms | 0 | 0 | false |
| firefox / expressive-no-preference | 291 | 35.0ms | 162 | 0 | false |
| firefox / expressive-reduce | 352 | 10.0ms | 0 | 0 | false |
| webkit / expressive-no-preference | 179 | 26.0ms | 104 | 0 | false |
| webkit / expressive-reduce | 178 | 29.0ms | 0 | 0 | false |

Every desktop rule received paired geometry for every frame, no records truncated, all sampled violations0. Initial bounds/rules/options and raw frame timestamps remain in each analysis/paired-motion artifact. Normal poses are actual measured ink rectangles, not transforms or animation tokens. Native WebM25fps was inspected through unmodified extracted frames and labelled crop contacts. Video/context-wall-clock origins differ, so early fixed native seeks and WebKit growth-0/1 were additionally inspected; no precise input-to-video latency is inferred. Viewed native growth examples: Chromium expressive contact earlypartial, Chromium standard early contact0.25–0.40s, Firefox early contact0.55–0.65s, WebKit raw growth0.85/0.90s. Reduced native contacts have static press paint and no ink. Full video playback and subframe absence of violations are not claimed.

Touch: normal and reduced recordings each90 paired samples, max gaps17.7/18ms, zero violations,390 CSSpx verified. Normal hold produces1 ink, reduced0; cancel records pointercancel,0 clicks and0 residual inks. Real touch-scroll increased the constrained parent's scrollTop70→175 with0 action clicks. This is emulation, not a physical device. A06 limits static touch-feedback claims.

## Anomalies and investigation beyond assertions

- **A01 / CAA-09 — confirmed defect CAA001.** Hidden native props are forwarded but library display:block wins over the UA hidden presentation. The declared native-prop contract, no consumer display override, real focus/click data and bare hidden positive controls establish violation without relying on a failing assertion alone. Reproduced all3engines in v1 and v3. Impact: content/actions the consumer hides remain presented and operable. Medium/P2. Product cause is the action's compiled display rule lacking hidden preservation. Actual native hidden-parent suppression still works. Claim FAIL; no fix made, post-fix independent re-verification pending. Parent owns shared hidden issue consolidation.
- **A02 / CAA-01, CAA-07 — confirmed diagnostic consumer errors, corrected.** V1 labels omit visible body text. V3 includes it but lacks a real separator between adjacent JSX text nodes, so axe still fails despite expected accessible name/description. V4 inserts the separator; identical full axe rule set returns0 violations in all3engines. No component name failure is inferred. V1/v3 scans and consumer modules remain unchanged.
- **A03 / CAA-03 — unconfirmed original immediate-toggle outcome.** Firefox v1 reports a primary click after toggling disabled, but did not capture whether the new consumer prop had committed before its coordinate click. Competing explanations include consumer/event timing or genuine disabled handling. Fresh v3 repeats five cycles perengine with actual disabled=true/native :disabled observed before activation;0 disabled clicks, sibling1 and re-enabled1 each cycle. Initial already-disabled/fieldset behavior and focused-key controls pass. This establishes committed-disabled semantics but cannot prove the original cause; immediate-transition claim stays UNVERIFIED, no defect asserted. A reproducer capturing disabled state in the exact immediate/middle-click sequence is the next discriminating check if that timing claim is pursued.
- **A04 / CAA-01 — invalid diagnostic Tab oracles, corrected.** WebKit ordinary Tab reaches Base UI's explicit tabindex0 action but skips equivalent bare native sibling buttons/anchors under this macOS preference; Option+Tab visits primary→save→link→no-ripple→cancel and reverse. Bare native Tab/Option+Tab controls substantiate platform scope. Additionally v3's deliberately canceled sample prevented every key, so reverse Tab could not leave it. V4 consumer cancels only activation keys; fresh pointer-first and keyboard-first routes pass all3engines. Original failures remain retained.
- **A05 / CAA-07 — environment limitation, not an established product defect.** WebKit forced-colors media=true, CSS.supports(forced-color-adjust,auto)=false; custom native auto/none controls preserve the same colors. Chromium/Firefox controls differ and actual system colors/focus are visible. WebKit true UA substitution cannot be established from a media match or familiar appearance; affected claim UNVERIFIED.
- **A06 / CAA-08 — unconfirmed touch-feedback anomaly.** Actual viewed reduced-touch held image has no ink and no apparent static press overlay; disableRipple touch similarly lacks it. Dedicated real CDP touch controls sample :active=false and beforeOpacity0 at30/220/520ms for the library primary and equivalent bare button with manipulation touch-action/native active-overlay control, normal and reduced. Native input logs contain trusted pointer events; normal library feedback still uses its independent delayed ink. The bare control demonstrates that this emulation does not provide the active pseudo-state needed to attribute missing feedback to this component. Competing explanations remain emulation/platform active policy versus insufficient touch-state ownership. Preserve images/results and keep static-feedback/touch-motion claim UNVERIFIED; real physical touch/independent browser touch-state control is the next check. No confirmed defect or additional Issue is manufactured.
- **F04 / CAA-06 — invalid enlarged-text fixture, corrected.** V1's ancestor32px setting left actual Card/action typography16px. V4's stronger computed-font assertion rejected the purported200% case. V5 uses the accepted public bodyLarge typography override32px/48px, measured before layout assertions; all3engines and both themes pass. Initial no-overflow evidence remains valid only at16px.
- Observed outside assertions: all viewed images were examined for readable text, inset focus, rounded clipping, press layering and sibling overlap; nested actions remained separately reachable. Card grid stretch can leave a taller container than the primary region when its sibling card includes secondary actions; the initial contract does not require primary height to fill arbitrary grid-stretched containers. Native controls/font rasterization vary between engines; no exact font-pixel/Figma equality criterion is asserted. Card-root shadow behavior is separately owned and was not recursively audited here.

## Component checklist

| Category | Status | Invariant/anomaly IDs / evidence / limitation |
| --- | --- | --- |
| Functional correctness | FAIL | CAA001/CAA-09 hidden native behavior. CAA-01/02/04 form/link/action scopes pass; A03 timing limit retained. |
| Behavioral correctness | FAIL | Hidden actions remain operable. Pointer cancel/repeat/unmount/inert/nested flows pass; A03 and A06 unverified. |
| Visual correctness | FAIL | Hidden content remains visible.33 actually viewed screenshots/native contacts listed below; focus/reflow/clipping reviewed. Figma parity unverified. |
| Motion correctness | UNVERIFIED | CAA-08 pointer/key geometry/interpolation/normal/reduced/native-view scopes pass; A06 static touch feedback unresolved. |
| Layout stability | PASS | CAA-05/06 fixed paired geometry through paint states and actual32px reflow/resize, no overlap. Hidden behavior is a separate failed native state contract. |
| Accessibility | FAIL | CAA001 hidden actions remain focusable/visible. V4 axe0 all3engines, name/description/native roles/focus otherwise pass; AT not executed. |
| Keyboard interaction | FAIL | CAA001 hidden actions can receive focus. Ordinary routes/native keys and WebKit Option+Tab control pass; A04 corrected. |
| Touch interaction | UNVERIFIED | Chromium emulated tap/link/disabled/cancel/scroll counts pass; A06 press feedback unresolved; physical hardware not tested. |
| Responsive behavior | PASS | CAA-06 actual320px/220px parent,32px typography, both themes, RTL, long content and resize with retained focus; viewport meta/390px verified for mobile. |
| Integration | FAIL | CAA001 native hidden semantics; forms/fieldset/legend, sibling controls, scroll/transform/inert, nested Dialog/Popover and Next flows otherwise pass. |
| Theme compatibility | UNVERIFIED | Default/forest light/dark, standard/expressive inherited effects, reduced motion pass tested scopes; A05 WebKit real forced-color substitution unavailable. |
| RTL | PASS | Actual Arabic/Cyrillic/Latin wrapping, logical RTL alignment and sibling reachability inspected at32px in all3engines. |
| SSR and hydration | PASS | Production /surfaces server markup, hydrated exact actions and no mismatch/page errors all3engines. Scope is exercised fixture. |
| RSC compatibility | PASS | Real server-authored /surfaces→client SurfaceDemo transport and preserved action client directive. Interactive server-only purity is NOT APPLICABLE. Direct server-only action import/streaming not claimed. |
| Browser compatibility | FAIL | Hidden defect all3actual engines; narrow working flows documented. Other OS engines/real mobile browsers unverified. |

## Images actually opened with vision tooling

- [chromium/followup/focus-light-standard.png](chromium/followup/focus-light-standard.png)
- [chromium/followup/pointer-held-normal.png](chromium/followup/pointer-held-normal.png)
- [chromium/hidden-native-control.png](chromium/hidden-native-control.png)
- [chromium/motion/expressive-no-preference/native-contact.png](chromium/motion/expressive-no-preference/native-contact.png)
- [chromium/motion/standard-no-preference/native-contact.png](chromium/motion/standard-no-preference/native-contact.png)
- [chromium/motion/expressive-reduce/native-contact.png](chromium/motion/expressive-reduce/native-contact.png)
- [firefox/motion/expressive-no-preference/native-contact.png](firefox/motion/expressive-no-preference/native-contact.png)
- [firefox/motion/expressive-reduce/native-contact.png](firefox/motion/expressive-reduce/native-contact.png)
- [webkit/motion/expressive-no-preference/native-contact.png](webkit/motion/expressive-no-preference/native-contact.png)
- [webkit/motion/expressive-reduce/native-contact.png](webkit/motion/expressive-reduce/native-contact.png)
- [firefox/followup/focus-dark-standard.png](firefox/followup/focus-dark-standard.png)
- [webkit/followup/focus-dark-standard.png](webkit/followup/focus-dark-standard.png)
- [chromium/layout-v5/dark-top.png](chromium/layout-v5/dark-top.png)
- [chromium/layout-v5/dark-last-lines-sibling.png](chromium/layout-v5/dark-last-lines-sibling.png)
- [firefox/layout-v5/light-last-lines-sibling.png](firefox/layout-v5/light-last-lines-sibling.png)
- [webkit/layout-v5/dark-last-lines-sibling.png](webkit/layout-v5/dark-last-lines-sibling.png)
- [chromium/followup/forced-colors-native-controls.png](chromium/followup/forced-colors-native-controls.png)
- [webkit/followup/forced-colors-native-controls.png](webkit/followup/forced-colors-native-controls.png)
- [chromium/storybook-primary.png](chromium/storybook-primary.png)
- [chromium/nested-overlay.png](chromium/nested-overlay.png)
- [chromium/motion/touch/held-no-preference.png](chromium/motion/touch/held-no-preference.png)
- [chromium/motion/touch/held-reduce.png](chromium/motion/touch/held-reduce.png)
- [firefox/followup/forced-colors-native-controls.png](firefox/followup/forced-colors-native-controls.png)
- [chromium/motion/standard-no-preference/native-early-contact.png](chromium/motion/standard-no-preference/native-early-contact.png)
- [firefox/motion/expressive-no-preference/native-early-contact.png](firefox/motion/expressive-no-preference/native-early-contact.png)
- [webkit/motion/expressive-no-preference/native-early-contact.png](webkit/motion/expressive-no-preference/native-early-contact.png)
- [chromium/touch-feedback/reduce-primary.png](chromium/touch-feedback/reduce-primary.png)
- [chromium/touch-feedback/reduce-native-button.png](chromium/touch-feedback/reduce-native-button.png)
- [webkit/motion/expressive-no-preference/growth-0.png](webkit/motion/expressive-no-preference/growth-0.png)
- [webkit/motion/expressive-no-preference/growth-1.png](webkit/motion/expressive-no-preference/growth-1.png)
- [chromium/followup/focus-dark-standard.png](chromium/followup/focus-dark-standard.png)
- [firefox/followup/hidden-v3.png](firefox/followup/hidden-v3.png)
- [webkit/followup/hidden-v3.png](webkit/followup/hidden-v3.png)

Native contacts show original decoded native frames, cropped and labelled without color/interpolation edits; original PNGs/WebM and manifests remain available. Files captured but not listed were not individually opened and are not silently counted as visual signoff.

## Accessible references and publication boundaries

- [MD3 Card specs](https://m3.material.io/components/cards/specs), [guidelines](https://m3.material.io/components/cards/guidelines), [accessibility](https://m3.material.io/components/cards/accessibility): exact pages rendered real browser200; access timestamps/revision limits in source-access-control.json. Full source-local text is not for publication.
- [AndroidX filled](https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FilledCardTokens.kt), [elevated](https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ElevatedCardTokens.kt), [outlined](https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedCardTokens.kt): pinned revision and source token versions recorded in immutable inventory; HTTPS200.
- [HTML button](https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element), [fieldset](https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element), [anchor](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element), [hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute): Living Standard updated2026-11-27, actually accessed. Accepted native APIs use web semantics.
- [APG button](https://www.w3.org/WAI/ARIA/apg/patterns/button/), [link](https://www.w3.org/WAI/ARIA/apg/patterns/link/), [Base UI Button1.9.0](https://base-ui.com/react/components/button): actually accessed for activation/default submit/link distinctions.
- [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [label in name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html): accessed for explicit/derived UI expectations and fixture corrections. No formal complete WCAG conformance claim.

## Findings and handoff

CAA001 (medium/P2, confirmed bug): **CardActionArea overrides native hidden on button and link branches**. Reproduce with `<CardActionArea hidden onClick={...}>Hidden action</CardActionArea>` and `href="#destination"` branch, no consumer display override; compare bare hidden button/a. Expected no rendered/focusable/active target. Actual display:block, one952×48px rectangle at desktop, programmatic focus and real click events, all3engines. Evidence/source/root cause/acceptance/regression criteria are in findings.json. Shared architecture scope beyond this assigned component is parent-owned; no independent claims about other components are added.

Existing test audit: card.browser.spec.ts checks keyboard defaults, sibling actions, native links, reduced/forced media, refs and Storybook, but not native hidden positive controls, native fieldset first-legend, native reset/external association, actual enlarged typography verification, independent three-engine motion/cadence/spatial/native frames, or fresh WebKit native-policy controls. Its disabled programmatic .click check and endpoint/ink counts alone cannot establish the broader contracts. Recommend regression requirement IDs for CAA-09 and actual hidden focus/hit/event outcomes, without weakening existing checks. No source tests or registry were edited.

Fix identity: none (audit/backlog only). Independent post-fix re-verification pending against the unchanged initial inventory, including both branches and bare native controls. No visual baseline candidate generated or approved; human baseline signoff remains UNVERIFIED/not requested. No release/merge approval is granted. Physical devices/AT, WebKit true forced colors, A03 immediate timing, A06 touch static feedback, Figma/official bitmap parity, direct action-only RSC/streaming and global performance/tree-shaking/CI baselines remain outside verified claims.

Report finalized mechanically at 2026-11-29T17:50:51.109Z. Own browser contexts and processes closed; shared services untouched.
