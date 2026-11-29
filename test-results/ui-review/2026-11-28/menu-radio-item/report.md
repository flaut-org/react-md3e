# MenuRadioItem independent UI QA report

Overall **FAIL**: two confirmed defects: Firefox focus contrast and a shared text-layout boundary. One low-priority documentation proposal is separate from correctness failures. Audit/backlog only; no fixes, product tests, baselines, Issues or uploads were changed.

Task / original requirements: full catalog independent audit, one component per reviewer; original request and execution contract are in `../orchestration/original-user-request.md` and `agent-brief.md`. This review owns only MenuRadioItem. MenuRadioGroup, Menu, ThemeProvider, Dialog and submenu parts are integration hosts.
Component purpose / public contract: choose one setting in a MenuRadioGroup, expose checked/disabled semantics, show a non-color selection cue, and perform one cancellable activation. The item closes by default; `closeOnClick=false` retains the menu. Required string value, slots/supporting text/textValue, div attributes/ref and group-controlled ownership were exercised.
Worktree: `/Users/abriginets/react-md3e`, `main`, `7d51532e4ab8785c9ccca063079a47de7272f435`. Diagnostics only under this directory; concurrent reviewers' files were not edited.
Reviewer: `/root/qa_menu_radio_item` independent session.

## UI Invariant Discovery — complete before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), saved **2026-11-29T20:06:27.421Z**, SHA-256 `b1088d6fa8fb4bf7c92ddb3438b03750aaf8e61350e4dbbe4cea56eedd56c0ef`.
First library UI observation: **2026-11-29T20:09:22.554Z**, built Storybook Selection story. Mechanical timestamps: [discovery-timing.json](discovery-timing.json).
Prior exposure: required README/architecture/design docs contain implementation descriptions and verification claims, disclosed in the inventory. No sibling results, library screenshots, current assertions or implementation source were read before discovery. Official-source browser reading was reference consultation, before any library UI check.

All six discovery bases and all seven categories were consulted. The initial file records anatomy, ownership, user journeys, counterexamples, exceptions, evidence criteria, scenario matrix and numeric tolerances. Summary:

| Discovery basis | Sources and expectations / limitations |
| --- | --- |
| Official specification | Exact MD3 Menus specs/guidelines/accessibility pages rendered HTTP200 in Chromium, 2026-11-29T19:51:04–19:51:16Z. Optional slots, single selection, check/color/shape cues, disabled focusability, decorative icons and48dp targets. Living revision unspecified. WAI-ARIA APG Menu pattern establishes role/state/composite behavior. |
| Component purpose | One unambiguous current setting, available choices readable and actionable, unavailable choices discoverable. |
| Public contract | Built public menu types/exports and local `docs/components/menu.md` Public API/appearance/interaction sections at this HEAD. Web density and Tab-dismissal adaptations take precedence over different platform conventions. |
| Spatial relationships | Slot separation/containment, growing text, popup escape from clipped parent, unchanged glyph size while row centers unfold from anchor. |
| Expected interactions | Fresh pointer and keyboard entry, actual arrows/Home/End/typeahead/Enter/Space/Tab/Shift+Tab/Escape, cancellation, disabled, touch, persistence, rapid interruption. |
| General UI quality | Accessible names/descriptions/states, perceivable focus and selection, usable narrow/short/RTL/larger-text content, themes, console and hit testing. Post-observation focus amendment adds WCAG1.4.11's3:1 state-cue contrast criterion. |

| Invariant category | Applicable IDs |
| --- | --- |
| geometry | MRI-07, MRI-08 |
| layout | MRI-07, MRI-08, MRI-09 |
| motion | MRI-08 |
| visual | MRI-06, MRI-11 |
| state | MRI-01, MRI-03, MRI-04 |
| interaction | MRI-02, MRI-04, MRI-05, MRI-11 |
| integration | MRI-09, MRI-10 |

Native form/reset/fieldset checks, polymorphic render controls and continuous animation are **NOT APPLICABLE**: this item accepts div props/value within a menu group, no name/form/checked/defaultChecked API and no polymorphic render API. No native radio semantics were imposed on the menu row.

