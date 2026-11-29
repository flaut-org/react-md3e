# UI QA report — TabPanel

Task / original requirements: comprehensive independent public-component QA audit/backlog, see orchestration/original-user-request.md and agent-brief.md. Audit only; no fixes or baseline changes.
Component purpose/public contract: active named tab content with optional DOM/local-state persistence; native div attributes/ref.
Commit/worktree: main @7d51532e4ab8785c9ccca063079a47de7272f435, /Users/abriginets/react-md3e. Other auditors write isolated directories; only this directory owned.
Reviewer: independent qa_tab_panel.

## UI Invariant Discovery — complete before testing

Initial v1 saved2026-11-29T20:56:35.351Z at initial-inventory.md (immutable); first library UI time in first-ui-check.json. Full six-basis discovery, anatomy/state/input map, category table,9invariants, exceptions, tolerances, scenario matrix and permitted trajectory are in that retained initial file.
Prior exposure: public design docs included historical focus implementation claims; they were explicitly excluded as oracles. No UI/results/sibling reports read before discovery. Parent disclosed a custom-panel-ID lead after discovery; independent v1 reproduced it without consulting sibling artifacts.

### Inventory amendments (append-only; initial retained)

| Revision/date | IDs | Timing/trigger | Correction/source | Preserved evidence/affected rerun |
| --- | --- | --- | --- | --- |
| v2-a/2026-11-29T21:02:38.368Z | TP-03,TP-09 | after observation; Parent disclosed ID lead after inventory; independent v1 reproduced in3engines | No criterion change: public custom IDs and explicit undefined are native prop boundary checks already covered. Expand controls to panel-only explicit undefined, second selection and minimal Base UI; default and custom-tab-only controls retained. | id control script v2; original audit-v1-results.json / motion-touch-next-v1-results.json retained |
| v2-b/2026-11-29T21:02:38.368Z | TP-07 | after observation; v1 diagnostic added an unsupported zero list-to-panel gap assertion and failed on stable14CSSpx paragraph margin | Original inventory requires unchanged relationship, not zero spacing. Preserve failed raw data. CSS2.2 margin collapsing and native div control justify content margins. Rerun stable equal-height standalone parent: preserve initial resting relative offset within0.5CSSpx; use shared actual-rect constraints and native bare-div comparison. No tolerance relaxation and no gap numeric copied as prescribed geometry. Source:https://www.w3.org/TR/CSS22/box.html#collapsing-margins | static selection motion v2; original audit-v1-results.json / motion-touch-next-v1-results.json retained |
| v2-c/2026-11-29T21:02:38.368Z | TP-08 | after observation; Firefox v1 console check recorded warnings from own evaluate getElementById empty-string probes for inactive/unmounted targets | Retain warnings; rerun clean console interaction without diagnostic empty-string lookups. These warnings are recorder/probe artifacts, not product evidence. | clean console v2; original audit-v1-results.json / motion-touch-next-v1-results.json retained |
| v2-d/2026-11-29T21:02:38.368Z | TP-05,TP-07,TP-08 | after observation; Finish declared constrained/hidden/transformed-parent and nested-overlay boundary scope | Fresh immutable harness-v2 adds overflow:auto scroll parent, short overflow:hidden control, and Popover inside Dialog TabPanel. No product behavior/threshold changes. | boundary and nested overlay v2; original audit-v1-results.json / motion-touch-next-v1-results.json retained |

## Execution and invariant results

Inventory v1 plus appended v2 amendments above. First library-component UI check: 2026-11-29T20:59:16.171Z, built Storybook Primary. Discovery ordering mechanically evidenced in discovery-saved.json and first-ui-check.json.

Browsers actually used: Chromium156.0.8078.4, Firefox157.0, WebKit27.2, macOS/darwin arm64; Node26.13.1 through asdf exec, Playwright1.64.1. Firefox used per-owner CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-tab-panel. Desktop1000x900; compact360x800/780 and open Dialog380x700; emulated touch viewport meta verified innerWidth/clientWidth360. Material light/dark, expressive dark, standard/expressive schemes, RTL/Arabic and inherited200% text.

