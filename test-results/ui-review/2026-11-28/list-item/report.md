# ListItem independent UI QA report

**Overall: FAIL.** Three confirmed findings; two new independent issues and one independently corroborated shared reduced-motion duplicate. No fixes, product/tests/baselines/implementation-doc edits, baseline approval or GitHub actions performed by this reviewer.

Task/original requirements: full catalog independent QA, audit/backlog only; this agent owns public ListItem. Parent List has its own reviewer. Original scope in ../orchestration/original-user-request.md and agent-brief.md.

Component contract: passive li presentation; native button/link primary action; independent supplementary controls; parent-owned listbox selection; row disclosure with controlled/uncontrolled/cancellable state. Polymorphic render/component API is not public and is NOT APPLICABLE. Native selection form field semantics are NOT APPLICABLE by explicit docs; primary native buttons still support real form semantics.

Worktree: /Users/abriginets/react-md3e @7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer /root/qa_list_item, independent session. Other agents work concurrently; only test-results/ui-review/2026-11-28/list-item/ changed here.

## UI Invariant Discovery — saved before library observation

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), mechanically saved **2026-11-28T22:24:35.298Z**. First library UI check **2026-11-28T22:28:52.268Z**. Official browser source consultation preceded this and is reference access, not library observation. Required report template copied before checks.

Prior exposure: required local architecture/design prose contains implementation and verification claims; disclosed in initial inventory and not used as green-test correctness oracles. No existing component test outcomes, screenshots or traces read before discovery. Parent findings were withheld until the initial inventory was saved; exposure timing/amendments retained below. Relevant existing test source was read only after independent UI observations.

| Six bases | Independent inputs / expectations |
|---|---|
| Official specifications | Exact MD3 specs/guidelines/accessibility rendered HTTPS200 in Chromium; pinned AndroidX ListTokens29.0.0 rev89d9aa6; APG disclosure/listbox. Exact URLs/access in initial inventory and raw/source-access.json. Figma not accessed. |
| Purpose | Readable vertical information/actions/selection/disclosure, including scarce width and independent controls. |
| Public contract | Current public ListItem/ListItemContent/List types, docs/components/list.md, README/architecture/AGENTS/motion; native li/ref/action ownership and local wrapping/inline disclosure adaptations. |
| Spatial relationships | Allocated row width, token insets/slot sizes, nonoverlapping header/panel/following row; >=48px interactive slots, expressive height/corner overshoot allowed in declared envelope. |
| Expected user interactions | Static no tab stop; one group entry/arrows/native exit; native control key ownership; independent actions; disabled/readOnly; controlled state/cancellation/closed inertness. |
| General UI quality | Readability, name/role/state/focus, actual hit testing, native hidden controls, keyboard reachability, themes/RTL and responsive browser evidence. |

| Seven categories | Inventory IDs |
|---|---|
| geometry | LI-G1 |
| layout | LI-L1, LI-M1 |
| motion | LI-M1; amendedLI-M2 |
| visual | LI-V1, LI-V2 |
| state | LI-S1, LI-S2 |
| interaction | LI-I1, LI-I2, LI-I3, LI-A1 |
| integration | LI-N1, LI-T1, LI-R1 |

Anatomy/state/input map, sources/revisions/access, exceptions/counterexamples, verification methods and predeclared tolerances for every invariant remain in immutable initial-inventory.md. Core exceptions: minimum heights permit wrapping; video/media can grow rows; ordinary inputs own editing keys; arbitrary consumer CSS and oversized slots are not universal layout promises; inline disclosure is an explicit adaptation; normal expressive overshoot permitted rather than globally forbidden.

Pre-test motion contract: header x/width anchored to allocated list; panel touches header with0px gap, remains horizontally within row and height0..209px for the known190px natural-content fixture (independently chosen10% overshoot allowance); following row2px after root; row/control stays fixed for selection.0.5CSSpx tolerance, >=10 normal paired samples, <=100ms rAF gaps, no truncation, >=2 distinct intermediate panel poses. Reduced repeats spatial/input contract without interpolation minimum. No clock fixture used.