### Preserved amendments

| Revision / timing | IDs | Trigger, independent source/rationale and affected rerun |
| --- | --- | --- |
| [motion-preflight-v1.md](motion-preflight-v1.md), before motion | MRI-08 | Explicit fixed-top assumption added for no-collision bottom-start scene; preserved when later invalidated. |
| [amendments-v1.md](amendments-v1.md), after observation | MRI-03 | Initial inventory overclaimed group-value cancellation as a dismissal veto. Docs explicitly promise dismissal veto for item onClick; group change veto only clearly promises value cancellation. Raw failures retained. Current value preservation passes; documentation proposalMRI-F02 asks that interplay be made explicit. |
| Same amendment, after observation | MRI-02/05/09 | Immediate focus reads raced deferred typeahead;100/300ms visibility reads occurred before retained exit finished; rapid immediate aria reads raced React updates. Isolated synchronized reruns preserve all initial failures and verify state/focus and native completion, rather than weakening a duration limit. |
| Same amendment, before v2 motion | MRI-08 | Correct anchor is trigger edge, not unfolded popup top. Public4px offset and scale0–1.05 imply allowed paired gap0–4.2px. Fixed-top failure preserved; entry/exit rerun with shared actual-rectangle gap rules. No change to glyph, overshoot,50ms cadence or truncation criteria. |
| [focus-invariant-amendment-v3.md](focus-invariant-amendment-v3.md), after image review, before contrast measurement | MRI-11 | Firefox outline loss reproduced. Added WCAG1.4.11's3:1 criterion to the initial visible-focus rationale, allowing any sufficiently contrasting cue rather than requiring an outline. Cross-engine and keyboard-first controls rerun. |

## Execution and invariant results

Environment: macOS/Darwin arm64; Node26.13.1/npm11.20.0 through asdf. Actual browsers **Chromium156.0.8078.4, Firefox157.0, WebKit27.2**. Firefox used documented per-owner `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-menu-radio-item`; no real browser profile or HOME was changed.
Built Storybook6106, built-package Vite consumer6206, production Next3100. Harnesses import `@flaut-travel/react-md3e` public built output; immutable v1/v2 module names and actual DOM version markers prevent ignored-directory Vite caching. Viewports1000×800,320×560,500×320, touch390×640, production1100×900; actual touch CSS viewport390 verified. Light/dark, standard/vibrant, expressive/standard motion, normal/reduced, RTL,24px/32px label typography, overflow-hidden/transformed parent and nested Dialog/submenu were covered.

Commands were bounded `asdf exec node` executions of source-consult, audit-core-v1, audit-boundaries-v1, audit-motion-v1/v2, audit-completion-v2, audit-rapid-v3, focus-control-v1, focus-contrast-v3 and evidence-composition scripts. Browser/HTTP operations used authorized escalation. Every owned browser/context closed in finally blocks; all owned command sessions ended. No global builds, root suites, cleaners or baseline updates ran.

