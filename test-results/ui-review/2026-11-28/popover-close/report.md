# UI QA report — PopoverClose

Task / original requirements: entire-library independent QA/backlog only; this owner audits only public PopoverClose and minimum parent integration. See orchestration original request/brief.
Component purpose/public contract: Button composition action requesting the owning Popover close; native Button props/ref, state callback cancellation and focus return. Parent Popover has its own auditor.
Worktree: /Users/abriginets/react-md3e; HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Shared untracked orchestration artifacts present; no component/source/tests/docs/baselines modified by this owner.
Reviewer: /root/qa_popover_close, independent session. **Result: FAIL;3 confirmed medium/P2 findings.** Two are directly evidenced shared Button mechanisms; consolidate with the parent catalog backlog.

## UI Invariant Discovery — completed before testing

Initial immutablev1: [initial-inventory.md](./initial-inventory.md), saved 2026-11-29T17:34:55.029Z; SHA256 79a8dec3b22db4827ac66ee41e5f18187f7d5c1b45cd3a97e87a3273603ec04e.
First library UI check: 2026-11-29T17:36:55.872Z. Official-source browser consultation preceded the inventory; it was not library UI observation.
Prior exposure: public API/design docs contained broad existing verification claims, disclosed in initial inventory and not used as oracles. No implementation/results/images/traces before discovery. Parent Button/focus-guard leads arrived only after discovery; rejected polymorphism was not forced into this API.

| Discovery basis | Initial source/derivation |
| --- | --- |
| Official specification | Exact loaded MD3 Buttons specs, BaseUI Popover, W3C APG button, WHATWG button page; browser status/title/access in source-access-control.json. No separate MD3 PopoverClose standard. Figma not accessed. |
| Component purpose | A named available action completes/leaves panel; a veto/unavailable state protects current context. |
| Public contract | Popover docs/types plus Button alias/default/native semantics; explicit consumer click cancellation promise at docs/components/popover.md:106. |
| Spatial relationships | Close visual box stays within and travels with paired actual popup; parent overshoot is allowed, no arbitrary no-overshoot rule. |
| Expected interactions | Pointer/keyboard/touch, native form/fieldset, cancellation, controlled ownership, repeated/nested/retained/focus paths. |
| General quality | Readable labels/focus, accepted native hidden semantics, enlarged text and direction/theme operability; evidence limits declared. |

Anatomy/state/input map and exact per-invariant sources, classification, scenarios, exceptions, tolerances, falsifiers and required evidence remain in the immutable initial inventory. Parent owns open/portal/focus lifecycle; Close owns one Button action and consumer props. All 7categories were considered: geometryPC-G1/M1; layoutPC-L1; motionPC-M1/M2; visualPC-V1; statePC-S1/S2; interactionPC-I1/I2/N1; integrationPC-X1/X2. No category is wholly inapplicable. Non-native render API and Close-owned uncontrolled reset state are specifically N/A under the actual accepted public types.

Finite matrix completed: built Storybook;3desktop engines; fresh keyboard/pointer, exact click/callback/cancellation logs; forms/reset/fieldset/native hidden controls;5 variants/5 sizes; light/dark/forest/Expressive; normal/reduced motion/rapid reversal;320x568/568x320/375x667/1280x900;200% type/RTL; constrained/scroll/nested Dialog+Popover/retained contexts; touch; axe/manual; production Next/no-JS/RSC/streaming. Parent geometry beyond the action integration was not re-audited.

Pre-test spatial contract retained: actual Close rectangle contained by same-frame actual popup within0.75px measurement tolerance; parent Expressive overshoot permitted; immediate interrupted removal allowed. Max rAF gap50 ms,min 2actual paired samples,no truncation; normal needs real intermediate poses and native-frame review. Static paired dimensions1 px. Event order/count exact. Settling observation bound<=2 s, independent of official duration.

### Inventory amendments and procedural corrections

No original requirement or numeric bound was silently changed. Full dated log: [amendments.json](./amendments.json).

