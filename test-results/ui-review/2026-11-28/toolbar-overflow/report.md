# ToolbarOverflow independent UI QA

Original task: independent catalog audit and backlog only; this session owns public ToolbarOverflow.
Parent Toolbar and Menu have separate auditors. Integration controls here establish only their
observed effect on ToolbarOverflow. No implementation, tests, thresholds, baselines, docs or shared
services were changed. Reviewer: `/root/qa_toolbar_overflow`.

Worktree: `/Users/abriginets/react-md3e`, original HEAD
`7d51532e4ab8785c9ccca063079a47de7272f435`. Other agents' untracked files were left alone.
Result: **FAIL** — two confirmed findings, both reproduced in all three installed engines.

## UI Invariant Discovery — saved before component UI

The immutable [initial inventory](initial-inventory.md) is the full pre-test contract, including
every invariant's scenario, constraints, exceptions, source designation, evidence method and decision
criteria. It was saved at **2026-11-29T21:51:46.949Z**; first library UI check was
**2026-11-29T21:54:14.563Z**. Mechanically recorded in `discovery-time.json` / `first-ui-time.json`.

Independence limitation: required design-document reading disclosed its earlier validation and
coverage claims. These were recorded before testing and were not used as correctness oracles.
No earlier library image, trace, baseline or result was opened. Official-source browser reading
preceded discovery completion and is separately identified in `source-access-control.json`.

| Discovery basis | Sources and resulting contract |
| --- | --- |
| Official specification | Exact MD3 toolbar guidelines/specs/accessibility pages rendered HTTPS200 in Chromium. Overflow is an official limited-space adaptation; actions return as space grows. W3C APG toolbar/menu-button and WCAG Reflow were accessible. No Figma subtree access or Figma parity claim. |
| Purpose | Keep commands available and understandable as the allocated axis changes, without duplicated accessible representations or lost state. |
| Public contract | `docs/components/toolbar.md#overflow`, public toolbar types/exports at original HEAD: priority/order, always/never, one representation, retained measurement controls, shared caller state, native div attributes/ref, local scrolling. |
| Spatial relationships | Allocated parent axis, intrinsic action sizes, reserved 48px trigger, local scroll, portal/viewport/theme/dialog relationships. |
| Expected interaction | Fresh keyboard/pointer entry, arrow/Tab navigation, opening/activation/Escape restoration, focused resize/removal, touch, RTL and repeated interruption. |
| General quality | Usable reflow/enlarged text, nonoccluded controls, names/focus, native semantics, no component runtime/hydration error; physical AT and touch excluded from claims. |

Anatomy: caller-owned action metadata/state → retained control wrappers and a trigger → existing
Menu portal/items. Toolbar owns grouping/orientation/collapse; Overflow owns measurement/distribution.
Supported exceptions include intentional always/never policies, hidden mounted measurement nodes,
local scrolling for never controls, caller-authored distinct representations, and bounded expressive
unfolding. It is not an independent form control or polymorphic/render API; reset/fieldset/render
composition cases are **NOT APPLICABLE** for that reason.

| Invariant category | IDs |
| --- | --- |
| geometry | TO-02, TO-07 |
| layout | TO-01, TO-02, TO-06 |
| motion | TO-07 |
| visual | TO-05 |
| state | TO-01, TO-03, TO-08 |
| interaction | TO-03, TO-04 |
| integration | TO-06, TO-08, TO-09, TO-10 |

No category is inapplicable. The finite matrix in the inventory covers ordinary and fractional
widths, two explicit boundary cases (90px never-only and 320px/200%/long text), vertical/RTL,
themes, nested Dialog/hidden transformed parent, focused redistribution, native props, native motion,
three engines, touch and production Next. No matching ToolbarOverflow registry IDs were found.