| Invariant | Status | Expected vs observed / evidence / scope and limits |
| --- | --- | --- |
| MRI-01 | PASS | Two independent groups maintain single values; Beta replaces Alpha, Yen retains independent state; reopen retains uncontrolled values; ARIA/check cue agree. All three engines, core-results-v1, viewed initial/selection/touch/RTL contacts. |
| MRI-02 | PASS | Pointer, isolated Space and emulated touch emit one click/change for a new value and default close; closeOnClick=false stays open. Completion-results-v2 and boundary synchronization controls. Touch is Chromium emulation, not hardware. |
| MRI-03 | PASS for explicit state/item contract | Fixed controlled value resists mutation, updating controlled value changes, item false/preventDefault vetoes both change and close; group veto retains value. Core-results-v1. Group-dismissal expectation corrected with documented distinction; proposalMRI-F02 does not assert a bug. |
| MRI-04 | PASS | Item/group-disabled rows expose disabled, are arrow-focusable and do not activate on actual keys/raw pointer click. Hidden item has no layout/AX/hit area, matching bare hidden div. Core/completion artifacts. |
| MRI-05 | PASS for navigation mechanics | Fresh pointer/keyboard paths, arrows/Home/End/custom textValue, Tab/Shift+Tab exit to adjacent inputs, Escape/final focus work. Early typeahead race and retained-DOM reads corrected. Separate focus presentation failsMRI-11. |
| MRI-06 | FAIL | Names contain primary label only, supporting description/ref correct, decorative slot/check semantics correct. Axe19 passes/0 violations per engine; incomplete color-contrast(3nodes) and label/name(2nodes) do not mean conformance. Manual name/description assertions pass. Visible focus presentation failsMRI-11. WebKit real forced-color substitution UNVERIFIED by native controls. |
| MRI-07 | PASS for declared layout/targets | Default Beta48px, fine density≥36px, coarse density≥48px; long24px labels/support grow, trailing slot stays separate. Scroll reaches final row with actual hit, oversize Beta remains keyboard activatable.320×560 and500×320 fit viewport after resize, all engines. Numeric text contrast not exhaustively audited. |
| MRI-08 | UNVERIFIED overall; scoped spatial passes | Corrected actual-rect rules show no violations. Expressive normal entry/exit passes all engines, reduced Firefox/WebKit passes. Chromium reduced-entry55ms and standard-entry53.3ms exceed initial50ms cadence; assertions fail for evidence adequacy. Native frames viewed, but missing rAF intervals are not repaired by video. |
| MRI-09 | PASS for declared integration actions | Clipped/transformed parent does not block hit, nested Dialog choice closes menu while dialog stays, RTL submenu radio choice closes tree, resize retains reachability. Rapid entry interrupted/reopened and subsequent item selection succeeds twice per engine with synchronized actual open state, rapid-results-v3. |
| MRI-10 | UNVERIFIED full server contract; browser hydration scope passed | Actual three engines consume built output with no recorded page errors; production Next /menus HTTP200, server trigger text present, hydrated uncontrolled radio chooses/reopens correctly, no hydration console messages. Specific radio items are authored in a client demo; no direct server-authored MenuRadioItem streaming/RSC proof was available. |
| MRI-11 | FAIL | Firefox after mouse-select Beta(closeOnClick=false) then Home: Alpha actually focused, unchecked, highlighted; :focus-visible false, no fallback attribute, outline-style:none. Only8% layer gives **1.150336:1** against adjacent menu. ArrowDown also lacks outline. Keyboard-firstFirefox has3px solid ring; mixed Chromium/WebKit rings are5.7634:1. focus-contrast-v3.json, focus-control-v1.json and viewed focus-comparison-v4.png. |

### Spatial/motion evidence and limits

Each v2 entry has43–93 paired popup/label/body samples,49–100 total frames; exits42–83 frames. No truncation, missing pairs or nonmonotonic timestamps. Settled popup height194px; expressive maximum203.699997px is the allowed1.05 ratio. Paired anchor gap is0–4.199997px; text/body natural dimensions remain within the predeclared1px bound. Horizontal geometry and page title/trigger stay fixed. Normal entry has5/9/5 distinct intermediate heights for Chromium/Firefox/WebKit, standardChromium6. Reduced runs have zero native finite animations and no interpolation requirement.

| Browser / mode | Entry maximum rAF gap | Exit maximum rAF gap | Spatial result |
| --- | --- | --- | --- |
| Chromium expressive normal |49.9ms|20.7ms|PASS sampled contract|
| Chromium expressive reduced |55ms|17.7ms|EntryUNVERIFIED, cadence failure|
| Chromium standard normal |53.3ms|21.4ms|EntryUNVERIFIED, cadence failure|
| Firefox expressive normal/reduced |30/28ms|18/13ms|PASS sampled contract|
| WebKit expressive normal/reduced |48/27ms|26/31ms|PASS sampled contract|

