# UI QA report — Popover

Original task: full independent catalog audit/backlog, preserved in ../orchestration/original-user-request.md. Scope: public Popover only; PopoverClose/Dialog/Radio/Button used as integration partners, not independently signed off here. Reviewer /root/qa_popover. HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; shared worktree, no component/test/baseline edits.

Overall **UNVERIFIED**. No confirmed product defects; one proposed API improvement and three structured investigations. Full Figma parity was not requested or claimed.

## UI Invariant Discovery — complete before testing

Immutable v1 inventory: initial-inventory.md, saved 2026-11-29T00:31:08.627Z; first library UI-check start 2026-11-29T00:37:28.401Z. Original file hash f662548ac9010852cfc3d8c1d997089871a7f1883749afa6cd9d84322b80b03e. Initial mtime 2026-11-29T00:31:08.567Z. Six bases, seven categories, anatomy/state/input map, counterexamples, tolerances, spatial envelopes and finite matrix are preserved there. Source-only real browser reading preceded library observation. Public design doc incidentally disclosed implementation/test claims; no blind derivation claim and no prior results/screenshots/traces inspected before discovery.

The before-UI report draft is retained as report-pre-execution.md. It adds source access confirmation and PO-N03 as an explicitly open delayed-host hypothesis, plus deferred nested-layer leads with no accepted conclusion. Exact MD3 token/color/shape/motion pages loaded HTTP200 in real Chromium; material role/spring guidance informs a **web adaptation**, not invented official standalone-Popover dimensions. Base UI docs identify1.9.0; WAI tooltip/modal patterns and pinned upstream guard source were accessible. No Figma node or normative AndroidX standalone-Popover source exists in the supplied contract. Exact source/access metadata: source-access-control.json.

| Category | IDs / discovery coverage |
|---|---|
| geometry | PO-G01/G02 |
| layout | PO-L01 |
| motion | PO-M01/M02 |
| visual | PO-V01 |
| state | PO-S01/S02/S03 |
| interaction | PO-I01/I02/I03 |
| integration | PO-N01/N02; PO-N03 hypothesis |

### Amendments (initial inventory never rewritten)

Post-observation corrections were saved 2026-11-29T00:40:37.182Z in amendments.json **before** affected v2 checks. Fresh immutable harness-v2.tsx/html was used; v1 artifacts retained.

| Change | Reason/source | Preserved failure and rerun |
|---|---|---|
| Version marker count | Both html and ThemeProvider intentionally own the explicit marker. Count===1 was wrong; actual v1 string and DOM props were correct. | All original fixture-version failures remain in results.json. v2 independently validates actual strings/owners. This was not stale Vite content. |
| Backward focus | Trigger is part of the interaction. One Shift+Tab may return there while open; another leaves/requests close. Public focus-leaving contract, not a relaxed dismissal rule. | Original first-backward assertion retained; corrected second-step controls pass all3. |
| Direct controlled update | Synthetic DOM click still dispatches clickAway. Use consumer setter without any DOM event. | Original outside-click logs retained; direct setter emits no open/close callback all3. |
| Modal focus settlement | Immediate activeElement could be a transient guard. Inspect stable focus after event settlement while preserving transient logs. | Original synchronous failures retained; modal100ms-settled cycle passes all3. |
| Empty host attachment | Zero-size empty div is not visible before popup mount. Await attached, then test actual ancestry. | Original5s timeout retained; late-host ancestry/callback controls executed all3. |
| Parent exit timing/native platform |450ms did not finish documented default500ms spatial spring. At450 native transition still running with ending style/opacity0; at700 parent closed. WebKit mouse click blurs bare native opener before parentOpen; keyboard keeps it focused. | Original parent-visible/focus failures retained. Bare Dialog, direct Base UI, actual library Button production control, keyboard native opener and500ms animation metadata discriminate. Accepted nested dismissal passes all3. |
| Radio screenshot timing | Initial screenshot immediately followed selection and showed transition from Economy while trigger already said Business. | A600ms-settled control has matching checked/visual Business all3. No Popover/Radio defect inferred from an intermediate image. |
| CSS graph inspection | Direct component file delegates CSS import to its emitted styles module. | server-boundary direct .css=false retained; complete styles-module import is static, Node graph CSS-free (contract-completion.json). |
| Native paint discovery | Firefox native contact revealed bands outside assertions; criteria not relaxed. | Sequential decode identical; one no-screenshot/no-recorder repeat plus bare control. Retained as PO-I03 investigation. |