### Commands and retained outcomes

All browser/HTTP commands used authorized require_escalated. Diagnostics imported built @flaut-travel/react-md3e; no product aliases, builds, global suites, source/test/baseline/registry edits, Issues/uploads or baseline approvals.

| Command (asdf exec node, own directory) | Actual outcome |
| --- | --- |
| source-reference.mjs | Exact MD3 overview/guidelines/accessibility HTTPS200 rendered Chromium; source-access-control.json sanitized, full bodies local-only. |
| save-discovery.mjs | Immutable inventory saved2026-11-29T20:56:35.351Z; no library UI observed. |
| audit-v1.ts |73checks,54true/19false;18false ID controls are public/base repeats of one defect,1Firefox console false from own empty-ID lookup warnings. No uncaught run anomalies.3default axe scans0violations. |
| motion-touch-next-v1.ts | Real-clock normal/reduced parent containment passes; extra unsupported zero-gap oracle fails14px in20/19samples and is retained. Touch and production Next SSR/hydration/RSC succeed. |
| extract-native-v1.mjs | Native video frames extracted without pixel alteration; native-frame-index.json maps source/time. Only images listed below were actually viewed. |
| prepare-v2.mjs / controls-v2.ts | Fresh immutable module marker verified.30ID scenarios before/after switch reproduce same public/Base UI pattern; clean console3engines; static offset rerun passes; native margin controls; constrained parents and nested overlay usable. Immediate closing count1requires lifecycle followup. |
| id-evidence-v1.mjs | Independently captured DOM facts and labelled diagnostic overlay screenshot; actual rendered IDs/targets, no source modification. |
| final-controls-v1.mjs | Parent exit settles from immediate1role to0DOM/roles; focus returns open-dialog; contrast ratios recorded. |
| forced-colors-v1.mjs | Chromium image captured. Firefox pointer timeout behind transient vite-error-overlay; process failed before JSON flush. Preserve command failure and image; no panel defect attribution. |
| forced-colors-v2.mjs | Overlay not present on fresh control; built Storybook repeated3engines, C/F UA substitution verified; WebKit unsupported. |
| build-consumption.mjs | Package export paths and emitted TabPanel use client preserved; direct Base UI mechanism documented in sanitized metadata. |

### Per-invariant results