| Entry | Timing/reason | Disposition/affected rerun |
| --- | --- | --- |
| PROC-1 | 2026-11-29T17:43:03.941Z; after observation | Initial native harness imposed a flex-column popup with tall nested form and allowed sibling button flex shrinking (main action22px). Native form comparisons did not rely on that height. v2 removes author flex popup styling except bounded layout pair scenario. Preserve smoke.json/native-initial.png; do not attribute that sizing to default PopoverClose. |
| PROC-2 | 2026-11-29T17:43:03.941Z; after observation | Initial audit read exit/focus at220–300ms, earlier than v1 predeclared <=2 s settling. Native transitions legitimately still running. Keep all initial false outcomes browser-results.json; settled-rerun.mjs inspects1200 ms real time with unchanged v1 contract. No assertion threshold relaxed or component modified. |
| PROC-3 | 2026-11-29T17:43:03.941Z; after observation | First Storybook screenshot captured initial transparent frame before entry animation showed popup. Image actually viewed and retained but cannot support visual signoff. Later settled Storybook/native evidence needed. |
| GAP-1 | 2026-11-29T17:43:03.941Z; after declaration check | Own api-probe.json confirms ordinary native attributes accepted; component div/function rejected as not assignable to button. Non-native polymorphic tests NOT APPLICABLE to PopoverClose. No finding inferred from parent Button lead. |
| SOURCE-1 | 2026-11-29T17:43:03.941Z; after initial inventory | Parent cautioned against generic preventDefault oracles. Reconciled with exact docs/components/popover.md promise that its click handler can preventDefault to cancel that close action. Criterion retained; own consumer-cancel action/state rerun in clean fixture, native submit/reset retained separately. |
| PROC-4 | 2026-11-29T17:45:31.629Z; after fixture setup failure | isolation-v1.tsx had a missing JSX-expression brace; Vite500 prevented the version marker from rendering. Timeout and fixture-debug.json retained; no product result. Corrected immutable isolation-v2.tsx/new HTML/version marker required for all affected reruns. |
| PROC-5 | 2026-11-29T17:46:51.158Z; after motion diagnostic failure | Rapid probe locator required popup DOM after interrupted close, while v1 explicitly permits immediate removal. Timeout retained; switched to optional same-time DOM query before reopening, with unchanged containment/settling criteria. Entry/exit evidence preserved under attempt1 prefix. |

Supplemental WHATWG hidden/WCAG resize primary pages were browser-confirmed after observation; they reinforce already-recorded PC-N1/PC-L1 and introduced no new threshold or relaxed exception. Initial source metadata with excerpts is local-only; public source-access-control.json is sanitized.

## Execution and invariant results

Inventoryv1; pinned asdf Node26.13.1/npm11.20.0/Playwright1.64.1. macOS arm64, actual chromium156.0.8078.4, firefox157.0, webkit27.2. Firefox isolated CFFIXED_USER_HOME control used. Emulated mobile has viewport meta and measured innerWidth/clientWidth375; no real iOS/device claim. Real clocks; no clock fixtures, paused/finished animations or motion-extending CSS used.

| Command/script (asdf exec node under this directory) | Outcome/evidence |
| --- | --- |
| source-probe.mjs | Official MD3/BaseUI/APG/HTML page consultation before discovery;200/title metadata |
| smoke.mjs | Storybook action passed; first screenshot too early; native flex sizing observation retained |
| audit.mjs | 3 engines; passes and early endpoint/confirmed failures retained in browser-results.json |
| settled-rerun.mjs | Normal/controlled/nested/Dialog/modal/finalFocus pass all 3; consumer cancellation fails all 3 |
| isolation.mjs | Initialv1syntax failure retained; cleanv2all 3confirms3findings |
| motion-touch-production.mjs | First rapid locator assumption failed; retained; rerun6 recordings/engine+touch/production complete |
| frames-and-contacts.mjs; final-evidence.mjs | 42 native frames extracted total;4 contact sheets plus extra WebKit sheet reviewed; source reinforcement/name control |
| final-input-controls.mjs; final-integration-controls.mjs | Actual hidden Tab/ARIA all 3; cancelled touch; class/style/ref/selected, scrolling parent and retained DOM controls |
| api-probe.tsx via TypeScript createProgram | Native attributes accepted; div/function component rejected; no unsupported render API imposed |