## Execution and invariant results

Environment: macOS arm64; Node 26.13.1/npm 11.20.0 via asdf; Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Built package/Storybook and production Next; no source alias. Firefox CFFIXED_USER_HOME isolated per-agent app-data workaround.

Used asdf exec node with source-probe.mjs (exact official MD3 pages), audit.mts (built Storybook + own v1 consumer), controls.mts (fresh v2/native/upstream/production controls), final-discrimination.mts (bounded runtime and exit controls), server-check.mjs and contract-completion.mjs (server/default-open hydration/theme), paint-control.mjs (bounded Firefox capture control), native-frames.mjs/native-more.mjs (cached Playwright ffmpeg and unscaled labelled native-frame contacts). Browser/loopback commands used authorized escalation. No global builds, root suites, baseline commands or formatter runs. See scripts for exact URLs/input. No retries/threshold weakening. 121 main and 34 control records include errors/observations and are not a passed-test count.

Built Storybook passengers/cabin dark-forest composition was actually opened/interacted with all3. Independent boundaries beyond stories:240×240 enlarged long panel + open resize, transformed absolute custom host + scroll, delayed stable callback, native hidden/form/native-function trigger comparison, bare and direct primitive layer controls, own initially-open SSR hydration. Actual mobile innerWidth/clientWidth=320 verified before touch checks.