| ID/version | Status | Expected vs observed/tested scope | Evidence/viewed images | Adequacy limits/anomalies |
| --- | --- | --- | --- | --- |
| TP-01 | PASS | Numeric0/string, null/nonupdating controlled roots, manual arrows then Enter, pointer/tap and six rapid alternations produced matching active panel in3engines. | audit-v1-results.json; motion-touch-next-v1-results.json | Selection behavior only; parent strips independently owned. |
| TP-02 | PASS | Kept input/counter retained identity/state; hidden/inert display:none zero child rects and excluded AX. Nonkept local input/counter remounted to defaults. | audit-v1-results.json | Native form reset N/A to this div; child native controls retain their own contracts. |
| TP-03 | FAIL | Default/custom-tab-only ID controls and default axe pass. Custom panel ID/both/undefined break selected-tab IDREF initially and after switching in3engines; direct Base UI reproduces. | controls-v2-results.json; id-finding-observed-dom.json; viewed custom-panel-id-dom-evidence.png | TP-F01; screen-reader usability beyond DOM/AX not tested. |
| TP-04 | PASS | Fresh keyboard-first Tab->active tab; ArrowRight leaves selection until Enter; Tab->panel->after, Shift+Tab->panel in all3engines. Pointer-first does not visit hidden controls. | audit-v1-results.json; viewed3engine static-focus-settled images | All used ordinary Tab here; no need to infer alternate WebKit focus preference. |
| TP-05 | PASS | 260px breakable Arabic at32px inherited text3engines fit panel width; after sentinel stays below. Actual wheel+child click in scroll parent, hidden/transformed parent input hit tests pass. | audit-v1-results.json; controls-v2-results.json; viewed dark-rtl-large images | No universal unbreakable-word or consumer clipping guarantee. |
| TP-06 | UNVERIFIED | Viewed theme content/focus readable; contrast12.09/15.40/15.31. Forced-color focus3px and native adjustment verified C/F; WebKit UA-adjustment control unsupported. | final-controls-v1-results.json; forced-colors-v2-results.json; viewed images | Real WebKit forced-color substitution, forest/all palettes, Figma remain unverified. |
| TP-07 | PASS | Chromium entry63paired samples each; normal31distinct actual surface poses, reduced2(style-initialization plus resting). No containment violations. Corrected stable selection40/41paired frames, no offset violations. | motion/ raw JSON; controls-v2-results.json; viewed native-normal0800/1000 and reduced0800 | Parent F/W motion not run; rAF not sub-frame proof. v1 zero-gap failures retained as wrong extra oracle. |
| TP-08 | PASS | Nested selection independent3engines. Production Next streamed panel without JS, clean hydration; text/x-component200 client reference/server child. Nested Popover input usable, Escape returns outer input then closes to opener after exit. | motion-touch-next-v1-results.json; next-tabs-response.html; next-tabs-rsc.txt; final-controls-v1-results.json; build-consumption.json | RSC composability, not server-only panel purity; no global build or existing suite rerun. |
| TP-09 | FAIL | Ref DIV/title/data/style/class and real event bubbling each once pass3engines. Accepted custom native ID is rendered but breaks component-owned association. | audit-v1-results.json; controls-v2-results.json | Same TP-F01; no separate forwarding issue or polymorphic API claim. |

### Spatial evidence

Predeclared tolerance0.5CSSpx, max rAF gap100ms; no tolerance changes. Parent entry normal63paired frames/rule, max gap59.70ms, no violations/truncation,31distinct actual surface bounding poses. Surface x moved297.17->288.719CSSpx while panel remained inside. The small spring excursion is allowed by containment; no universal no-overshoot policy. Reduced63paired frames, max gap50.10ms, no violations/truncation; interpolation not required. Parent exit normal34paired frames/max17.60ms, reduced4paired/max17.40ms. Corrected static selection preserves native margin gap with40/41paired frames,max17.20/17.60ms,no violations. Gap14px in v1 Dialog and16px in native standalone control arises from child paragraph font/margins; neither is a prescribed panel measurement. Normal native0800 and1000frames show different actual coupled poses, reduced0800shows resting shape. Recording was screenshot-free during motion. No clock fixture/native timeline disagreement; all runs real clock. No sub-frame guarantee and no full parent-component motion audit.

## Anomalies and investigation beyond assertions