| Invariant/version | Status | Expected vs observed scope | Evidence/limits |
| --- | --- | --- | --- |
| PC-G1/v1 | PASS | All 5 variants/5 sizes match paired Button boxes (1 px criterion); heights32/40/56/96/136px. Default native button/one DOM element/ref/hit center verified. | browser-results.json; final-integration-controls.json |
| PC-L1/v1 | FAIL | Localized label fits100%, loses content200%; clean3engine measurements/scroll extremes and reviewed100/200images. Responsive close hit remains usable. | PC-003; isolated-results.json |
| PC-M1/v1 | PASS | Actual paired Close/popup containment:0 violations in normal entry/exit, standard entry, rapid, press and reduced runs across3 engines. | motion-results.json; native contact sheets |
| PC-M2/v1 | PASS | Reduced transition durations0s, running animations 0; initial transformed pose is under ancestor opacity 0, visible pose settles instantly. No finite interpolation. | *-reduced-entry-motion.json; native contact sheets |
| PC-V1/v1 | PASS | Default states, themed variants/icons, disabled/loading, keyboard focus, selected tonal and loading name/width checked in stated normal-text scope. Layout/native-hidden findings remain separate FAIL claims. | theme-contact.png; webkit-keyboard-focus.png; accessible-name-loading-control.json |
| PC-S1/v1 | PASS | Unprevented pointer/Enter/Space/tap produce one consumerClick -> onClose(closeButtonClick) -> onOpenChange(false); close/focus outcomes verified after settling. | settled-results.json; touch-production-results.json |
| PC-S2/v1 | FAIL | Parent false/preventDefault and controlled retain vetoes work; consumer onClick.preventDefault does not stop closure. Disabled/loading suppress actions. | PC-001; isolated-results.json; browser-results.json |
| PC-I1/v1 | FAIL | Normal fresh Tab/Shift+Tab/Enter/Space/finalFocus/repeated/modal cases pass; native-hidden action remains a Tab stop. | PC-002; final-input-controls.json; settled-results.json |
| PC-I2/v1 | PASS | Native id/title/data/ARIA/ref/class/style and controlled selected state reach same actual button. Non-native component/function API N/A: own declarations reject it. | api-probe.json; final-integration-controls.json |
| PC-N1/v1 | FAIL | Default type avoids submission; actual submit/name/value/external form, reset of edited input, disabled fieldset and first-legend match native controls. hidden=true fails default presentation/focus. | PC-002; browser-results.json; isolated-results.json |
| PC-X1/v1 | PASS | Nested Close affects nearest Popover; parent/Dialog remains usable. Constrained/scroll/keepMounted/ref integration and close/focus checked. | settled-results.json; final-integration-controls.json |
| PC-X2/v1 | PASS | Built public package/CSS, use-client emitted boundary, productionNext server-authored/streamed close and no-JS opener/parsing verified. | touch-production-results.json; production-server-composed-close.png |

### Spatial/native-frame evidence

| Engine | Entry paired samples / distinct poses / intermediate-opacity samples | Entry max gap | Other bounded runs |
| --- | --- | --- | --- |
| chromium | 61 / 22 / 8 | 42.70ms | exit24,standard55,rapid70,reduced31,press51;0 violations,not truncated |
| firefox | 116 / 33 / 18 | 26.00ms | exit47,standard110,rapid141,reduced63,press98;0 violations,not truncated |
| webkit | 60 / 24 / 10 | 32.00ms | exit24,standard55,rapid72,reduced32,press51;0 violations,not truncated |