| ID | Status | Expected vs actual / scope | Evidence |
|---|---|---|---|
| PO-S01 | PASS | Uncontrolled/default-open, sticky controlled, live consumer and direct setter all match open state; inside edits remain open; SSR hydrated default-open works all3. | raw/results.json, controls-results.json, contract-completion.json |
| PO-S02 | PASS | Close-before-change order and native Event; close/change false and cancelable preventDefault veto; outside focus/click veto and Escape suppression. Invalid direct-prop synthetic-click oracle corrected. | raw/results.json, controls-results.json |
| PO-S03 | PASS | Disabled native/root triggers do not request opening; keepMounted hidden DOM retains edited input and final ref focus. | raw/results.json |
| PO-I01 | PASS | Native and native-button-ref-forwarding trigger preserve ref/handler/type and no form submission; Enter/Space work. Surface has no polymorphic render API. | raw/results.json, controls-results.json |
| PO-I02 | UNVERIFIED | Actual named dialog relationships, pointer/keyboard/touch focus, Tab exits, explicit/false targets pass. Closed axe all3 and open Chromium/Firefox pass. WebKit guard conflict/VoiceOver unresolved. | raw/*axe*.json, controls-results.json; PO-I02 finding |
| PO-I03 | PASS | Settled modal cycle/background/desktop scroll, nested Popover and production Dialog order/focus pass. Native WebKit mouse opener exception evidenced by bare/upstream/keyboard controls. Parent exit at450 still animating; at700 closed. | raw/controls-results.json, final-discrimination.json |
| PO-G01 | PASS | Default320/16 inset, noPadding0, override560cap, offset8, tested placements, separate-anchor width220 and RTL start alignment all3 within1px. | raw/results.json |
| PO-G02 | PASS | Four corners all3, 240px long enlarged shift and600×380 open resize, actual last-action hit/activation, mobile orientation; no resting border overflow. Shift overlap and perpendicular fallback allowed. | raw/results.json; viewed small/RTL/touch images |
| PO-L01 | UNVERIFIED | Sentinel/anchor bounds, dynamic sizes, scrolling and last action usable; WebKit growth warning and Firefox paint bands unresolved despite no rectangle violation. | raw/results.json, final-discrimination.json, paint-control.json |
| PO-M01 | UNVERIFIED | Actual paired containment/sentinel envelopes pass normal/reduced/rapid and standard-edge all3 with adequate cadence and real intermediate poses. Native Firefox paint/capture bands prevent visual-motion completion. | raw/*entry-exit.json, *rapid.json, *spatial.json, *standard-edge-motion.json; native contacts |
| PO-M02 | PASS | Reduced motion has0 running/intermediate animation samples in all3; rapid accepted input ends closed, no interactive orphan. Normal exit may unmount immediately; no minimum exit interpolation was prescribed. Rapid full native-frame visual review remains limited. | raw/*spatial.json, native reduced contacts |
| PO-V01 | UNVERIFIED | Exact theme color role pairs match material/forest/expressive all3; static shapes/type/focus readable in viewed images, custom host theme correct. Firefox paint anomaly and unsupported WebKit UA forced-colors limit complete claim. | raw/contract-completion.json, results.json; viewed theme/forced/native images |
| PO-N01 | PASS | Forwarded native ref/div hidden semantics match bare controls, static custom scope and transformed absolute scroll align. Documented consumer host clipping allowed; no automatic escape-all-ancestors promise. | raw/results.json, server-boundary.json |
| PO-N02 | PASS | Production no-JS/RSC composition/streaming all3 and own initially-open retained SSR hydration with0 errors. Emitted client/root boundaries and static CSS styles module/CSS-free Node inspected. | raw/server-boundary.json, contract-completion.json, *ssr-metadata.json |
| PO-N03 | UNVERIFIED | Delayed stable callback behavior reproduced all3 with changed-identity control; public refresh timing remains under-specified. Proposal PO-P01; common helper mechanism documented without retroactively promoting hypothesis to explicit promise. | raw/controls-results.json; viewed late-host pair |

### Spatial/native evidence

Declared before run: popup border stays in unconstrained viewport, input remains contained by popup, normal-flow sentinel stays fixed (1px reference envelope); expressive overshoot and transient anchor gaps allowed; shift overlap allowed; shadow excluded. Shared recordMotion/analyzeSpatialConstraints use actual paired bounding rectangles. Tolerance0.5px, max rAF50ms, >=2 paired samples, no truncation; real clock. No computed-transform/endpoints-only pass.

| Browser | Record | Popup/input paired samples | Max rAF ms | Distinct non-endpoint opacity/rectangle poses | Rapid max rAF ms | Spatial violations entry/rapid |
|---|---|---|---|---|---|---|
| chromium | motion-no-preference | 40/40 | 44.20 | 8 | 17.20 | 0/0 |
| chromium | motion-reduce | 39/39 | 42.40 | 0 | 17.20 | 0/0 |
| firefox | motion-no-preference | 75/75 | 27.00 | 17 | 12.00 | 0/0 |
| firefox | motion-reduce | 75/75 | 28.00 | 0 | 14.00 | 0/0 |
| webkit | motion-no-preference | 39/39 | 28.00 | 9 | 30.00 | 0/0 |
| webkit | motion-reduce | 38/38 | 33.00 | 0 | 27.00 | 0/0 |

Standard narrow edge normal motion: Chromium38 paired samples/max40.90ms/8 intermediate poses; Firefox75/27ms/17; WebKit38/22ms/9. Zero spatial violations; all records complete, monotonic and untruncated. Reduced records have0 running-animation frames/0 intermediate opacity samples. Normal expressive width slightly overshoots320px, which the initial contract permits; viewport/input relationship stayed valid. Exit may unmount instantly; no minimum exit duration/interpolation requirement was invented.

Native-frame contacts were actually viewed for normal/reduced and standard edge in all3. Firefox paint bands remain unresolved despite valid geometry/cadence; that affected visual-motion claim stays UNVERIFIED. Clips inspect selected frames, not every native frame/subframe, and rapid has paired bounds/retained video but no complete per-frame visual review. No timing fixture was used.

## Anomalies and investigation beyond assertions

- **AN-ORACLE**: marker count, synthetic outside click, first Shift+Tab, synchronous guard reads, empty host visibility and450ms parent-exit assumptions produced failures. Evidence and competing explanations were retained, discriminating controls above executed, and affected checks rerun. These are diagnosed oracle/fixture/platform cases, not product defects.
- **AN-DIALOG**: initial parent retained/focus report. At450ms all engines still had a500ms ending animation; at700 closed. Actual library Button opener restores in production all3. WebKit bare mouse opener was blurred at pointer click before opening; bare Dialog and direct Base UI behaved the same, while native keyboard opener restores. Closed as timing/platform control; no parent/Popover defect attributed.
- **AN-RADIO**: immediate screenshot mismatch versus updated trigger.600ms role/checked and actually viewed settled images agree; transient selection motion, not a lasting composition defect.
- **AN-HOST / PO-P01**: stable resolver called once while target absent, stale fallback on reopen; changed-identity control resolves existing dark host all3. Common helper lifecycle mechanism established after discovery. Public Popover refresh timing not explicit, so initial hypothesis remains proposal, not silently promoted to explicit requirement.
- **AN-WK-RO / PO-I01**: WebKit dynamic content error originally once; bounded public6toggles again one error, bare6toggles zero. Resting bounds, alternating content and last-action use retained. Competing explanations: primitive observer cycle, component max-height/collision update, WebKit observer scheduling. Specific observer/user performance impact unknown; integration/layout claims UNVERIFIED. No same-message merge with another component assumed.
- **AN-WK-AXE / PO-I02**: six unnamed focus guards in open WebKit axe, none closed; direct Base UI reproduces. Pinned source deliberately creates these roles to support VoiceOver cursor trapping. This explains the DOM, but does not prove harm or acceptability for native AT. Actual VoiceOver required; accessibility UNVERIFIED. No suppression or guard edits.
- **AN-FX-PAINT / PO-I03**: original native standard-edge1.08s band; sequential decode hashes match. Clean no-screenshot/no-recorder popup repeat shows bands at0.92s and1.08s including popup region; bare static control lacks bands in viewed sampled frames. Bounds/cadence pass does not decide painted pixels. Real compositor/headless capture attribution unknown; visual/motion claims UNVERIFIED. Next discriminator: headed/native independent rendering capture. No extra arbitrary repeats.
- **AN-FORCED**: WebKit reports forced-colors media active and our explicit Canvas/border branch runs, but CSS.supports forced-color-adjust=false and auto/none controls retain identical custom colors. Full UA substitution unavailable, not a product forced-colors defect. Chromium/Firefox controls distinguish actual substitution.
- Firefox emits a scroll-linked-positioning warning during ordinary anchor following (controls-console.json). Actual paired scroll displacement matches within1px; no demonstrated async-pan failure or performance defect. Real async panning is unverified.

## Component checklist

| Category | Status | Evidence / limits |
|---|---|---|
| Functional correctness | PASS | PO-S01/S02/S03/I01: uncontrolled, controlled sticky/live, direct prop updates, disabled, native/forwarded triggers, event order/veto, retained browser values; raw/results.json + controls-results.json + contract-completion.json. Popover has no form value/reset API. |
| Behavioral correctness | PASS | Tested state/focus/cancellation, repeated/rapid actions, accepted close action, modal cycling and settled plus20ms double-Escape nested dismissal (raw/rapid-layer-final.json, all3 after700ms exit). Initial fixed-delay/guard oracles corrected with retained evidence; unresolved resize/paint attribution is scoped separately. |
| Visual correctness | UNVERIFIED | 36 images/contact sheets actually viewed; static panels readable and shaped correctly. PO-I03 Firefox native paint bands unresolved; no baseline/Figma parity claim. |
| Motion correctness | UNVERIFIED | PO-M01/M02 sampled spatial/interpolation/reduced contracts pass all three engines, both schemes and normal rapid input. Native Firefox paint bands prevent visual-motion signoff; no continuous/subframe or velocity-preserving claim. |
| Layout stability | UNVERIFIED | PO-G01/G02/L01: paired anchor/sentinel, viewport, scrolling and resize checks pass. PO-I01 WebKit observer warning and PO-I03 native paint anomaly remain unresolved. |
| Accessibility | UNVERIFIED | Closed axe clean all3; open axe clean Chromium/Firefox. Named dialog/trigger/focus checks pass all3. WebKit unnamed guards reproduce upstream intended workaround, actual VoiceOver unverified (PO-I02). |
| Keyboard interaction | PASS | Fresh keyboard-first Enter/Space, Tab exit, backward trigger then exit, Escape, modal cycle, explicit/false focus and nested accepted close. WebKit native ordinary-Tab/click preferences compared with bare controls and Option+Tab/keyboard opener. |
| Touch interaction | PASS | Chromium emulated touch 320×640 and 640×320; actual CSS viewport verified, popup initial focus, editing, close and RTL bounds. Physical touch/OS keyboard unverified. |
| Responsive behavior | PASS | All3: 1000×800, 240×240 enlarged long text + 600×380 resize open; four edge placements, width cap/match; Chromium mobile orientation. Impossible viewport/consumer CSS overrides outside scope. |
| Integration | UNVERIFIED | Static custom host/theme, transformed absolute scroll, separate anchor, nested Popover and production Dialog/SSR passed. Delayed callback resolution remains proposed/under-specified (PO-P01), dynamic WebKit runtime warning unresolved. |
| Theme compatibility | UNVERIFIED | Exact material-light/forest-dark/expressive-light role pairs pass all3; portal host scope and standard/expressive motion checked. Chromium/Firefox real forced-color substitution verified by auto/none controls; WebKit forced-color-adjust unsupported despite media match, so full UA substitution unverified. |
| RTL | PASS | All3 logical start-edge alignment and explicit popup dir override; inherited RTL touch case. Arbitrary application language/content localization is consumer-owned. |
| SSR and hydration | PASS | All3 production no-JS trigger HTML, absent server portal, hydrated/streamed content; additional defaultOpen+keepMounted renderToString→hydrateRoot opens without errors. raw/server-boundary.json + contract-completion.json. |
| RSC compatibility | PASS | Scoped server composition/streaming and preserved emitted client entries/root barrel verified; browser styles module statically imports CSS, Node counterpart CSS-free and compiler-free. No catalog-wide package/tree-shaking performance validation claimed. |
| Browser compatibility | UNVERIFIED | All3 actual engines executed; unresolved WebKit observer/AT and Firefox native paint/capture questions prevent complete cross-browser signoff. macOS only; emulation does not prove iOS/Linux/other engines. |

## Findings and handoff

findings.json has 4 actionable records: PO-P01 low/P3 proposal (late container callback), PO-I01 medium/P2 investigation (WebKit observer), PO-I02 medium/P2 investigation (shared upstream guard naming/AT conflict), PO-I03 low/P3 investigation (Firefox native paint/capture). None is represented as a confirmed product defect. Parent may consolidate shared architecture/investigation questions only while retaining per-case evidence and uncertainty. No fixes or independent post-fix reruns occurred in this audit; any future fix must reuse v1 plus justified amendments and rerun affected scenarios.

Existing test gaps: colocated Popover tests cover Chromium behavior, callbacks, endpoints, nested integration and reduced transition-duration, but lack normal intermediate paired spatial/cadence/native-paint coverage, solved3-engine execution, stable delayed callback host resolution, and source/native controls for the observed platform cases. They were read after discovery, not used as correctness oracles. No tests/requirements registry were changed.

NOT APPLICABLE boundaries: no Popover form-value/reset API; no polymorphic/non-native surface rendering API; no continuous carrier animation/gesture drag contract. These do not replace applicable keyboard, native trigger and form-submission controls.

Baseline candidates/human review: not generated, no approval or baseline signoff submitted. Figma parity, physical touch/native mobile keyboard, native screen reader operation, Linux baseline equivalence, other OS/browser versions and full package performance/tree shaking remain UNVERIFIED. A screenshot/clip's existence is not claimed as visual inspection.

### Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/popover/images/chromium-basic-focus.png
- test-results/ui-review/2026-11-28/popover/images/chromium-storybook-dark.png
- test-results/ui-review/2026-11-28/popover/images/chromium-modal-focus-close.png
- test-results/ui-review/2026-11-28/popover/images/chromium-small-enlarged-long.png
- test-results/ui-review/2026-11-28/popover/images/chromium-native-motion-contact.png
- test-results/ui-review/2026-11-28/popover/images/firefox-native-motion-contact.png
- test-results/ui-review/2026-11-28/popover/images/webkit-native-motion-contact.png
- test-results/ui-review/2026-11-28/popover/images/webkit-no-preference-native-detail.png
- test-results/ui-review/2026-11-28/popover/images/webkit-reduce-native-detail.png
- test-results/ui-review/2026-11-28/popover/images/firefox-no-preference-native-detail.png
- test-results/ui-review/2026-11-28/popover/images/chromium-standard-edge-native-contact.png
- test-results/ui-review/2026-11-28/popover/images/firefox-standard-edge-native-contact.png
- test-results/ui-review/2026-11-28/popover/images/webkit-standard-edge-native-contact.png
- test-results/ui-review/2026-11-28/popover/native-frames/firefox-standard-edge-1.08-sequential.png
- test-results/ui-review/2026-11-28/popover/images/firefox-basic-focus.png
- test-results/ui-review/2026-11-28/popover/images/webkit-basic-focus.png
- test-results/ui-review/2026-11-28/popover/images/chromium-storybook-dark-settled.png
- test-results/ui-review/2026-11-28/popover/images/webkit-storybook-dark-settled.png
- test-results/ui-review/2026-11-28/popover/images/chromium-rtl-dark.png
- test-results/ui-review/2026-11-28/popover/images/firefox-rtl-dark.png
- test-results/ui-review/2026-11-28/popover/images/webkit-rtl-dark.png
- test-results/ui-review/2026-11-28/popover/images/firefox-small-enlarged-long.png
- test-results/ui-review/2026-11-28/popover/images/webkit-small-enlarged-long.png
- test-results/ui-review/2026-11-28/popover/images/chromium-forced-colors.png
- test-results/ui-review/2026-11-28/popover/images/firefox-forced-colors.png
- test-results/ui-review/2026-11-28/popover/images/webkit-forced-colors.png
- test-results/ui-review/2026-11-28/popover/images/firefox-popover-no-recorder-contact.png
- test-results/ui-review/2026-11-28/popover/images/firefox-bare-no-recorder-contact.png
- test-results/ui-review/2026-11-28/popover/images/chromium-touch-rtl.png
- test-results/ui-review/2026-11-28/popover/images/webkit-default-open-hydration.png
- test-results/ui-review/2026-11-28/popover/images/chromium-late-stable-host.png
- test-results/ui-review/2026-11-28/popover/images/chromium-late-refreshed-host.png
- test-results/ui-review/2026-11-28/popover/images/firefox-absolute-scrolled.png
- test-results/ui-review/2026-11-28/popover/images/webkit-custom-dark-host.png
- test-results/ui-review/2026-11-28/popover/images/webkit-public-grow-repeat.png
- test-results/ui-review/2026-11-28/popover/images/webkit-bare-native-grow-repeat.png

Other captured screenshots are retained diagnostics and **not** claimed viewed. Whole external articles/source payloads were not saved; source-access-control.json contains public-safe metadata only, localOnlyDoNotPublish=[] in summary. Exact accessible references listed there; only own app/native frames are evidence attachments.


Final targeted re-verification of the initial20ms nested-Escape sequence: rapid-layer-final.mjs repeats the exact short inter-key delay, uses a keyboard-focused native opener and waits700ms for the previously established parent exit. All three engines have childOpen=false, parentOpen=false and focus=outer-opener. See raw/rapid-layer-final.json. This closes the initial rapid-layer timing hypothesis; no product/source/threshold change was made.