- **TP-A01 / TP-03,TP-09 — confirmed defect, FAIL:** Custom or explicitly undefined panel IDs leave selected tab aria-controls unresolved. Default omitted and custom-tab-only controls pass; direct Base UI reproduces in3engines initially/after selection. Installed primitive source generates/registers an independent ID and merges native ID later. Actual visible panel remains named by its tab, so content works while forward relationship fails. Evidence:controls-v2-results.json, id-finding-observed-dom.json, viewed custom-panel-id-dom-evidence.png; finding TP-F01. Parent disclosed lead only after discovery; no sibling results read. No fix/re-verification performed.
- **TP-A02 / TP-07 — invalid added diagnostic oracle, corrected:** Extra zero-gap rule failed at14px throughout20normal/19reduced samples. Initial contract allowed native child margins and required stability, not zero gap. CSS2.2 collapsing-margins source plus equivalent bare div at16px font both yielded16px gap. Corrected v2 uses initial resting offset as relationship, never fitting a prescribed value to observations. Affected selection recording rerun40/41paired samples passes; original failed JSON retained.
- **TP-A03 / TP-08 — recorder artifact, resolved:** Firefox warnings were Empty string passed to getElementById from our state probe on missing inactive controls. This is distinguishable from product calls by debugger-eval source and clean fresh no-empty-ID probe. controls-v2 clean console in all3engines; original Firefox console failure retained.
- **TP-A04 / TP-08 — intended parent exit lifecycle / invalid immediate count oracle:** Nested Popover edit/Escape left outer Dialog usable. Immediate outer Escape count1was observed; explicit settled check closes to0roles/DOM and returns focus to opener (final-controls-v1-results.json). A mounted exit frame is not evidence of a stuck panel. No product finding.
- **TP-A05 / visual timing — intended parent-owned in-flight strip:** Early focus/Storybook/touch screenshots show indicator between tab positions while panel already changed. Settled550ms three-engine images align with Details; no panel content clipping/duplicate state observed. Indicator choreography belongs to other owners; no second family finding.
- **TP-A06 / TP-06 — transient environment anomaly, cause unresolved:** Fresh optional forced-color Firefox check met vite-error-overlay intercepting pointer. Fresh discrimination found no overlay. Earlier complete runs remained clean; affected check completed via built static Storybook. Root cause/source not recovered; original attempt invalid for product claims. Shared-service origin is unknown, retained as infrastructure limit.
- **TP-A07 / TP-06 — platform emulation limit:** WebKit media query matches forced colors but CSS.supports forced-color-adjust=false and bare native auto/none retain author colors. Its focus outline is visible, but real UA color replacement cannot be asserted. C/F controls change auto colors and preserve none as expected. UNVERIFIED WebKit forced-color fidelity, no component defect claimed.

Active observation included geometry, native margin/scroll dimensions, focus logs, DOM/AX snapshots, selected/event counts, actual child hit tests, console and viewed content/native frames. No other panel-specific unexplained deviation was observed in the finite matrix. Parent-family strip presentation was not exhaustively re-audited.

## Component checklist

Statuses are scoped to executed scenarios; no row inherits a green suite.