Predeclared geometry tolerance: 0.5 CSS px. Motion: 0.5px, >=3 paired samples, <=50ms rAF gap,
nontruncation and actual normal-motion intermediate poses. Expressive popup overshoot up to the
documented 1.05 scale is allowed; no global no-overshoot rule was imposed. The trigger stays fixed,
the popup stays within the viewport, and item/popup offsets use the initial contract's formula
from settled dimensions, not the observed peak. Revealing rows may be masked.

### Amendments and preserved diagnostic failures

| Revision / timing | Affected IDs | Reason / disposition / rerun |
| --- | --- | --- |
| A1, 2026-11-29T21:57:25Z, after first motion recording | TO-07 | Initial ad-hoc script added arbitrary 280/400px relative-item bounds inconsistent with the predeclared formula. Those bounds do not earn PASS. Original files retained. v3 uses the original formula and actual trigger/root offsets. Initial normal opening also had a 56.4ms gap; initial reduced rapid exit had only two popup samples. |
| Recorder v2 | TO-07 | Preflight selector matched the new bare Menu control as well as Overflow's menu. Strict-locator failure retained in `motion-v2-recorder-failure.json`; no product conclusion. v3 scopes the consumer menu. |
| A2, before reduced-only v4 recording | TO-07 | Instant reduced exit produced only two visible samples. v4 adds three pre-action rAF samples without changing motion, thresholds or rules. All v4 reduced spatial evidence is adequate. Earlier insufficient records remain insufficient. |
| Source corroboration after observation | TO-03/08 | HTML Living Standard hidden guidance and React19.3 createPortal event semantics support the predeclared native-prop/event contract. They add no retrospective numeric exception. |
| Fixture boundary corrections, before first corresponding run | TO-05 | v3 theme experiment was never loaded: review caught incorrect rem-to-px scaling. Immutable v4 preserves units and verifies actual 28px button/menu fonts plus standard damping0.9. Earlier harnesses supply valid expressive/color scopes; no standard-motion claim is made for them. |
| Next readiness artifact | TO-09 | First investigation incorrectly waited for an intentionally hidden ready marker to be visible and timed out despite `data-ready=true`. v2 waits for attached marker plus its actual ready attribute. Original failure is retained, corrected production checks pass. |

`inventory-amendments.json` retains mechanical timestamps. None of these involved changing a
component or weakening the initial threshold. The original inventory remains unchanged.

## Execution and invariant results

Browsers actually used: Chromium **156.0.8078.4**, Firefox **157.0**, WebKit **27.2**, macOS arm64.
Firefox used the prescribed per-agent `CFFIXED_USER_HOME` workaround. Primary viewport1000×800;
also390×844 emulated mobile,320×568,320×400 and1300×900 official-source viewing. Device scale1.
Actual CSS viewport/meta/marker/no-Vite-overlay preconditions were checked. Native mouse/keyboard,
Chromium emulated touch, normal/reduced motion, light/dark, Material/forest, expressive/standard,
forced-colors probes and horizontal/vertical RTL were exercised.

Commands use `asdf exec node` and the isolated `run-main.mjs`, `run-cross-browser.mjs`,
`run-motion.ts`, `run-motion-v2/v3/v4.ts`, `run-investigation.mjs`,
`run-investigation-v2.mjs`, `run-events.mjs`, `run-events-v2.mjs`, and
`run-final-boundaries.mjs`. Native frames were extracted with the installed Playwright ffmpeg;
Sharp composed labeled, unaltered-frame contact sheets. A Pillow composition attempt failed because
Pillow was unavailable; Sharp succeeded without installing anything. No global suite/build/update ran.