Every final relationship run meets predeclared paired-coverage/cadence criteria. Maximum across all runs42.70ms; no sample-gap fallback PASS. Actual normal entry poses22/33/24 establish interpolation independently of callback cadence. Native contact sheets show entry/exit/standard/reduced/rapid/press; adjacent WebKit seeks resolve approximate video/page timeline alignment. Native seek labels are approximate; page rAF timestamps govern geometry. Native frames and samples cannot establish sub-frame continuity. Reduced initial smaller pose has ancestor opacity 0, then immediately visible settled pose, running animations 0/transition 0 s; no visible interpolation is inferred from2 hidden-to-visible endpoint poses.

## Anomalies and investigation beyond assertions

- **A-PC-1 / PC-S2 — confirmed defect PC-001.** Initial prevented click still emitted requests. Competing explanations were native-default-only semantics, parent callback veto, intermediate exit timing and fixture composition. Exact pre-test public promise at line106 resolved the oracle;1200 ms clean uncontrolled state, native defaultPrevented flags and touch reproduce closure; parent false/preventDefault controls remain open. FAIL independent of callback counts alone.
- **A-PC-2 / PC-N1,I1 — confirmed defect PC-002.** hidden action visible despite native hidden. Competing explanations were author flex overrides, stateful popup visibility and default stylesheet. Clean default block popup/no action display override, ordinary Button and bare native controls isolate shared root CSS. Actual Tab and accessible snapshot confirm operability/exposure all 3. FAIL.
- **A-PC-3 / PC-L1 — confirmed defect PC-003.** Enlarged RTL action loses text. Competing explanations were intentionally long author text, fixture flex shrink, supported scrolling and engine scrollWidth quirks.100%/200% same-label clean controls, actual range rectangles and both horizontal scroll extremes demonstrate unrecoverable text loss all 3; paired Button reproduces. FAIL. scrollWidth alone is not used as the oracle.
- **A-PC-D1 — diagnostic artifacts, closed.** Early endpoint probes/screenshot, native flex sizing, JSX500 and required-exit-DOM assumption are preserved in browser-results.json, smoke.json, fixture-debug.json and motion-attempt1-error.txt. The dated correction log and affected clean reruns resolve setup/oracle errors without erasing their original outcomes.
- **A-PC-D2 — intended platform/recording distinctions.** Native WebKit bare buttons can require Option+Tab under host preference; actual Close Tab paths passed and native control differences are recorded. forced-color-adjust unsupported in WebKit means physical/system substitution remains UNVERIFIED. Approximate video seek alignment is a recorder limit; native frames after adjacent seeks are reviewed. No component defect attributed to these controls.
- **A-PC-D3 — source-supported presentation, closed.** Parent opacity reveals underlying themed-page/white regions during fade; native frames settle to opaque panel and paired containment remains correct. Button corner changes during press are supported MD3 shape feedback. Reduced2 poses include a fully transparent ancestor first; no unexpected visible travel found.

Beyond assertions I examined actual geometry/clipping, text ranges, hit tests, ARIA snapshots, event counts/order/defaultPrevented flags, focus history, native form data/reset values, disabled and loading states, computed palettes, parent/child layering, console and native frames. No additional unresolved anomaly remains within this finite scope. Scoped popup axe reports0 violations for light/dark in all 3; those scans did not detect the confirmed native-hidden/text-loss defects. No physical screen-reader conclusion is made.

## Component checklist