| Category | Status | Evidence/rationale/limit |
| --- | --- | --- |
| Functional correctness | FAIL | TP-01/02 native selection/null/controlled/retention pass; accepted panel ID cannot preserve component-owned association (TP-03/09). No form participation/reset contract applies to a div panel. Evidence:audit-v1-results.json, controls-v2-results.json |
| Behavioral correctness | PASS | Scoped to actual pointer-first/keyboard-first entry, manual activation, six rapid alternations, keep/unmount state and nested overlay return/close. Parent-owned dismissal not exhaustively audited. Evidence:audit-v1-results.json, final-controls-v1-results.json |
| Visual correctness | PASS | Actually viewed active static/content/focus, 260px200%RTL dark, touch, Next and Dialog images. No baseline equality or Figma parity claim; intermediate strip indicator is parent-owned. Evidence:artifacts/chromium-static-focus.png, artifacts/chromium-dark-rtl-large.png, artifacts/firefox-dark-rtl-large.png, artifacts/webkit-dark-rtl-large.png, artifacts/custom-panel-id-dom-evidence.png, artifacts/chromium-static-focus-settled.png, artifacts/firefox-static-focus-settled.png, artifacts/webkit-static-focus-settled.png, artifacts/storybook-hotels.png, artifacts/next-nojs-streamed.png, artifacts/touch-rtl-dark.png, artifacts/nested-overlay-return.png |
| Motion correctness | PASS | Scoped Chromium real-clock normal/reduced panel static selection and coupled parent Dialog entry/exit. Panel owns no carousel; Firefox/WebKit parent motion and sub-frame guarantees UNVERIFIED. Evidence:motion-touch-next-v1-results.json, controls-v2-results.json, motion/native-normal-0800.png, motion/native-normal-1000.png, motion/native-reduced-0800.png |
| Layout stability | PASS | Actual paired rectangles/static offsets, containment, native margin control,3engine constrained/hidden/transformed parents. Legitimate content-height growth allowed. No arbitrary unbreakable-content guarantee. Evidence:motion-touch-next-v1-results.json, controls-v2-results.json |
| Accessibility | FAIL | TP-F01 invalid aria-controls under accepted native IDs. Default axe0violations in3engines and hidden retained content excluded from AX. Physical AT UNVERIFIED. Evidence:controls-v2-results.json, artifacts/custom-panel-id-dom-evidence.png |
| Keyboard interaction | PASS | Actual Tab/Shift+Tab, arrows/manual Enter and fresh pointer-first paths. Static panel stop and exit succeeded ordinarily in all3engines; Option+Tab fallback was not needed here. Evidence:audit-v1-results.json, artifacts/chromium-static-focus-settled.png, artifacts/firefox-static-focus-settled.png, artifacts/webkit-static-focus-settled.png |
| Touch interaction | PASS | Chromium emulated real tap events, CSS viewport verified360px, selection/state outcomes. Physical touch/iOS devices UNVERIFIED. Evidence:motion-touch-next-v1-results.json, artifacts/touch-rtl-dark.png |
| Responsive behavior | PASS | 1000->360CSSpx resize,260px parent200%breakable text3engines; Dialog open resized to380x700. OS orientation/zoom beyond inherited200% text UNVERIFIED. Evidence:audit-v1-results.json, controls-v2-results.json, motion-touch-next-v1-results.json |
| Integration | FAIL | ID association defect confirmed. Other scoped parent scrolling/hidden/transform, nested root, Dialog+Popover child editing/Escape and focus restoration pass. Evidence:controls-v2-results.json, final-controls-v1-results.json, motion-touch-next-v1-results.json |
| Theme compatibility | UNVERIFIED | Material light/dark and expressive dark inherited text contrast12.09/15.40/15.31; native forced-color focus verified Chromium/Firefox. WebKit matchMedia true but adjustment unsupported/nativeauto=none; real forced-color substitution UNVERIFIED. Forest and all custom palettes not tested. Evidence:final-controls-v1-results.json, forced-colors-v2-results.json |
| RTL | PASS | Panel content inherits RTL, breakable Arabic text reflows and controls remain reachable in3engines; emulated touch RTL passes. Arrow model belongs to TabList and was not exhaustively repeated. Evidence:audit-v1-results.json, artifacts/chromium-dark-rtl-large.png, artifacts/firefox-dark-rtl-large.png, artifacts/webkit-dark-rtl-large.png, artifacts/touch-rtl-dark.png |
| SSR and hydration | PASS | Production Next/tabs HTTP200, explicit selected server panel and streamed text without JS, hydrated hotel selection with clean console. Post-registration naming used per documented adaptation. Evidence:next-tabs-response.html, motion-touch-next-v1-results.json, artifacts/next-nojs-streamed.png |
| RSC compatibility | PASS | Server-authored route composes client TabPanel and Suspense server child; actual text/x-component200 references TabPanel and streamed content; emitted use client preserved. No server-only purity or standalone Node react-server claim. Evidence:next-tabs-rsc.txt, build-consumption.json, motion-touch-next-v1-results.json |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4,Firefox157.0,WebKit27.2 macOSarm64. ID defect shared by3engines. Other finite core panel scenarios pass; forcedcolorWebKit and parent-motionF/W limits retained. Evidence:audit-v1-results.json, controls-v2-results.json, forced-colors-v2-results.json |

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/tab-panel/artifacts/chromium-static-focus.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/chromium-dark-rtl-large.png
- test-results/ui-review/2026-11-28/tab-panel/motion/native-normal-0720.png
- test-results/ui-review/2026-11-28/tab-panel/motion/native-normal-0800.png
- test-results/ui-review/2026-11-28/tab-panel/motion/native-normal-1000.png
- test-results/ui-review/2026-11-28/tab-panel/motion/native-reduced-0800.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/firefox-dark-rtl-large.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/webkit-dark-rtl-large.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/custom-panel-id-dom-evidence.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/chromium-static-focus-settled.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/firefox-static-focus-settled.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/webkit-static-focus-settled.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/storybook-hotels.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/next-nojs-streamed.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/touch-rtl-dark.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/nested-overlay-return.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/chromium-forced-colors-story-panel-focus.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/firefox-forced-colors-story-panel-focus.png
- test-results/ui-review/2026-11-28/tab-panel/artifacts/webkit-forced-colors-story-panel-focus.png