| Invariant | Result | Expected vs observed / artifacts / adequacy |
| --- | --- | --- |
| TO-01 v1 | PASS | Across520/300/180/180.5/640px parents, visible controls retain declaration order, Alpha/Beta priority is preserved, Delta stays always-overflow, Pin stays never-overflow, other actions remain available exactly once. Hidden wrappers are inert/aria-hidden. Vertical and large-content outcomes agree. `main-results.json`, manual/ARIA snapshots in `cross-browser-results.json`. |
| TO-02 v1 | PASS |48px trigger measured throughout; ordinary controls do not overlap. At130px allocated width a mandatory80px control plus gap/trigger requires2px local scroll; this is the predeclared never-control exception.90px parent intentionally undersizes the supported control+padding minimum; local keyboard reveal moves root scroll208px and page scroll stays0. `main-results.json`. |
| TO-03 v1 | FAIL | Focus transfers from shrinking Gamma to trigger and back on growth; removal leaves focus connected in menu. One authored action callback fires once. However the same native menu-item click calls the supported outer onClick twice. **TO-F02**. `event-controls-v2-results.json`. |
| TO-04 v1 | FAIL | Fresh pointer/keyboard entry, Enter/Space, arrows, disabled Enter rejection, settled Escape and Tab/Shift+Tab paths work. Accepted hidden root remains keyboard reachable in Chromium/Firefox and mouse actionable in all3; **TO-F01**. Early unsynchronized snapshots in main are not focus-restoration failures; settled controls confirm restoration. |
| TO-05 v1 | FAIL | Reviewed light/dark/forest/RTL/large text, named trigger/menu/item ARIA and discernible focus. Native hidden renders visibly; **TO-F01**. Axe guards remain a shared upstream investigation (A3), without a clean accessibility signoff. No Figma or pixel baseline claim. |
| TO-06 v1 | PASS | Menu escapes clipped/transformed parent, works inside nested Dialog, and accepts Delta activation. At320×400 open menu fits x71/y40/w113.52/h306 and Delta is hit-testable. Never scroll stays local. `main-results.json`, `investigation-v2-results.json`, viewed `nested-dialog.png`. |
| TO-07 v1 | UNVERIFIED | Geometric normal/reduced and parent-collapse contracts pass on adequate v3/v4 runs; native unfolding/parent width interpolation actually viewed. Exact legibility at the tiny initial reveal remains unresolved (A5), so this whole invariant is not broadly passed. `motion-v3-analysis.json`, `motion-v4-analysis.json`, native contact sheets. |
| TO-08 v1 | FAIL | Ref resolvesDIV and id/data props forward; shared controlled Marks state persists across menu/control representation. Native hidden is overridden; **TO-F01**. No independent form state/reset contract exists. |
| TO-09 v1 | UNVERIFIED | Production /toolbars HTML200 contains Overflow markup/extracted CSS; hydration marker ready, Archive increments count once and restores trigger; no page errors. Flight response200 text/x-component references ToolbarDemo. It does not directly exercise server-authored ToolbarOverflow props across a client boundary; no separate bundle/RSC purity claim. `production-toolbars.html`, `production-toolbars-flight.txt`, `investigation-v2-results.json`. |
| TO-10 v1 | FAIL | Core menu keyboard/activation/dismissal and reduced activation work across all3; zero page errors/console errors captured. Hidden and duplicate ancestor clicks reproduce in all3. Full native Safari/iOS/AT and cross-engine motion interpolation remain unverified. |

Spatial details: v3 normal opening had39 paired popup/item samples,18 distinct sizes, maximum rAF
gap17.8ms; popup height0.256→268.80 for a settled256px height (the allowed5% overshoot).
Close had23 samples and27.2ms maximum gap; rapid reopen43 samples/19.3ms. Trigger/root pairing
remained fixed. Parent normal collapse/expand had12/6 distinct widths and <18ms gaps. v4 reduced
open/close/rapid-close had39/6/5 paired popup samples, maximum17.9ms; no interpolation required.
All cited v3/v4 records are nontruncated and have zero sampled spatial violations. No sub-frame
certainty is claimed. The initial56.4ms-gap recording stays inadequate even though native video
shows a transition and the later control is adequate.

### Images actually opened with vision tooling