Planned matrix executed: built Storybook playground; static/media/lines/standard plus240/180RTL/font200; action/multi-action/disabled/native controls/fresh pointer and keyboard entry; parent selection integration/fixed/readOnly/disabled; disclosure state/cancel/keep/unmount/nesting; actual normal/reduced motion and rapid reversal; constrained scrolling and nested overlays/resize; material/forest light/dark, expressive-brand forced colors; Chromium320px emulated touch; all3 browser engines; production SSR/no-JS/hydration/streaming. Exact omissions remain visible in checklist.

## Post-discovery exposure log

2026-11-28T22:26:30.755Z: parent relayed cross-owner List leads after independent inventory was saved: mouse-first selectable entry tab stops; radio pseudo-element reduced-motion fade; unconfirmed theme-switch contrast. No parent raw/images read. Initial inventory already protects row selection/state and reduced-motion behavior. Parent tab-stop mechanism remains parent-owned; do not duplicate full List audit. Any ListItem consumer observation will be independently recorded. Theme-switch transient contrast is a new exploratory hypothesis (LI-H1), not a retroactive requirement or automatically confirmed violation; persistent text legibility still LI-V1. Native whole-theme fade can be legitimate; compare foreground/surface timing with actual frames and sources before classifying.

2026-11-28T22:30:31.877Z fixture/recorder amendment A1 after observation: v1 #offline resolves to Base UI hidden native input, whereas accessible span owns focus/pointer; unsupported onCheckedChange was supplied by harness instead of Checkbox public onChange. v1 action-locator timeout and focus-ID mismatches retained in raw/audit-v1.json. New immutable harness-v2.tsx/html uses supported onChange and role/name locator. Hidden action fixture deliberately reveals confirmed hidden-prop behavior, contaminating exit expectations; v2 action core runs omitHidden to isolate navigation while native-hidden diagnostics stay in static/targeted checks. No invariant threshold or component/test source changed.

2026-11-28T22:32:32.221Z A2 after observation: preserved v2 oracle failures. LI-I3-edit-owner observed accessible name "Edit note" instead of id "edit-input" because focus recorder now prefers names: wrong string oracle, not product failure. LI-I3-dynamic End landing on edit-primary instead of text input remains anomaly; isolate supported native supplementary input in immutable v3 before judging reachability. LI-I1 link emitted2 rather than3 activation callbacks; isolate per-key timing/native controls before classification. v2 axe action label-content-name-mismatch was authored diagnostic aria-label "Action override" omitting visible label; public override forwarding was demonstrated, but fixture mismatch is not component defect. v3 uses "Visit local target action override" and reruns axe. WebKit Tab behavior requires native-control discrimination before any bug claim. No invariant/threshold relaxed.

2026-11-28T22:36:21.374Z contract amendment A3 / LI-M2 (post-observation): make the already consulted local public reduced-motion promise explicit for row selection indicators: under prefers-reduced-motion:reduce, finite selection indicator transitions and ripple are disabled, including pseudo-elements. Source docs/components/list.md Appearance and interaction (current HEAD) says reduced motion disables ripple/transitions; docs/motion.md says finite transitions disabled regardless of scheme. This is a published library contract, not a universal WCAG ban on opacity animation. Parent lead exposed before v3; v3 independently showed radio ::after150ms. Retain v3 observation; rerun affected native-click indicator scenarios against this explicit amended contract, with fresh normal/reduced controls and actual rAF/native-frame evidence. No thresholds or exception fitted to observed behavior.


## Execution and invariant results