Images were inspected for panel text/focus legibility, containment/clipping, normal/reduced coupling and state correspondence. Native source videos/other extracted frames exist but are not falsely listed as viewed. DOM annotation image is explicitly diagnostic; raw DOM JSON provides the semantic evidence. No screenshot equality/baseline signoff claimed.

## Accessible references

- https://m3.material.io/components/tabs/overview, /guidelines, /accessibility — exact live pages rendered Chromium200 on2026-11-29; unversioned. Source metadata only in source-access-control.json; full page bodies source-local only. No panel size/motion token invented from tab-strip tokens.
- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ — web primary role/state/keyboard pattern, accessed2026-11-29.
- https://base-ui.com/react/components/tabs — live1.9.0 Panel public contract; installed pinned primitive control/source inspected after discovery.
- https://www.w3.org/TR/CSS22/box.html#collapsing-margins — native margin control/oracle correction, accessed after observation2026-11-29.
- Local public contracts: README.md; docs/architecture.md; docs/components/tabs.md; tabs.types.ts/index.ts; Dialog/Popover types and documented composition. Parent and testing utilities read as required. AndroidX revision009564af4f3f92df06e213711cb5327ceabc4e47 tab-strip tokens identified, not fetched because no panel token contract. Figma nodes not accessed; no parity claim.

## Findings and handoff

**Overall FAIL:**1confirmed medium/P2 finding, TP-F01, Custom TabPanel IDs break tab-to-panel ARIA links. Reproduction/expected/actual/root cause/acceptance/regression recommendations and exact public-safe evidence paths are in findings.json. Shared Tab/Tabs relationship impact is one mechanism, to consolidate with sibling reports rather than create per-part duplicates. No additional proposal/nice-to-have manufactured from excluded panel animation/swipe APIs.

Existing test audit: tabs.browser.spec.ts covers default relationships, static panel entry and kept/unmounted fields; it does not test custom/undefined panel IDs or resolve IDREF targets under those accepted attributes. Type tests cover keepMounted/ref/reserved hidden; they do not establish runtime IDs. No existing results or snapshots used as oracles and no tests/registry changed. Regression should cover omission vsundefined/custom/both, real selection, retained/nested IDs in3engines and production hydration.

Native form/fieldset/reset and polymorphic render control: **NOT APPLICABLE** to this native div content-region API; its props intentionally omit hidden/role/aria-labelledby and expose no render/as/uncontrolled value form API. Arbitrary child form controls retain their own native contracts. Standalone panel interpolation/carousel: **NOT APPLICABLE** as panel-owned feature; meaningful normal/reduced parent integration was actually exercised.

Baseline candidates and human image/diff review: **UNVERIFIED**, no candidates generated/approved. Human signoff identity/review/head: not applicable to this audit-only handoff; no approval posted. No fixes performed under original audit-only scope; follow with authorized fix and independent re-verification against v1 plus retained amendments.

Remaining limits: Actual screen readers and physical touch devices. Figma parity, baseline equality/candidates and human signoff; none requested/approved. Real WebKit forced-color UA adjustment unsupported in this environment despite media match. Parent Dialog motion in Firefox/WebKit; arbitrary sub-frame clipping/motion between rAF samples. Forest/all custom themes, OS rotation and browser zoom beyond inherited200% text. Root cause of transient shared Vite overlay; earlier complete runs and affected built-Storybook rerun retained. No fixes were authorized/performed; fix and independent re-verification remain pending.

All own finite scripts/browser contexts closed; shared services untouched. No edits outside owned diagnostic directory, no global suites/builds/cleaners, no Issue publication or asset uploads.