`storybook-open.png`, `narrow-open.png`, `vertical-rtl-dark.png`, `chromium-hidden.png`,
`mobile-large-touch.png`, `nested-dialog.png`, `production-next-overflow.png`,
`chromium-forced-colors.png`, `webkit-event-controls-v2.png`, `event-count-summary.png`,
`long-200-rtl-standard.png`, `normal-v3-contact.png`, `reduced-v4-contact.png`,
`initial-gap-contact.png`, `normal-parent-contact.png`; individual native frames
`normal-v3-1.96.png`, `normal-v3-2.16.png`, `normal-v3-5.84.png` under `native-frames/`;
and the local-only official guideline screenshot `source-local/official-overflow-guideline.png`.
Screenshots not listed were captured but are not visual signoff. The event-count image is explicitly
a diagnostic summary of raw event logs, not a product screenshot.

## Anomalies and investigation beyond assertions

**A1 / TO-F01 — confirmed defect, medium, TO-04/05/08.**
`hidden=true` remains a250×48 visible flex region; equivalent bare hidden div has0 rectangles and
display:none. Actual Pin mouse activation succeeds in Chromium/Firefox/WebKit; actual Tab enters
the hidden Pin in Chromium/Firefox. WebKit skips it for Tab under this platform but still executes
its pointer callback. Competing fixture/native-style explanations were controlled by equivalent
bare markup, fresh immutable harness versions, actual CSS/props and three engines. Root cause is
the root's unconditional extracted display:flex overriding the UA hidden display. FAIL remains.

**A2 / TO-F02 — confirmed defect, medium, TO-03/08/10.**
One trusted item click invokes the item handler once and Overflow root/ancestor callbacks twice
with the same nativeEvent object/timestamp. Stable actions eliminate rerender/remount explanation.
Bare Menu repeats it; bare React portal to the same ThemeProvider host bubbles once. All3 engines
agree. React portals are expected to bubble through the React tree; duplicating that same event
is not required by the documented semantics. Exact common cause is **unknown**; no attribution to
Base UI or React is established. This is shared Menu+ToolbarOverflow evidence for one consolidated
Issue. It is independent of MenuSubmenu cancellation-policy issues. FAIL remains.

**A3 — unconfirmed shared accessibility anomaly, TO-05.**
Unfiltered axe flags6 focus guards: Chromium/Firefox aria-hidden tabindex0 spans;
WebKit unnamed role=button spans. Bare Menu reproduces the exact guards. Manual keyboard exits
settle on sentinels rather than remaining stranded on a guard. This matches the parent’s known
BaseUI1.9 focus-guard investigation and is routed there; no duplicate finding is created. Intentional
implementation does not prove AT safety. Physical VoiceOver/speech behavior is unverified. Axe
region notices concern the portaled menu outside the harness's main landmark and are not a
ToolbarOverflow-specific defect. No axe rule was excluded or treated as clean.

**A4 — resolved recorder/fixture artifacts, TO-07/09.**
The arbitrary relative limits, strict multiple-menu selector, insufficient reduced samples, hidden
ready-marker wait and unloaded font-unit conversion are explicitly retained above. v3/v4/native
frames and production v2 establish only their separately executed corrected scopes.

**A5 — unconfirmed tiny-reveal visual anomaly, TO-07 visual portion.**
Initial native video frame0.94s (`initial-gap-contact.png`) shows compressed/overlaid item glyphs
inside the miniature entering menu; later poses are clear. Documented inverse glyph transforms and
expanding row centers offer an intended-unfolding explanation; exact official animation footage was
not available for comparison here. It is not attributed to overflow distribution and does not
demonstrate a standalone defect. The broad initial legibility phrase cannot be declared PASS from
the geometric rules. Shared Menu review should compare that early pose with its retained motion
contract/official reference; this claim remains UNVERIFIED. No threshold/exception was changed to
make the observed pose pass.

## Component checklist