Run environment: macOS arm64; HEAD7d51532e4ab8785c9ccca063079a47de7272f435; installed Playwright; Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Built public @flaut-travel/react-md3e via immutable local Vite harness. Firefox CFFIXED_USER_HOME isolated workaround.. Main viewport1000×900; compact320×640 verifiedCSS320; nested overlay resize400×600; motion900×600; standard dark RTL700×700. Local Roboto through pinned package except minimal native-contract witness uses fallback font and is not a typography oracle. Firefox isolated CFFIXED_USER_HOME only changes spawned app-data path.

Commands: asdf exec node consult-sources.mjs, audit-v1.ts, audit-v2.ts, investigate-v3.ts, final-checks.ts, remaining-probes.mjs, native-contract-check.mjs, plus local sharp composition and installed Playwright ffmpeg1013 frame extraction. Every script lives here; no global builds or root suites. v1 source-valid static/motion evidence retained; v1 action locator timeout retained and corrected via immutable v2. Both command failures and incorrect string/count oracles remain in raw files and anomaly log.

Inventory version: v1 plus exposure log, A1/A2 fixture/oracle corrections, A3 explicit LI-M2 policy.

| Invariant / version | Status | Expected versus observed / scope | Evidence |
|---|---|---|---|
| LI-G1 | PASS | Default56/72/88px minimums; icon20,avatar40,image56²,video100×56; padding10/16,gap12,divider16px with1px rule measured. Video row grows76px as allowed. | raw/native-contract-check.json; raw/final-checks.json |
| LI-L1 | UNVERIFIED | Text at240px remains within row, zero range violations/page overflow;180RTL wrapping visually examined. Font200 assigned text grows; supplied Avatar letters clip, owner attribution pending. | raw/remaining-probes.json; images/chromium-static-font200.png |
| LI-V1 | UNVERIFIED | Settled role swatches exactly match light/dark roles; selected secondaryContainer/onSecondaryContainer and disabled38% observed. Live theme switch outside independently executed scope; Figma unavailable. | raw/final-checks.json |
| LI-V2 | FAIL | Focus/hover/normal ripple visible; reduced dot transition still runs (LI-003/LI-M2). Full shared ripple pixel-reference parity not claimed. | images/input-keyboard-contact.png; raw/final-checks.json |
| LI-S1 | FAIL | Controlled/fixed/readOnly/disabled and no-clear single/multiple normal cases pass. hidden option still activates (LI-001). | raw/audit-v2.json; raw/investigate-v3.json |
| LI-I1 | PASS | Defaultbutton avoids submit; explicit type+form submits once; ordinary actions and refocused native links invoke once per key; native download and target counterpart agree; disabled primary/aux mouse callbacks suppressed. All exotic native prop combinations not claimed. | raw/audit-v2.json; raw/investigate-v3.json; raw/native-contract-check.json |
| LI-I2 | FAIL | Independent checkbox/save actions do not call primary and48px targets measured; disabled supplementary areas inert under real pointer. Ordinary supplementary input keyboard path fails LI-002. | raw/investigate-v3.json |
| LI-I3 | FAIL | Enabled button/checkbox/IconButton entry/arrows/wrap/Home/End/dynamic removal and Chromium/Firefox exit pass with hidden defect isolated. Native textbox omitted all3. WebKit native Tab differs from full-keyboard control; do not report native preference as component bug. | raw/audit-v2.json; raw/investigate-v3.json |
| LI-S2 | PASS | Open/close/association, fixed controlled stays closed with request callback; returnfalse/preventDefault cancellation; immediate closed inert/aria-hidden; keepMounted preserves note, unmount resets; nested independent action/Popover usable. | raw/audit-v2.json; raw/investigate-v3.json |
| LI-M1 | PASS | Sampled light expressive disclosure open/close/rapid all3; Chromium reduce and standard dark RTL both directions pass predeclared spatial envelope. Normal actual intermediate poses and native frames viewed. No sub-frame/velocity claim. | raw/audit-v1.json; raw/final-checks.json; images/*native-contact*.png |
| LI-M2 amendedA3 | FAIL | Explicit reduced-motion dot contract independently rerun after source-backed amendment: reduce true but9/18/9 intermediate selected opacities in Chromium/Firefox/WebKit. Normal controls animate too. | raw/final-checks.json; images/reverified-reduced-radio-native-contact.png |
| LI-N1 | FAIL | li ref/id/data/title and action ref/name precedence apply to expected nodes. Native hidden rendered/actionable in static/action/selectable all3 and expansionChromium (LI-001). Unsupported polymorphism not tested. | raw/audit-v2.json; raw/investigate-v3.json; raw/native-contract-check.json |
| LI-A1 | FAIL | Manual names/roles/listbox option states and corrected axe scopes clear, but keyboard-unreachable native textbox and hidden content violate operability. Physical AT unverified. | raw/investigate-v3.json; raw/audit-v2.json |
| LI-T1 | FAIL | Nested Dialog/Popover actual actions, resize400×600 and constrained RTL hit test pass. Supplementary input integration fails; dynamic theme/complete RTL keyboard/Avatar font200 retain limits. | raw/investigate-v3.json; images/v2-chromium-nested-overlays.png |
| LI-R1 | UNVERIFIED | Production server HTML/JS-disabled styles/hydrated and streaming interaction pass in narrow scope. Full distribution RSC/module validation not rerun. | raw/investigate-v3.json; raw/final-checks.json |
| LI-H1 hypothesis | UNVERIFIED | Parent relayed transient live theme-switch legibility lead only after discovery; no independent own theme-switch evidence or universal transient-contrast rule adopted. | Post-discovery exposure log |

### Spatial/native-motion evidence

| Transition | Sampled contract | Frames | Minimum paired samples | Max rAF gap | Distinct intermediate heights | Peak panel height |
|---|---|---:|---:|---:|---:|---:|
| chromium-normal-LI-M1-open | PASS | 55 | 51 | 51.3ms | 12 | 192.844px |
| chromium-normal-LI-M1-close | PASS | 56 | 35 | 19.4ms | 12 | 190.000px |
| chromium-normal-LI-M1-rapid | PASS | 70 | 66 | 19.4ms | 23 | 192.688px |
| chromium-reduced-LI-M1-open | PASS | 55 | 51 | 53.9ms | 0 | 190.000px |
| chromium-reduced-LI-M1-close | PASS | 56 | 4 | 18.7ms | 0 | 190.000px |
| chromium-reduced-LI-M1-rapid | PASS | 70 | 59 | 18.5ms | 0 | 190.000px |
| firefox-normal-LI-M1-open | PASS | 110 | 105 | 12.0ms | 25 | 192.833px |
| firefox-normal-LI-M1-close | PASS | 110 | 66 | 13.0ms | 25 | 190.000px |
| firefox-normal-LI-M1-rapid | PASS | 125 | 120 | 33.0ms | 41 | 192.617px |
| webkit-normal-LI-M1-open | PASS | 60 | 53 | 24.0ms | 13 | 192.766px |
| webkit-normal-LI-M1-close | PASS | 57 | 36 | 28.0ms | 12 | 190.000px |
| webkit-normal-LI-M1-rapid | PASS | 75 | 70 | 27.0ms | 28 | 192.578px |

All listed shared-spatial analyses have0 violations and no truncation. Standard dark RTL open/close add44/45frames,40/36minimum paired samples,46.9/20.5ms maximum gaps and13 intermediate poses each, with0 violations. Chromium reduced-radio geometry adds55paired frames,43.9ms max gap,0violations; stable geometry does not excuse the opacity-policy violation. Native real-clock videos were decoded at native25fps (overview contact sheets subsample for readability); opening, closing and reversal have actual visible intermediate content, no transforms/endpoints-only claim. Native video itself has25fps cadence and is not proof of absence of sub-frame violations.

## Anomalies and investigation beyond assertions

| ID / affected invariants | Observation / competing explanations / discriminating check | Disposition / evidence / limits |
|---|---|---|
| A-N1 / LI-N1,A1,S1 | hidden rows visible. Could be missing attr, consumer CSS or component CSS. Native attr true; no consumer display override; same bare hidden li unrendered. Actual pointer invokes hidden action/changes hidden value in3 engines; Chromium hidden expansion opens. | **Confirmed defect LI-001 / FAIL**. Default extracted displayflex/block overrides UA hidden. raw/investigate-v3.json, raw/native-contract-check.json; actual viewed images. |
| A-N2 / LI-I2,I3,A1 | Supplementary text input never gets arrows/Tab, though pointer works. Could be unsupported slot/control or browser setting. Public docs allow named native controls and leave input editing to owner. Fresh minimal native input+bare controls reproduce3 engines. | **Confirmed defect LI-002 / FAIL**. Controller self-assigned-1 excluded by input filter. raw/investigate-v3.json, images/input-keyboard-contact.png. |
| A-N3 / LI-M2 | Parent lead independently observed ::after fade under reduce. Could be permitted reduced fade; public local contract explicitly disables finite transitions. Appended explicit policy A3 and reran both media modes all3, real-clock samples/native frames. | **Confirmed defect LI-003 / FAIL**, duplicate parent LIST-003. No universal ban on reduced opacity animation claimed. |
| A-N4 / LI-I1 | v2 link count2 versus expected3. Could be missing Space. Independent per-key refocus yields one callback for Space and Enter; native hash navigation moved focus to body after each, so prior sequence sent Enter to body. Later existing test-source audit also documents fresh hash context. | **Resolved probe/oracle artifact**, original failure retained. Normal native focus handoff intended; corrected affected check PASS. raw/investigate-v3.json. |
| A-N5 / LI-I2,I3 | v1 #offline targets hidden native input; unsupported Checkbox onCheckedChange fixture prop and generated input/root IDs invalidated pointer/focus-name expectations. | **Resolved fixture artifact** via immutablev2 supportedonChange and role/name. v1 timeouts retained. v2 action/slot callbacks PASS. No Checkbox defect claimed. |
| A-N6 / LI-I3 | v2 edit-owner string "Edit note" differed from expectedid. Recorder preferred accessible name; actual focusedid/editing in v3 proves ownership. End still skips textbox separately. | **Resolved string-oracle artifact**; LI-002 remains independently confirmed. |
| A-N7 / LI-I3 | WebKit Tab skips native button sentinel / pointer focus differs. Native bare controls do the same under macOS default keyboard model; Alt+Tab reaches native middle button. | **Native environment behavior evidenced**, no WebKit ListItem bug inferred. Complete pointer-first full keyboard-access model staysUNVERIFIED. raw/investigate-v3.json. |
| A-N8 / LI-L1,T1 | AvatarAB characters clip at200%root font while surrounding row text wraps. Could be Avatar fixed-size text overflow or slot integration. Viewed and relayed to parent/Avatar owner; did not recursively audit Avatar or assert attribution. | **Unconfirmed cross-owner anomaly**, enlarged-text integration claimUNVERIFIED. images/chromium-static-font200.png. |
| A-N9 / motion tooling | ffmpeg1011 extractionexit234 because capturedVP9 has no decoder. Installed1013 supportsVP9; all videos decoded. | **Resolved recorder/tool artifact**. Both logs retained raw/native-frame-extraction*.json. |
| A-N10 / RTL motion tooling | First standard RTL native contact is blank because fixed-left crop misses actual right-aligned block. Corrected crop follows recordedRTLheader position, with nativeframes unchanged. | **Resolved crop artifact**. Original viewed/retained, corrected view images/standard-dark-rtl-native-contact-v2.png; raw/rtl-contact-correction.json. |
| A-N11 / discovery gap outside assigned component | Some earlier harness headings appear partially clipped in screenshots. Fresh control records scroll0, h1 bounds16/29/400/24 and normal full heading before/after screenshot; ListItem content itself remains in bounds. Earlier exact paint/context cause unknown. | **Unconfirmed screenshot artifact**, not a component finding. raw/remaining-probes.json and two title controls retained; no claim about harness heading correctness. |
| A-N12 / LI-H1 | Parent relayed possible transient theme-switch legibility, with open policy question; no own theme-switch run or source-prescribed whole-theme choreography adopted here. | **Unconfirmed/unexecuted hypothesis**, live-theme claimUNVERIFIED, no duplicate issue proposed. |
| A-N13 / LI-S1,V1,S2 | During normal selection/disclosure closing screenshots old visual tint/dot/content can remain briefly while aria-selected/expanded already updated. Could be state mismatch. Correct callbacks/currentARIA and settled control show one selected option; docs allow finite effects/exit lifecycle, closing panel inert verified immediately. | **Source-supported intended normal transition** in tested scope; does not excuse LI-M2 underreduce. No persistent selection/disclosure defect claimed. |

Console and runtime: no warning/error/pageerror recorded in component harness matrices; /lists hydration error list empty. Focus histories, hit-test result, actual event counts, raw CSS roles, state and geometry were examined beyond green assertions. Corrected axe static/action/selection/disclosure scopes contain0violations; v2 action axe mismatch came from harness aria-label omitting visible text, fixed independently in v3 and not reported as component bug.

## Component checklist

| Category | Status | Evidence/rationale/limits |
|---|---|---|
| Functional correctness | FAIL | LI-001: accepted hidden prop does not suppress content/actions. Primary/default button, explicit submit, link Space/Enter/refocus, native download/target, selection controlled/readOnly/disabled and expansion cancellation/state cases otherwise passed. raw/audit-v2.json; raw/investigate-v3.json; raw/native-contract-check.json |
| Behavioral correctness | FAIL | LI-002 blocks supplementary input journey. Disclosure controlled/fixed/unmount/keepMounted/cancel/closing inert and rapid reversal passed in stated scope. raw/audit-v2.json; raw/investigate-v3.json; raw/*-rapid.json |
| Visual correctness | FAIL | LI-001 hidden content visibly present. Core token roles/shapes/media/normal states inspected; no Figma or approved pixel-baseline parity claimed. Font200 Avatar child clipping remains owner lead. images/chromium-static-desktop.png; images/chromium-hidden-option.png; raw/final-checks.json |
| Motion correctness | FAIL | LI-003 radio fade violates explicit reduce promise in all3. Disclosure normal all3 and Chromium reduce/standard dark RTL satisfy paired sampled contract with native frames viewed. raw/audit-v1.json; raw/final-checks.json; images/*native-contact*.png |
| Layout stability | FAIL | LI-001 hidden rows occupy layout. Sampled disclosure panel/header/following relationships pass; wrapped text containment tested240px without page overflow. raw/audit-v1.json; raw/native-contract-check.json; raw/remaining-probes.json |
| Accessibility | FAIL | LI-002 keyboard-unreachable textbox; LI-001 hidden content exposed. Corrected action/static/selection/disclosure axe scopes show0 violations, which do not detect this keyboard defect. Physical AT unverified. raw/investigate-v3.json; raw/audit-v2.json |
| Keyboard interaction | FAIL | LI-002 skips native input across all3. Action ordinary controls and typeahead/commit pass; WebKit native Tab preference discriminated with bare controls; its pointer-first full-keyboard model remains unverified. raw/investigate-v3.json; raw/remaining-probes.json |
| Touch interaction | UNVERIFIED | Chromium emulated320px normal actions/selection/disclosure passed with actual innerWidth/clientWidth320 and48px slots. Disabled and hidden touch controls, long-press/cancel and physical devices not executed. raw/investigate-v3.json; images/chromium-touch-actions.png |
| Responsive behavior | UNVERIFIED | Default/long content240/180RTL,320px touch, font200 and nested overlays resized400×600 inspected. Font200 Avatar lettering clips; routed to owner with attribution unresolved in this audit. Other ListItem labels wrap and grow. raw/audit-v1.json; raw/remaining-probes.json; images/chromium-static-font200.png |
| Integration | FAIL | LI-002 supplementary native input and LI-001 hidden native li contract. Constrained240px scroll/RTL nested Popover hit testing and Dialog→Popover action/resize passed; disabled areas inert with real mouse. raw/investigate-v3.json; raw/audit-v2.json |
| Theme compatibility | UNVERIFIED | Settled material/forest light/dark and expressive-brand forced-colors roles checked; standard/expressive motion exercised. Live light↔dark transient legibility remains parent-relayed LI-H1 hypothesis, independently unexecuted here. raw/final-checks.json; images/chromium-static-dark-forest.png |
| RTL | UNVERIFIED | Static mirrored slots, constrained RTL popover, forced-colors and standard dark disclosure spatial contract passed. Full RTL four-arrow/focus matrix not executed; do not inherit LTR checks. images/chromium-static-180-rtl.png; raw/final-checks.json; images/chromium-forced-colors-rtl.png |
| SSR and hydration | PASS | Narrow production fixture scope: HTTP200 server ListItem content; JS-disabled56/72/88px rows and styled actions; hydrated /lists no errors; streamed action/disclosure actual state and arrow response. No full deployment/browser SSR claim. raw/next-lists-server.html; raw/investigate-v3.json; raw/final-checks.json |
| RSC compatibility | UNVERIFIED | Server/static wrapper directives inspected and production server-created/streamed rows render; full package module graph/bundler/consumer validation was not rerun by this agent. packages/react-md3e/dist/components/list/list-item/list-item.component.js; raw/final-checks.json |
| Browser compatibility | FAIL | LI-001/LI-002 and reduced radio fade reproduced Chromium156.0.8078.4/Firefox157.0/WebKit27.2 on macOSarm64. This is installed browser-engine evidence, not real iOS, Linux baseline or physical AT. raw/audit-v2.json; raw/investigate-v3.json; raw/final-checks.json |

## Findings and handoff

- **LI-001 — medium/P1: Native hidden ListItem rows remain visible and actionable.** Invariants LI-N1, LI-A1, LI-S1. An ordinary native hidden li should not render or expose interactive descendants without an explicit consumer display override. Actual: hidden=true is present, but computed display is flex for static and block for interactive rows. Actual hidden action callbacks fire; selecting the hidden option produces value="hidden". Bare li has display:none and no client rectangles. Reproduction/artifacts/suggested fix/acceptance/regression recommendations in findings.json.
- **LI-002 — high/P1: Supplementary text inputs become unreachable from the keyboard.** Invariants LI-I2, LI-I3, LI-A1. Every supported enabled supplementary control remains keyboard reachable through the documented group navigation, while text editing keys remain native once the textbox is focused. Actual: The initially focusable text input is rewritten to tabindex=-1. ArrowRight moves from input-primary directly to input-next-action, End chooses input-next-action, and Tab exits. Pointer focus/editing succeeds. The ordinary native input control receives Tab normally in Chromium/Firefox and the native WebKit text-field Tab model. Reproduction/artifacts/suggested fix/acceptance/regression recommendations in findings.json.
- **LI-003 — low/P2: Radio selection indicators still fade with reduced motion enabled.** Invariants LI-M2, LI-V2. Under the published reduced-motion policy, the selection dot changes immediately and its finite transition is disabled, including pseudo-elements. Normal-motion feedback can still animate. Actual: The reduce media query matches true, but the dot transition remains opacity0.15s. Chromium records9 intermediate selected opacity samples; Firefox18 and WebKit9 in the amended-contract rerun, matching normal control behavior. Row/control paired geometry stays stable. Reproduction/artifacts/suggested fix/acceptance/regression recommendations in findings.json.

No fix was made, so post-fix independent re-verification is **UNVERIFIED/pending**. Keep the saved v1 plus documented amendments for that rerun, include exploration beyond the fix, and consolidate LI-003 with parent LIST-003. Do not approve baselines.

Existing tests audited for missing requirements after independent observation: list-item/tests/list-item.browser.spec.ts checks default line/media/theme geometry. list-actions.browser.spec.ts covers button/link, Checkbox/Switch/RadioGroup, state, cancellation and SSR; it lacks ordinary supplementary text input reachability, booleanhidden presentation/activation, and actual reduced radio pseudo-element opacity. Its wrapper reduced-style assertions cannot establish pseudo-element correctness, and Chromium-only coverage cannot establish Safari keyboard behavior. It does handle hash navigation with fresh document focus, which explains why the independent initial repeated-key oracle was invalid. No tests, thresholds or registry edited here.

Baseline candidates/human image diff review/signoff: **UNVERIFIED**, none generated or approved. FullFigma parity, physicalAT/mobile products, fullRSC graph/performance/tree-shaking and other remaining gaps are listed in summary.json. Current defects remainFAIL regardless of narrow passing scopes.

Images actually opened with available view_image vision tooling (not merely captured):

- test-results/ui-review/2026-11-28/list-item/images/storybook-playground.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-static-desktop.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-static-180-rtl.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-static-font200.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-normal-native-contact.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-reduced-native-contact.png
- test-results/ui-review/2026-11-28/list-item/images/firefox-normal-native-contact.png
- test-results/ui-review/2026-11-28/list-item/images/webkit-normal-native-contact.png
- test-results/ui-review/2026-11-28/list-item/images/native/chromium-normal-010.png
- test-results/ui-review/2026-11-28/list-item/images/v2-chromium-actions.png
- test-results/ui-review/2026-11-28/list-item/images/v2-chromium-selection.png
- test-results/ui-review/2026-11-28/list-item/images/v2-chromium-nested-overlays.png
- test-results/ui-review/2026-11-28/list-item/images/v2-firefox-actions.png
- test-results/ui-review/2026-11-28/list-item/images/v2-webkit-nested-overlays.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-hidden-action.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-hidden-option.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-supplementary-input.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-forced-colors-rtl.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-touch-actions.png
- test-results/ui-review/2026-11-28/list-item/images/input-keyboard-primary.png
- test-results/ui-review/2026-11-28/list-item/images/input-keyboard-skipped.png
- test-results/ui-review/2026-11-28/list-item/images/reverified-reduced-radio-native-contact.png
- test-results/ui-review/2026-11-28/list-item/images/standard-dark-rtl-native-contact.png
- test-results/ui-review/2026-11-28/list-item/images/standard-dark-rtl-native-contact-v2.png
- test-results/ui-review/2026-11-28/list-item/images/production-next-lists.png
- test-results/ui-review/2026-11-28/list-item/images/production-streaming.png
- test-results/ui-review/2026-11-28/list-item/images/chromium-static-dark-forest.png
- test-results/ui-review/2026-11-28/list-item/images/firefox-static-desktop.png
- test-results/ui-review/2026-11-28/list-item/images/webkit-static-desktop.png
- test-results/ui-review/2026-11-28/list-item/images/title-scroll-control-before.png
- test-results/ui-review/2026-11-28/list-item/images/title-scroll-control-reset.png
- test-results/ui-review/2026-11-28/list-item/images/input-keyboard-contact.png
- test-results/ui-review/2026-11-28/list-item/images/native-contracts.png

Accessible references: initial-inventory.md source table and raw/source-access.json contain exact URLs/revision/status/date; official MD3 pages actually rendered in browser, pinned AndroidX VERSION29 fetchedHTTPS200, APG disclosure/listbox and HTMLhidden/WCAGcontrast references opened via web. No unavailableFigma comparison. Local full reference downloads/serverHTML are not proposed public issue attachments; publish only scoped image/JSON evidence from findings.json.

Final direct ref observation 2026-11-28T22:46:00.185Z: immutable v3 action ref reports BUTTON#primary, outer surface LI#multi; retained in raw/action-ref.json.
