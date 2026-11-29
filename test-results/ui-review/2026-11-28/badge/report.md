# Badge independent UI QA report — 2026-11-28

Task / original requirements: comprehensive catalog audit and backlog only. Badge was assigned to this independent component session; see `../orchestration/original-user-request.md` and `agent-brief.md`.

Component purpose and public contract: a passive notification dot or short count/status label, anchored to an icon or standalone. The public API promises numeric/grapheme formatting, native span props and refs, decorative semantics, themes, visibility springs and server compatibility.

Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`. Reviewer: `/root/qa_badge`. No component, test, baseline or implementation-document changes. **Overall FAIL:** one confirmed medium native-prop defect. Two separate observations retain UNVERIFIED limits.

## UI Invariant Discovery — completed before testing

The immutable [initial inventory](initial-inventory.md) was created at **2026-11-28T21:48:05.275Z**, before the first component UI check at **2026-11-28T21:51:25.411Z**. Its manually estimated header time is inaccurate; filesystem creation time is authoritative. No component UI, implementation source/styles, existing results or screenshots were examined before saving. Exposure limitation: the API/design document describes intended test coverage and server implementation; these claims were disclosed and did not establish correctness.

The initial inventory preserves the anatomy/state/input map, all invariant fields, planned scenarios, counterexamples, predeclared tolerances and evidence criteria. Discovery consulted every required basis:

| Basis | Accessible sources and expectations |
| --- | --- |
| Official specification | Exact MD3 Badge overview/specs/guidelines/accessibility pages rendered HTTP200 in Chromium before discovery. AndroidX BadgeTokens v0_103 at `009564af4f3f92df06e213711cb5327ceabc4e47` fetched directly. Sizes, roles, placement, four-character maximum and RTL guidance were available. No Figma claim. |
| Component purpose | Convey destination notifications/counts/status while retaining destination location and operation. |
| Public contract | `docs/components/badge.md`, public types and exports: formatting, span ownership, passive semantics, visibility and server contracts. |
| Spatial relationships | Icon size retained; small6/6 and large12/14 inward top-trailing overlaps; trailing growth and RTL. Consumer owns surrounding room and clipping. |
| Expected interactions | No indicator focus/action/input interception; native destination activation; application owns clearing and announcements. |
| General UI quality | WCAG2.5.3 label-in-name; HTML hidden semantics; readability, larger text, contrast, reduced motion and console integrity. |

| Invariant category | Original IDs |
| --- | --- |
| geometry | BD-01, BD-02 |
| layout | BD-04, BD-05 |
| motion | BD-05 |
| visual | BD-01, BD-03, BD-06 |
| state | BD-03, BD-04, BD-10 |
| interaction | BD-07, BD-08, BD-10 |
| integration | BD-02, BD-06, BD-08, BD-09, BD-11 |

No entire discovery category is inapplicable. Badge owns no form value, selection widget, overlay dismissal, arrow navigation, responsive breakpoints or polymorphic render API.

The pre-test motion contract allows scale overshoot inside a reserved160×128px cell. Anchor and neighbor remain fixed within0.5CSSpx; normal motion needs actual intermediate poses; reduced motion has no transition. Sampling criteria: at least4 paired samples, no truncation, maximum rAF gap50ms, real clock. The additional proposed half-anchor center relationship remains unresolved below; its failures have not been erased or accepted through a new tolerance.

### Amendments and diagnostic corrections

| Revision / timing | IDs | Reason and source | Preserved result / affected rerun |
| --- | --- | --- | --- |
| Metadata correction after save | all | Inventory header time was an estimate. | Original preserved; actual creation metadata above. |
| Fixturev2 after image inspection | BD-04/06 | v1 provided inadequate spacing between adjacent LTR/RTL groups and200% labels. Official guidance and the original inventory assign surrounding space to consumers. | v1 collisions retained; immutable harness-v2 with verified `badge-v2` marker adds room. Three-engine images were viewed again. No component style or criterion changed. |
| Hit-test correction after failure | BD-07 | Link navigation scrolled away before elementFromPoint. | All3 failed assertions retained. Followup-v4 scrolls the actual target into view and measures its viewport coordinates before hit testing. |
| Production diagnosticv3/v4 | BD-11 | No-JS streaming markup was attached in a pending React chunk; then duplicate button names made a locator ambiguous. | Both failed logs retained. v4 separates server attachment from JS visibility and scopes the live button by its Badge. |
| Open criterion after observation | BD-05 | A faint negative-scale exit excursion challenges the proposed center relationship and its allowance for overshoot. Official Badge guidance has no exact trajectory prescription. | Supplemental failures retained in final-controls.json. No numeric bound was relaxed. Association claim remains UNVERIFIED. |

## Execution and invariant results

Actual browsers: **Chromium156.0.8078.4, Firefox157.0 and WebKit27.2**, macOS arm64, Playwright1.64.1, pinned Node26.13.1/npm11.20.0. Firefox used the established isolated `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-badge` control; no launch failure occurred in this audit.

Built Storybook6106, immutable built-public-package consumer6206, production Next3100. Desktop1024×900; compact320×740; emulated touch360×780 with viewport meta and measured innerWidth/clientWidth360. Light/dark, material/forest/expressive brands, both motion schemes, LTR/RTL, normal/reduced motion and Chromium forced colors were exercised. Keyboard, mouse and emulated touch were real browser inputs.

Commands in this directory: `asdf exec node source-access.mjs`, `audit-v1.ts`, `followup-v2.mjs`, `followup-v3.mjs`, `followup-v4.mjs`, `final-controls.ts`, `native-video-review.mjs`; public Badge import under native Node `--conditions=react-server`. Authorized browser/network escalation was used. No global builds, formatters, suites or baseline operations. The v1 diagnostic has211 assertions:202 passes,6 native-hidden failures and3 offscreen hit-test failures corrected by follow-up. These counts describe assertions, not completeness or conformance.

| Invariant / version | Status | Observed behavior and evidence adequacy |
| --- | --- | --- |
| BD-01/v1 | PASS | Small6×6; large minimum16px dimensions,4px padding, full corners and labelSmall. Actual rectangles/styles and viewed images in all3. Arbitrary font/grapheme widths are not forced to34px. |
| BD-02/v1 | PASS | Wrapper24×24; small6/6 and large12/14 inward overlaps; fixed leading edge and trailing growth; RTL mirrors. Three-engine geometry and viewed v2 images. |
| BD-03/v1 | PASS | 33 cases per engine: inference/explicit small, numeric floor/zero/negative/nonfinite, max clamping/floor/nonfinite, trim, combining marks, ZWJ, Arabic, escaped text and invisibility. Independent expected table and actual text/state/opacity in raw-results-v1.json. |
| BD-04/v1 | PASS | Anchored wrapper retained across content/visibility/interruption;320px fixture has no document overflow. Larger text and standalone reflow viewed with sufficient space. Consumer clipping is an explicit exception. |
| BD-05/v1 | UNVERIFIED | All24 shared spatial records pass cell containment and anchor/neighbor stability with adequate sampling; actual intermediate poses and native frames exist. Half-anchor center criterion has the unresolved A-05 counterexample. Narrow interpolation/envelope checks PASS; complete motion signoff is UNVERIFIED. |
| BD-06/v1 | PASS | Resolved error/onError roles match all3 brands in light/dark; label contrast6.025–6.053:1. Chromium forced colors match Highlight/HighlightText with1px CanvasText outline. Images actually viewed. |
| BD-07/v1 | PASS | Native click/Enter/Space activate once each; disabled stays inactive; Tab skips indicator; IconButton/link activate; emulated taps activate once. Corrected onscreen hit test reaches destination button in all3 engines. |
| BD-08/v1 | FAIL | Native hidden root and slot stay rendered24×24 and16×16 while equivalent hidden plain spans have0 rectangles, all3 engines. Hidden=false, refs, classes, titles and data forwarding controls pass. BD-F01. |
| BD-09/v1 | UNVERIFIED | Nested Dialog→Popover Badge action, RTL/dark anchoring and constrained/scrolled/transformed offsets work. One WebKit observer warning reproduces only in integrated overlay opening; Badge attribution remains unsupported. A-04. |
| BD-10/v1 | PASS | Indicator aria-hidden=true, no live region/default focus stop, authored destination names/descriptions retained. Axe reports0 WCAG violations in each engine. No actual AT claim. |
| BD-11/v1 | PASS | /badges is styled before JS; hydrated refs, updated name/description and focus work;0 console errors and0 style elements. Stream Badge12 is in server markup and visible after JS. Public react-server import succeeds; inspected emitted Badge graph is server-compatible and uses static browser CSS. Full package validation was not rerun. |

### Spatial evidence and native-frame review

The24 visibility recordings contain1,242 frames, minimum38 paired samples per rule, maximum rAF gap32ms, monotonic timestamps and no truncation. Every normal-motion recording contains actual intermediate rectangles (13–37 distinct rounded widths); reduced-motion records have endpoint poses and0s transitions. Both directions, schemes and RTL were sampled; rapid retargeting plus count growth preserves the final consumer state. `*-motion.json` contains raw rectangles/opacities; raw-results-v1.json contains analyses.

Animation-enabled screenshot frames and contact sheets extracted from actual retained WebM videos were viewed. Video overview contacts are coarse samples and include ordinary navigation between scenarios; they do not establish continuous or sub-frame certainty. No cadence gap required fallback attribution. No velocity-preserving interruption or full Figma playback claim.

## Anomalies and investigation beyond assertions

**A-01 / BD-08 — confirmed defect BD-F01, medium/P2.** Both accepted hidden attributes remain visible, unlike bare span controls, in all3 engines. No consumer display override exists. Hidden=false makes all controls visible. Source and emitted CSS unconditionally set display:inline-flex; the anchored slot computes to flex through absolute-position blockification. Those author rules override the UA hidden rule. The public passive/native-span contract and HTML authoring guidance justify the expected behavior. The separate invisible prop hides only the indicator and does not replace native root/slot semantics. Native-hidden screenshots and raw DOM/style/rectangle evidence were viewed. No fix was performed; independent rerun is required after a fix.

**A-02 / BD-07 — diagnostic artifact, closed.** Initial hit tests ran after link navigation moved the target outside the viewport. Real activation counts still passed. Followup-v4 first scrolls the destination into view: badge point x96/y435.97 lies inside the900px viewport, pointer-events is none, and hit target is ltr-destination in all3. Original failures are retained. No expectation changed.

**A-03 / BD-04/06 — documented consumer boundary / fixture artifact, closed.** Actual viewed v1 images revealed adjacent label collisions that assertions missed. Labels were internally readable; available surrounding space was insufficient. The predeclared consumer-room exception and official usage guidance apply. Fresh v2 modules add surrounding room and were viewed in all3 engines. This closes the fixture artifact without establishing arbitrary constrained-parent correctness. The v1 forced-color image supports colors/outline only.

**A-04 / BD-09 — unconfirmed integration anomaly, routed to parent.** Main WebKit matrix emitted `ResizeObserver loop completed with undelivered notifications.` Bounded controls ran3 resize/activation cycles each: bare0 errors, Badge-only0, integrated recorder0, nested Dialog→Popover1. The repeat occurred during overlay2-open at2026-11-28T21:55:20.425Z. final-controls.json preserves phases and errors. Competing explanations: overlay positioning feedback, WebKit RO delivery or integrated fixture behavior. Badge action and geometry remained usable. Cause and impact are unknown; no Badge performance defect is asserted. Integration console claim stays UNVERIFIED. Next owner check: identical nested overlay with bare icon versus Badge. No recursive overlay audit was conducted.

**A-05 / BD-05 — unconfirmed motion/oracle anomaly.** Supplemental analysis of the original center relationship finds opposite-half exit excursions of0.744px Chromium,0.750px Firefox and0.746px WebKit against the predeclared0.5px tolerance. Violating poses have opacity0–0.006822. Raw rectangles/opacities and native images were inspected; there is no cell escape, sibling movement or hit interference. Competing explanations are permitted scale undershoot, an overrestrictive center oracle, or an undesirable faint exit flip. docs/motion.md permits spatial overshoot but explicitly says tokens alone do not justify geometry; official Badge guidance does not resolve this trajectory. CSS transform/color sources explain the mechanics, not aesthetic acceptance. No new tolerance or exception was fitted to output. Association remains UNVERIFIED; an independent design decision about the visible exit envelope and targeted larger-label native frames would resolve it. It is not reported as a confirmed product defect or separate actionable issue.

**A-06 / BD-11 — production diagnostic limitations, closed for narrow claims.** followup-v2 incorrectly demanded visible no-JS streaming content despite an attached pending React chunk. v3 then encountered two legitimately identical accessible button names. Logs retained; v4 scopes the live destination and separates attachment from JS visibility. Immediate clear opacity1 is a pre-exit sample, not an instant-hide failure; the viewed500ms-later screenshot shows the indicator cleared and destination focus retained.

## Component checklist

| Category | Status | Evidence / scope / limit |
| --- | --- | --- |
| Functional correctness | FAIL | Formatting passes; native hidden fails both spans/all3 engines, BD-F01. |
| Behavioral correctness | FAIL | Activation and rapid updates pass; accepted native-hidden behavior fails. |
| Visual correctness | FAIL | Viewed geometry/themes/RTL/larger text are correct with room; hidden content remains visible. No Figma or baseline approval. |
| Motion correctness | UNVERIFIED | Intermediate normal/reduced motion and cell envelope pass; A-05 criterion unresolved. |
| Layout stability | PASS | BD-02/04/05 paired anchor/neighbor geometry; intentional standalone resizing and consumer clipping excluded. |
| Accessibility | PASS | Decorative semantics, names/descriptions, focus and axe0 in all3. Actual AT remains unverified. |
| Keyboard interaction | PASS | Tab/Enter/Space, disabled behavior, focus retained. No Badge-owned arrow/dismissal contract. |
| Touch interaction | PASS | Chromium emulated native/IconButton taps, viewport360 verified. Physical touch unverified. |
| Responsive behavior | PASS |320/1024 resize,200% label text, standalone and reserved-space layouts. No breakpoint API. |
| Integration | FAIL | Native-prop composition BD-F01; nested/scrolled geometry narrow PASS; A-04 console claim UNVERIFIED. |
| Theme compatibility | PASS | Material/forest/expressive light/dark roles+contrast, both motion schemes, Chromium forced colors. |
| RTL | PASS | Logical anchoring/growth in all3, localized labels and nested dark composition viewed. Application owns phrasing/digits. |
| SSR and hydration | PASS | Production no-JS styled badges, hydrated updates/refs/focus and clean console. Stream attachment and JS visibility distinguished. |
| RSC compatibility | PASS | Public react-server import, real server route, CSS-free Node graph, no hooks/client directive in Badge. Whole package validation not rerun. |
| Browser compatibility | FAIL | Chromium156.0.8078.4 / Firefox157.0 / WebKit27.2 all reproduce BD-F01. Other recorded behavior passes its narrow scope. |

## Findings and handoff

**BD-F01 — Badge native hidden attributes do not hide the root or indicator (medium/P2, API inconsistency).** Render `<Badge hidden badgeContent={7}>{icon}</Badge>` and `slotProps={{badge:{hidden:true}}}` beside equivalent plain hidden spans without display overrides. Expected: root subtree or indicator respectively does not render. Actual: the Badge root24×24 and indicator16×16 remain visible while plain controls disappear. Evidence: chromium-native-hidden.png, firefox-native-hidden.png, webkit-native-hidden.png, raw-results-v1.json and harness-v1.tsx. Preserve native hidden CSS for both ownership scopes, with anchored/standalone and true→false controls. No fix or fix re-verification was authorized/performed.

Existing tests were reviewed only after discovery. Browser tests cover SSR, counts, focus, refs, colors/preferences, axe and Storybook. Formatting unit tests are meaningful. Missing regression coverage: native hidden semantics on both spans with bare controls; actual intermediate motion/spatial envelopes and interruption. Existing motion checks only inspect transition preference/duration. No Badge entry was found in the seed requirement registry; local stable BD IDs are provided for follow-up. Diagnostic methodology gaps: offscreen hit tests, insufficient consumer room at enlarged text, and a center criterion that may prohibit otherwise permitted scale undershoot.

Baseline candidates and human image/diff review: **UNVERIFIED**, none generated or approved. No Approve review or `/approve-ui-baselines` submitted. Figma parity, actual screen reader, physical mobile, benchmark, CI/Linux baseline comparison, whole-package validation and velocity-preserving retargeting remain outside claims. A-04/A-05 retain their verification limits. Fixes require independent reruns against the retained original contract plus justified amendments and exploration beyond the fix.

### Images actually opened using vision tooling

- chromium-native-hidden.png; firefox-native-hidden.png; webkit-native-hidden.png.
- chromium-geometry.png; chromium-themes.png; chromium-narrow-themes.png (initial fixture collisions retained).
- chromium-v2-geometry.png; firefox-v2-geometry.png; webkit-v2-geometry.png.
- chromium-v2-themes.png; firefox-v2-themes.png; webkit-v2-themes.png; chromium-v2-narrow.png.
- chromium-expressive-no-preference-exit-native-0.png; chromium-expressive-no-preference-exit-native-1.png; chromium-expressive-no-preference-enter-native-0.png; chromium-expressive-no-preference-enter-native-1.png.
- chromium-native-video-overview.png; firefox-native-video-overview.png; webkit-native-video-overview.png (actual WebM frames, times in native-video-review.json).
- chromium-forced-colors.png; chromium-nested-overlay.png; chromium-forest-themes-v2.png; chromium-expressive-themes-v2.png.
- storybook-counts.png; storybook-standalone.png; production-badges-hydrated.png.

### Accessible references

All exact MD3 pages rendered HTTP200 on2026-11-28, revision unavailable: [overview](https://m3.material.io/components/badges/overview), [specifications](https://m3.material.io/components/badges/specs), [guidelines](https://m3.material.io/components/badges/guidelines), [accessibility](https://m3.material.io/components/badges/accessibility). [AndroidX BadgeTokens](https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/BadgeTokens.kt), tokenv0_103 and pinned revision. [HTML hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), Living Standard2026-11-27; [WCAG label in name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html). Post-observation mechanics only: [CSS Transforms](https://drafts.csswg.org/css-transforms-1/#transform-function-lists), [CSS Color opacity](https://drafts.csswg.org/css-color-4/#transparency), editor drafts. Local full source extracts are not proposed public issue attachments.