| Category | Status | Evidence / limits |
| --- | --- | --- |
| Functional correctness | FAIL | TO-F01 native hidden, TO-F02 callback duplication. Distribution/shared Marks/action-once pass in tested cases. |
| Behavioral correctness | FAIL | TO-F02; normal focus/cancel/resize/repetition paths pass with settled checks. |
| Visual correctness | FAIL | TO-F01 visibly renders hidden content. Viewed named images; A5 tiny reveal and full Figma parity remain unverified. |
| Motion correctness | UNVERIFIED | TO-07 geometric/native interpolation scopes pass, A5 exact tiny-reveal legibility unresolved; original cadence failures retained. |
| Layout stability | FAIL | TO-F01 hidden root retains layout. Normal redistribution and paired bounds pass within stated never-scroll exception. |
| Accessibility | FAIL | TO-F01 visible/actionable hidden content; A3 unfiltered focus-guard anomalies also remain unverified. No physical AT. |
| Keyboard interaction | FAIL | TO-F01 Tab enters hidden actions in Chromium/Firefox. Ordinary settled paths pass in all3; WebKit hidden Tab differs. |
| Touch interaction | PASS | Chromium emulated390px touch open and Delta tap invoke one authored action, actual viewport checked; physical device unverified. |
| Responsive behavior | PASS |520/300/180/180.5/640, open resize320×400,390→320 touch,320×568 long200% text with usable menu. Scope excludes unsupported one-control-smaller parents. |
| Integration | FAIL | TO-F02 shared Menu click propagation; nested Dialog/clipping/theme/scroll scopes work. |
| Theme compatibility | UNVERIFIED | Light/dark/material/forest and actual standard0.9/28px boundary viewed. Chromium forced-color UI viewed; WebKit CSS.supports=false means real color substitution not verified. |
| RTL | PASS | Vertical RTL dark and horizontal RTL200% boundary; actual logical arrows/open/Escape in `rtl-keyboard-results.json`. |
| SSR and hydration | PASS | Production HTML200 with overflow/extracted CSS; ready=true; real Archive activation count1 and trigger restoration; no captured hydration errors. |
| RSC compatibility | UNVERIFIED | Actual Flight content-type/reference captured. No direct server-authored Overflow boundary or standalone bundle validation executed in this component session. |
| Browser compatibility | FAIL | Chromium156/Firefox157/WebKit27.2 reproduce both defects; core smoke works. Real Safari/iOS not claimed. |

## Findings and handoff

- **TO-F01, medium/P2 — ToolbarOverflow ignores its native hidden prop and keeps actions visible/actionable.** Reproduction: load `harness-v2.html?width=300&hidden=1`; compare the hidden div, click Pin, and Tab from Before. Expected: no rendered region/control activation while hidden. Actual: flex region and callbacks persist. Evidence: `chromium-hidden.png`, `cross-browser-results.json`, `hidden-keyboard-results.json`. Consolidate with the parent's shared native-hidden-styling finding.
- **TO-F02, medium/P2 — Menu and ToolbarOverflow duplicate ancestor click callbacks for one menu-item activation.** Reproduction: open `events-v2.html`, activate Overflow item, then Bare Menu item, then Plain portal item. Expected: one item and one ancestor callback for each native event. Actual: library menu paths yield two ancestor callbacks, plain portal yields one. Evidence: `event-count-summary.png`, `event-controls-v2-results.json`, `events-v2.tsx`. Shared root cause unknown; consolidate one Menu+ToolbarOverflow issue.

Both findings are fully described in `findings.json`. No fixes were authorized/performed; independent
re-verification after fixes is pending and must reuse this inventory. Existing owner tests cover
distribution/priority, one accessible representation, authored action count, focused resize/removal
and vertical menu use. Missing regressions: native hidden presentation/actual input versus bare div,
and ancestor event multiplicity with native event identity and same-host portal control. The existing
action-count test would pass TO-F02 because the item handler itself fires once. Promote meaningful
requirements into the registry during the implementation phase; QA did not edit tests/registry.

Accessible exact references and revisions are in `source-access-control.json`. Raw external pages
and official screenshot under `source-local/` are **local-only, do not publish**. No baseline
candidate was generated; baseline human signoff is UNVERIFIED and no approval was submitted.
All owned browser contexts/commands were closed; shared services were left running. No Issues or
uploads were performed by this component reviewer.