Native25fps videos and decoded frame crops were viewed for entry, overshoot/settling and exit in all modes. Contacts preserve original pixel scale; requested video times are labelled. Initial wide-time contacts missed some actual entry intervals; native-frame-scan-v3 located the interval by pink pixels and produced selected contacts, with raw frame/time provenance. This selection locates evidence and is not a correctness assertion. Early naturally sized glyphs overlap/fade while row centers compress; that was permitted before the run. No sub-frame guarantee, exact Google-video timing or Figma parity is claimed.

## Anomalies and investigation beyond assertions

**MRI-A01 → MRI-F01 confirmed defect, medium/P2.** The Firefox visual contact lacked the strong focus ring after pointer selection and Home, while the other engines displayed it. Competing explanations were stale screenshot/focus scheduling, intended pointer-only cue, browser heuristic and component styling. A fresh isolated rerun checked actual focus immediately and after250ms, compared keyboard-first input and real ArrowDown, and viewed both images. The missing ring persists in mixed input; its only authored cue is the8% layer. MRI-11's independently sourced contrast threshold was saved before measuring CSS alpha-composited contrast. Firefox cue1.15:1 fails3:1; Chromium/WebKit retain5.76:1 ring. Library CSS suppresses generic outline and only supplies a ring via :focus-visible or[data-focus-visible]; Firefox's mixed-modality heuristic stays false and no fallback is present. Exact upstream heuristic cause remains uncertain; demonstrated user-visible contrast failure does not. Fix and independent re-verification pending; no source edits allowed in this audit.

**MRI-A02 → MRI-F02 documentation proposal, low/P3.** Group false/preventDefault keeps Alpha checked but default radio dismissal occurs in all engines. Item onClick veto controls both. Initial inventory mistakenly treated both callback layers as an explicit dismissal promise; re-reading the public contract supports value cancellation but leaves the interplay unstated. No value corruption/activation defect is asserted. Clarify the contract and lock its intended interaction with closeOnClick in a regression. Parent notified for group-owner consolidation.

**MRI-A03 recorder synchronization / invalid premature oracles, closed with controls.** Core immediate typeahead read was followed by dependent keys before deferred focus completed. Boundary isVisible reads at40/100/300ms saw retained exit content after logical dismissal. Completion rapid checks immediately read aria before React update. Raw failures remain in core/boundary/completion JSON. Isolated typeahead and Space pass, completed Tab/Shift+Tab/touch/nested checks pass, and rapid-v3 waits on actual state and native entry then verifies activation after interruption. No retry or threshold change hid a defect.

**MRI-A04 fixed-top spatial oracle correction, closed with source-derived rerun.** V1 rules rejected a4px popup-top change. Public4px offset plus anchor-based scale makes that movement legitimate; anchor is trigger edge. V2 uses allowed paired0–4.2px gap and retains old recordings/assertions. Other bounds unchanged. Not a zero-overshoot exception fitted to output.

**MRI-A05 evidence inadequacy, unresolved limitation.** Chromium v2 reduced/standard entry gaps55/53.3ms exceed50ms. No spatial violation was sampled; inspected native frames look coherent, but those entry claims stayUNVERIFIED. No invented new tolerance or repeated run to erase missing evidence.

**MRI-A06 environment/tool artifacts.** WebKit forced-colors matches media but CSS.supports returnsfalse and native auto/none controls retain same authored colors; no UA-adjustment PASS. Native Tab preference skips bare native button in WebKit; adjacent input and Option+Tab controls distinguish platform behavior. First ffmpeg1011 native decode failed with “no decoder found for vp9”; retained script and report preserve failure. ffmpeg1013 with explicit libvpx-vp9 decoded the unmodified video. All external whole source text remains local-only.

Beyond assertions, reviewed images, names/descriptions, event order/counts, activeElement, hover/focus/selection, real hit tests, layout/slot rectangles, forced-color controls, console and native entry/exit frames. No other unexplained item-specific deviation remained after the bounded controls. This is not evidence for unexecuted modalities or full conformance.

## Component checklist