| Category | Status | Invariants/evidence/rationale/limits |
| --- | --- | --- |
| Functional correctness | FAIL | PC-S1, PC-S2, PC-N1. Normal/controlled actions, native types/forms/fieldset pass; consumer cancellation and hidden semantics fail. |
| Behavioral correctness | FAIL | PC-S2, PC-I1, test-results/ui-review/2026-11-28/popover-close/settled-results.json. Settled normal/final-focus/repeat/nested cases pass; prevented close commits anyway. |
| Visual correctness | FAIL | PC-L1, PC-N1, test-results/ui-review/2026-11-28/popover-close/chromium-isolated-label-200.png. 22 images actually viewed; no Figma or canonical baseline parity claim. |
| Motion correctness | PASS | PC-M1, PC-M2, test-results/ui-review/2026-11-28/popover-close/motion-results.json. Close-child containment/activation motion only,6 bounded recordings per engine; no sub-frame or velocity-preservation claim. |
| Layout stability | FAIL | PC-L1, PC-M1, test-results/ui-review/2026-11-28/popover-close/isolated-results.json. Per-frame containment passes; enlarged compact label content is clipped. |
| Accessibility | FAIL | PC-N1, PC-L1, PC-I1. Scoped popup axe scans have0 violations in3 engines; hidden action remains in keyboard/accessible snapshot and enlarged text clips. Physical AT unverified. |
| Keyboard interaction | FAIL | PC-I1, PC-N1, test-results/ui-review/2026-11-28/popover-close/final-input-controls.json. Fresh Tab/Shift+Tab, Enter/Space, focus return pass; hidden action remains a real Tab stop. Native WebKit bare-control Option+Tab difference retained. |
| Touch interaction | FAIL | PC-S1, PC-S2, test-results/ui-review/2026-11-28/popover-close/touch-production-results.json. Chromium375x667emulation; ordinary tap/disabled suppression pass, consumer-prevented tap closes. Physical devices/real iOS unverified. |
| Responsive behavior | FAIL | PC-L1, test-results/ui-review/2026-11-28/popover-close/browser-results.json, test-results/ui-review/2026-11-28/popover-close/isolated-results.json. 320x568/568x320resize and200% root typography tested; label content loss confirmed. No page horizontal overflow observed. |
| Integration | FAIL | PC-X1, PC-N1, PC-S2. Nearest nested owner/Dialog/constrained/scrolling/retained context and props/ref pass; native-hidden and cancellation integration fail. |
| Theme compatibility | PASS | PC-V1, test-results/ui-review/2026-11-28/popover-close/theme-contact.png, test-results/ui-review/2026-11-28/popover-close/browser-results.json. Tested Material/Expressive/forest, light/dark and inherited standard/expressive motion. Chromium/Firefox forced-colors substitution exercised; WebKit forced-color-adjust unsupported, real OS palette/AT unverified. |
| RTL | FAIL | PC-L1, test-results/ui-review/2026-11-28/popover-close/isolated-results.json, test-results/ui-review/2026-11-28/popover-close/chromium-isolated-label-200.png. Logical direction and activation work; enlarged RTL text cannot be fully recovered by scrolling. |
| SSR and hydration | PASS | PC-X2, test-results/ui-review/2026-11-28/popover-close/touch-production-results.json, test-results/ui-review/2026-11-28/popover-close/production-server-composed-close.png. Production Next Chromium/no-JS parsed DOM and hydrated action; no hydration console errors. Firefox/WebKit production hydration not rerun. |
| RSC compatibility | PASS | PC-X2, test-results/ui-review/2026-11-28/popover-close/touch-production-results.json. Real Next server-authored and streamed composition, text/x-component response and emitted use-client boundary checked. Close legitimately client; no standalone Node-react-server purity claim. |
| Browser compatibility | FAIL | test-results/ui-review/2026-11-28/popover-close/browser-results.json, test-results/ui-review/2026-11-28/popover-close/settled-results.json, test-results/ui-review/2026-11-28/popover-close/isolated-results.json. Chromium156.0.8078.4,Firefox157.0,WebKit27.2 on macOS arm64; all 3 confirmed findings reproduce. Normal action/integration scopes pass; real iOS/otherOS unverified. |

PASS scopes are narrow executed scopes. They do not override confirmed defects or unexecuted platform checks. No blanket entire-component PASS is granted.

## Findings and handoff

| ID | Severity/priority | Finding | Status |
| --- | --- | --- | --- |
| PC-001 | medium/P2 | PopoverClose ignores its documented onClick.preventDefault cancellation | Confirmed; no fix performed; independent post-fix re-verification pending |
| PC-002 | medium/P2 | Native hidden buttons remain visible and operable through Button styling | Confirmed; no fix performed; independent post-fix re-verification pending |
| PC-003 | medium/P2 | Full-width Button labels lose text after 200% text enlargement in compact popovers | Confirmed; no fix performed; independent post-fix re-verification pending |

Full reproduction, expected/actual, primary sources, demonstrated mechanisms, acceptance criteria and regression recommendations are in [findings.json](./findings.json). PC-002/PC-003 list only directly measured Button+PopoverClose; parent consolidates exact shared groups. No Issues/assets posted by this owner.

Existing-test audit: owner popover.browser.spec.ts covers successful Close and parent-level policies, not Close.onClick prevention, actual native hidden semantics or resized localized labels. These are actionable regression gaps. No shared test/registry/baseline changes in this audit.

Images actually opened with vision tooling (contact sheets include the labeled native-frame crops):

- test-results/ui-review/2026-11-28/popover-close/chromium-native-hidden.png
- test-results/ui-review/2026-11-28/popover-close/chromium-compact-rtl-200.png
- test-results/ui-review/2026-11-28/popover-close/storybook-close.png
- test-results/ui-review/2026-11-28/popover-close/chromium-isolated-hidden.png
- test-results/ui-review/2026-11-28/popover-close/chromium-isolated-label-100.png
- test-results/ui-review/2026-11-28/popover-close/chromium-isolated-label-200.png
- test-results/ui-review/2026-11-28/popover-close/webkit-keyboard-focus.png
- test-results/ui-review/2026-11-28/popover-close/chromium-native-contact.png
- test-results/ui-review/2026-11-28/popover-close/firefox-native-contact.png
- test-results/ui-review/2026-11-28/popover-close/webkit-native-contact.png
- test-results/ui-review/2026-11-28/popover-close/theme-contact.png
- test-results/ui-review/2026-11-28/popover-close/webkit-native-extra.png
- test-results/ui-review/2026-11-28/popover-close/storybook-settled-close.png
- test-results/ui-review/2026-11-28/popover-close/production-server-composed-close.png
- test-results/ui-review/2026-11-28/popover-close/touch-open.png
- test-results/ui-review/2026-11-28/popover-close/forwarded-selected-tonal.png

The first Storybook image was actually viewed but too early to establish popup visual correctness; settled replacement supports the visible state. - test-results/ui-review/2026-11-28/popover-close/chromium-isolated-cancel-before.png
- test-results/ui-review/2026-11-28/popover-close/chromium-isolated-cancel-after.png
- test-results/ui-review/2026-11-28/popover-close/firefox-isolated-hidden.png
- test-results/ui-review/2026-11-28/popover-close/webkit-isolated-hidden.png
- test-results/ui-review/2026-11-28/popover-close/firefox-isolated-label-200.png
- test-results/ui-review/2026-11-28/popover-close/webkit-isolated-label-200.png

Other captured images not listed are not claimed individually viewed.

Accessible references: source-access-control.json records exact URLs, HTTP200, actual titles, character counts and mechanical access times for MD3 Buttons specs, BaseUI Popover, W3C APG Button, WHATWG Button/hidden and W3C resize-text guidance. Full external text/excerpts under source-local/ are **localOnlyDoNotPublish**. Public contract/design/types, AGENTS/workflow/template/architecture/README/motion utilities were read. No Figma parity claim.

Baseline candidates/human image-diff signoff: **UNVERIFIED**, none generated or approved. No /approve-ui-baselines or human-approval action submitted.

Remaining limits:

- Figma parity (not requested and not accessed); official Google standalone PopoverClose spec does not exist in the consulted composition contract.
- Physical touch devices, real iOS, screen readers/other assistive technologies and physical keyboards.
- WebKit real forced-color substitution/OS palette: forced-color-adjust unsupported on this engine; media emulation is not proof of platform substitution.
- Production Next hydration was exercised in Chromium; Firefox/WebKit production hydration not separately executed.
- Canonical Linux visual comparisons, baseline candidates and human image/diff signoff were not run/requested; no approval supplied.
- All untested consumers/bundlers, arbitrary author style overrides and sub-frame/physical velocity continuity.

Audit/backlog complete for the assigned public part. Confirmed findings remain FAIL until fixes and independent re-verification against retainedv1. All owned browser contexts/scripts are closed at normal completion; shared services were not changed.