| Category | Status | Evidence / rationale / limits |
| --- | --- | --- |
| Functional correctness | PASS | MRI-01/02/03/04; explicit selection/cancellation/disabled contract, core+completion+touch. Native form/reset not applicable to API. |
| Behavioral correctness | FAIL | MRI-11 mixed pointer→keyboard focus presentation, despite correct selection/focus mechanics and rapid recovery. |
| Visual correctness | FAIL | Viewed state and native contacts; Firefox insufficient focus contrast, MRI-F01. No Figma parity claim. |
| Motion correctness | UNVERIFIED | MRI-08 scoped expressive passes, two Chromium entry cadence gaps; native videos actually viewed. |
| Layout stability | FAIL | MRI-07L confirms static text-column collapse; other sampled glyph/anchor relationships pass. MRI-08 gaps still prevent a complete intermediate guarantee. |
| Accessibility | FAIL | MRI-11; axe0 violations is narrower than manual finding; incomplete contrast/name checks and AT limits retained. |
| Keyboard interaction | FAIL | MRI-05 mechanics pass; Firefox mixed-input focus cue fails. |
| Touch interaction | PASS | Chromium real emulated tap, one change/dismiss,390px viewport and coarse48px target; physical devices unverified. |
| Responsive behavior | FAIL | Original MRI-07/09 scenes pass; lead-informed MRI-07L at320px/default width/200% typography/long shortcut fails in Chromium. Finite scenarios only. |
| Integration | PASS | Built consumer, clipping parent, nested dialog/submenu, selection after rapid interruption; other component audits not claimed. |
| Theme compatibility | FAIL | Light-theme Firefox focus failsMRI-11; light/dark/vibrant selection/labels otherwise viewed. WebKit real forced colors unverified. |
| RTL | PASS | Actual RTL labels/slots and ArrowLeft submenu selection all engines; finite content coverage. |
| SSR and hydration | UNVERIFIED | Production client-authored radio hydration interaction passed without console errors; dedicated server-authored item SSR not exercised. |
| RSC compatibility | UNVERIFIED | No direct server-authored item/streaming test in available route; did not treat bare Node react-server import as RSC oracle. |
| Browser compatibility | FAIL | Actual Chromium/Firefox/WebKit; FirefoxMRI-F01. No real iOS/Windows/Linux claim. |

## Findings and handoff

1. **MRI-F01, medium/P2, confirmed accessibility:** Firefox leaves menu radio keyboard focus with insufficient contrast after pointer use. Reproduction: `harness-v2.html?control=live&stay=1`; click Choose sorting, click Beta, press Home, then ArrowDown. Expected focus cue≥3:1 or unmodified UA cue. Actual outline absent, authored layer1.15:1. [Viewed comparison](images/focus-comparison-v4.png), [raw cross-engine contrast](focus-contrast-v3.json), [fresh input controls](focus-control-v1.json). Suggested fix: reliable keyboard-modality focus presentation in supported engines. Must preserve pointer states, disabled rules, selected cue, dark/vibrant and forced colors. Reverify same contract independently after fix.
2. **MRI-F02, low/P3, proposal improvement:** clarify value-change veto versus radio default dismissal. [Raw modes](core-results-v1.json), preserved source analysis/amendment. State behavior is demonstrated; no defect claim. Consolidate with MenuRadioGroup owner.

Existing-test audit: `src/components/menu/tests/menu.browser.spec.ts` and `menu.types.tsx` were read after discovery. Existing tests cover keyboard-first commands, state persistence, cancellation, basic density/RTL and paused/lengthened motion. They do not assert mixed pointer→keyboard focus contrast on a radio item in Firefox;3px outline-width alone does not establish painted outline-style or contrast. Existing motion token/seek checks do not establish real-clock paired intermediate geometry/cadence. No Menu registry IDs were found; local MRI IDs are used. Recommend a requirement-backed cross-browser mixed-input regression, group-veto/closeOnClick contract coverage, and natural-clock radio-body geometry checks. No tests were modified or run as an oracle.

Images actually opened using view_image: the exact32 paths are enumerated in [summary.json](summary.json), `imagesViewed`; they include the three engine visual contacts, keyboard/pointer Firefox control images, focus-comparison-v4, all seven selected native-entry contacts, all seven native-exit contacts, Storybook, touch, Dialog and production Next screenshots. `contact-provenance.json`, `native-frame-scan-v3.json` and `native-exit-provenance-v4.json` identify underlying crop/frame paths. Image creation alone was not counted as viewing.

Accessible references: exact official MD3 Menus specs/guidelines/accessibility URLs above; WAI APG https://www.w3.org/WAI/ARIA/apg/patterns/menubar/; WCAG2.2 Recommendation2024-12-12 https://www.w3.org/TR/WCAG22/#non-text-contrast and official Understanding pages for1.4.11/2.4.7. Local README/AGENTS/architecture/menu/motion docs, public dist types and QA workflow/template/config/utilities were read. Sanitized [source-access-control.json](source-access-control.json) is public-safe. Whole official rendered source payloads under **source-local/** are localOnlyDoNotPublish. Figma was not inspected; AndroidX revision is recorded by design docs but was not independently downloaded for this item audit.

No baseline candidates generated; human baseline image/diff review and approval **UNVERIFIED / no signoff requested or supplied**. Unexecuted physical AT/touch, direct RSC/streaming, full text contrast palette sweep, WebKit real UA forced-colors substitution and the two cadence-limited entry guarantees remainUNVERIFIED. This report is a finding handoff, not merge/release approval.


## Post-report bounded shared-layout follow-up

The parent relayed a shared-layout lead after the original report. Exposure was recorded **before** the new UI scene in [layout-lead-amendment-v4.md](layout-lead-amendment-v4.md), adding MRI-07L to geometry/layout/visual categories. This was lead-informed, not blind discovery; no sibling report/image/results file was read. The original report/findings/summary are preserved as *-pre-layout-v1 files. Original tests with24px labels and short⌘2 did not cover this scene.

**MRI-07L FAIL / MRI-F03 confirmed visual defect, medium/P2.** One bounded Chromium320×560 default-width composition was compared across normal/large typography and short/long shortcut controls. No Menu/item/slot width, height, overflow or flex styles were overridden. Supported200% typography is label28/40 and supporting24/32, with20px check/leading and ordinary text Ctrl+Shift+Alt+N.

| Control | Primary/support width | First row height | Result |
| --- | --- | --- | --- |
| Normal / short⌘N |109.25px|52px|PASS|
| Normal / Ctrl+Shift+Alt+N |91.875px|88px|PASS|
| Large / short⌘N |149.65625px|160px|PASS|
| Large / Ctrl+Shift+Alt+N |**0px**|**1176px**|FAIL|

In the failing scene popup280px/row272px, primary height520px and support height640px form a one-character column. Checkmark and shortcut centers are below the initial popup viewport. Raw computed styles show flexible min-width0 content versus nonshrinking trailing206.625px; the slot budget exceeds available width. AX labels and actual keyboard selection remain correct, discriminating visual layout from state failure. A fresh immutable MRI-layout-v4 control with explicitly void callback reproduced identical geometry; first MRI-layout-v3 results were retained.

Both [v4 viewed contact](images/layout-controls-contact-v4.png) and [v5 viewed confirmation](images/layout-controls-contact-v5.png) were actually opened with vision tooling. Raw [layout-boundary-results-v5.json](layout-boundary-results-v5.json) includes controls, computed styles, actual320px viewport, AX and selected-value event. Source is public growing-content/slots/default-size contract; WCAG1.4.4 was consulted for resize rationale, but this does not claim a complete native-browser-zoom conformance audit. Large/long zero label width is not a permitted wrapping exception. No fix was made. Parent will merge the independently evidenced shared renderer mechanism with other affected owners.

Checklist amendment: Layout stability and Responsive behavior become **FAIL**; Visual/Theme/Accessibility/Browser rows already FAIL fromMRI-F01 and also carry this layout finding's impact where applicable. Original explicit selection/disabled/cancellation and other host-integration scopes remain as recorded. Motion cadence and server/RSC limits remain unchanged. Overall FAIL, **2confirmed findings +1proposal**;32images actually viewed. New scene was Chromium-only and is not extrapolated to Firefox/WebKit. All follow-up browsers and commands closed.
