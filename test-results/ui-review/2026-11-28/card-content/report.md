# UI QA report — CardContent

Original scope: independent catalog QA and backlog only, one agent per public component; CardContent is this audit owner. Worktree/contract and complete dated pre-test discovery are retained below. No component/test/baseline source or implementation documentation was modified. No Issues or baseline approvals were submitted.

Overall **UNVERIFIED** for complete native UA forced-color rendering in WebKit; the executed core CardContent contract has no confirmed or proposed product findings.

## UI Invariant Discovery — preserved initial version


Task / original requirements: Independent comprehensive catalog audit and backlog only. CardContent is the sole assigned public component; Card, CardMedia, CardActions and CardActionArea are integration contexts with separate auditors. No product/test/baseline changes or signoff.
Component purpose and public contract: padded, wrapping native div content block in a card; arbitrary consumer headings/body/controls; no installed typography, scroll area or interaction; native div props/ref; server compatible.
Commit/worktree: /Users/abriginets/react-md3e, main, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Untracked Issue Template is parent-owned. Other concurrent audit artifacts are excluded.
Reviewer: independent /root/qa_card_content session.
Initial inventory saved: 2026-11-29T00:28:37.353Z; immutable initial-inventory.md, version 1. First library UI check: NOT YET STARTED.
Prior exposure: original request, common execution brief, AGENTS.md, README, architecture, public exports/types, QA methodology/config/utilities and docs/components/card.md read. The design doc contains existing verification claims; these were encountered as prose, not accepted as evidence. No component implementation, component tests/outcomes, library screenshots/traces or rendered library UI examined. Official reference pages were read in a real browser only.

## Six discovery bases

| Basis | Accessed source, derived contract and uncertainty |
| --- | --- |
| Official specification | Live official cards specs/guidelines/accessibility at https://m3.material.io/components/cards/{specs,guidelines,accessibility}, HTTP 200 in actual Chromium on 2026-11-29T00:27:01–13Z; source-access-control.json records exact access. Specs Measurements: horizontal inset 16dp, text start-aligned; guidelines Anatomy/Container/Content blocks/Text/Actions: only container required, content-driven size, varied optional block order, consumer typography and independent controls. CSS px mapping is documented web adaptation. No version exposed. Official Figma was not accessed; no parity claim. Pinned AndroidX card tokens in design doc govern container color/elevation, not this part's padding; no numerical values borrowed from sibling components. |
| Component purpose | A reader should understand a single subject and reach consumer links/buttons. Text may grow/wrap with localization, width and enlargement; the wrapper must not reorder or hide it. |
| Public contract | docs/components/card.md Container and parts and Server/CSS; CardContentProps=ComponentPropsWithRef<'div'> and root + /card exports. 16px padding all sides, wrapping, native props/ref, static server component. Public contract takes precedence over a platform-specific maximum height from MD3 gestures section. |
| Spatial relationships | Content inset from card interior; media/content/actions follow consumer DOM order without overlap. Content height follows child flow; action area may surround content. Margin-bearing children legitimately add separation inside padding. |
| Expected interactions | CardContent has no default role/tab stop/activation. Descendant controls retain natural DOM order, pointer/keyboard/touch behavior; passed handlers/ref/attributes keep native meaning. Ordinary hidden should suppress rendered box like equivalent bare div. |
| General UI quality | HTML Living Standard hidden attribute https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute (updated 2026-11-27; web access 2026-11-29): hidden suppresses rendering and authors must preserve it. WCAG 2.2 Understanding Reflow https://www.w3.org/WAI/WCAG22/Understanding/reflow.html: preserve information/controls in 320 CSS px vertical layouts. Readable contrast is inherited from Card/theme; arbitrary authored colors remain consumer responsibility. |

## Anatomy, state, inputs, journeys

Owner tree: Card > optional CardMedia / CardContent > arbitrary headings, text, nested nodes and independent controls / optional CardActions. CardActionArea may wrap plain CardContent without nested independent controls. CardContent itself owns no state. Consumer changes children/native hidden/style/dir, and descendant state; parent owns any interaction/overlay motion. Inputs: native pointer/keyboard/emulated touch to descendants or supplied handlers. Successful journey: read text, follow child link or use child control, update content, maintain reading order. Cancellation/disabled/error/selection/reset belong to descendants or consumer, not this div. Native hidden, inert and tabIndex are supported attributes but no disabled form-control behavior is invented.

Legitimate counterexamples: optional/reordered blocks and content-only cards are valid; root need not install headings or fixed dimensions; consumer margins, explicit style overrides, fixed-size media/code/tables may overflow intentionally; content may be taller than viewport in normal page flow; hidden=until-found differs from hidden=true and is not falsely required to have zero box; native div onClick does not become keyboard button without consumer semantics; parent transform may move/scale the content, while an isolated static wrapper must not animate; no generic prohibition on expressive parent overshoot. Unsupported polymorphic component/render API is N/A, not missing feature by itself.

## Inventory and predeclared criteria

All geometry tolerances are 0.5 CSS px to absorb subpixel cross-engine rounding, not visual padding drift. Event counts and DOM/attribute outcomes are exact. Overflow allowance 1 CSS px accounts for scrollWidth/clientWidth integer rounding. Motion recordings require nontruncation, every rule at least 2 paired samples and maximum rAF gap <=100ms; gaps invalidate continuous evidence. No interpolation requirement for this static part, and no performance budget invented.

| ID / category | Scenario and expected falsifiable constraint | Source/type; exceptions | Method, evidence and decision criterion; checklist rows |
| --- | --- | --- | --- |
| CC-01 geometry | Plain content-only and media/content/actions cards, no consumer padding/border override: CardContent computed padding is 16px on all four sides; a marginless first child begins 16px from its inner left/top, subject only to parent border. | Explicit public docs; official horizontal measurement; none for ordinary case. Consumer authored padding overrides are valid. | Actual computed values + rects in all engines; viewed images. PASS only each tested applicable sample within 0.5px. Functional/visual/responsive/integration/browser. |
| CC-02 layout | 320px page, 176px constrained grid/flex and 200% text, English/German/Arabic/CJK and long URL/token: ordinary text remains within usable content width, height grows, no wrapper-imposed truncation/scroll area, ordering intact. Actions/media siblings do not overlap; only content-driven vertical shifts are allowed. | Explicit wrapping; derived readability/WCAG reflow. Explicit consumer nowrap/fixed-size image/table exceptions allowed; no impossible arbitrary width obligation. | Bounding boxes, scroll/client widths, range/client rects, resize/dynamic recordings and viewed images. FAIL if ordinary text clipped/hidden or actions cover content due to this wrapper; distinguish consumer CSS/native control. Layout/visual/responsive/RTL/integration. |
| CC-03 visual | Default content and arbitrary heading/body nested nodes inherit Card/theme color and consumer-selected font roles; wrapper must not forcibly restyle headings, obscure text or add unrelated surface/background. Ordinary light/dark/brand/RTL and forced colors stay readable. | Public docs explicit no typography; derived hierarchy/readability. Consumer colors/fonts remain consumer responsibility; forced-colors engine unsupported is a limit. | Compare neutral native control with same child styles and inherited colors; computed font/color plus actually viewed light/dark/RTL/enlarged images and axe. No Figma pixel claim. Visual/theme/accessibility/browser. |
| CC-04 state | Consumer children updates, empty content and hidden=true/false match accepted div semantics: ordinary hidden has no rendered box or accessible descendants; show restores children/ref identity. inert suppresses descendant interaction as native div. | Explicit native div props/ref + HTML Standard; derived semantic preservation. hidden=until-found allowed box, deliberate display override excluded. | Native sibling controls, DOM rect/visibility/accessibility tree, real input and console. Functional/behavior/accessibility/integration. |
| CC-05 interaction | Default wrapper has tag DIV, no role/tab stop/action; passed id/title/data/aria/lang/dir/className/style/ref target actual root. Supplied onClick gets one naturally bubbled event per child click. Descendant link/input/button native focus and activation preserved; wrappers do not hijack. | Explicit native props/ref; HTML native event/focus semantics. Consumer tabIndex/role/handlers may intentionally add semantics; WebKit native Tab policy compared to bare control. | Real mouse/keyboard and emulated touch, focus/event logs, bare native div controls; ref data marker. Keyboard/touch/functional/behavior/accessibility/browser. |
| CC-06 integration | Text before/after media, actions, nested wrappers, CardActionArea, scrolling/transformed/constrained parent and one nested overlay preserve consumer order, hit testing and content containment. | Official optional card content blocks + public composition; derived no accidental overlap. No audit of siblings' own variants or primary action semantics. | Actual paired rects, elementFromPoint and native descendant activation; one Popover/Dialog context only to assess content. Integration/layout/accessibility/browser. |
| CC-07 motion | CardContent owns no finite/continuous motion. During parent hover or dynamic content/resize it stays attached to its current containing card/area; its own CSS cannot create unrelated transforms, overshoot, cross-sibling overlap or delayed hidden content. | Derived static part purpose; motion category applicable only coupled geometry. Parent translation/scale/intentional overshoot permitted as shared travel; consumer dynamic text instant reflow valid. | recordMotion + analyzeSpatialConstraints for containment/content-actions nonoverlap on actual paired rects, normal/reduced; native video frames for visible intermediate context. No claim of parent spring trajectory; no interpolation expected from CardContent. Motion N/A for owned motion; layout/integration sampled scope. |
| CC-08 integration | Built root and /card exports work; SSR renders styled content/native props without client hooks; production Next /surfaces and streamed card contain CardContent in server HTML, stay readable with JS disabled and hydrate without mismatch. | Explicit package/architecture/RSC docs. Descendant controls may separately hydrate; no pure client event handler in RSC. | renderToStaticMarkup built native Node entry, react-server import/module graph, production fixture HTTP + JS-off browser + hydration console. SSR/RSC/integration/browser. |
| CC-09 accessibility | Padded wrapper adds no duplicate landmarks or name; caller's heading/list/link semantics and reading order survive; native hidden is absent from accessible presentation; fixture with valid consumer semantics has no attributable axe violations. | Native div contract + derived semantic preservation. Arbitrary invalid child content remains caller-owned. | axe all three engines and manual role/name/order/keyboard checks; no assistive technology conformance claim. Accessibility/keyboard/browser. |

## Seven category coverage

geometry CC-01/06; layout CC-02/06/07; motion CC-07 (owned animations N/A as static part); visual CC-03; state CC-04; interaction CC-05; integration CC-06/08/09. All seven considered.

## Finite scenario/environment matrix

1. Built Storybook Card example as context in Chromium/Firefox/WebKit; check ordinary CardContent anatomy, console and one viewed cross-engine image sheet.
2. Own immutable v1 harness from built public package: ordinary content-only + media/content/actions in all engines; root props/ref/native equivalent controls; empty and reordered/nested blocks.
3. Boundary A: 176px constrained flex/grid, long unbroken token/URL, German/Arabic/CJK, 200% text and viewport320; dynamic append/remove paragraphs and resize 1000->320->1000. Compare bare padded div.
4. Boundary B: hidden true->false->true and inert native equivalent controls; accepted root attributes/ref, one bubbled click per child activation; keyboard-first and pointer/touch activation as applicable. No custom keyboard composite model.
5. Light/dark + RTL/localized + custom brand; Chromium emulated forced colors with native support control; engine limitations recorded.
6. Normal/reduced paired spatial recordings of dynamic content/resize and static CardActionArea hover, plus one nested Dialog/Popover content integration; no duplicate parent trajectory audit. Native video reviewed when needed to understand intermediate states.
7. Axe + manual semantics and real pointer/keyboard in all engines; Chromium emulated touch with viewport meta + actual viewport assertion.
8. Built Node SSR/react-server import, production Next /surfaces js-off and hydrated inspection, /streaming server evidence. No production build or test-suite execution owned by this agent.
9. After discovery, inspect existing component tests for requirement omissions, not as oracle.

## Pre-test spatial contract

For untransformed card/content cases, content border box remains within card border box, marginless child stays inside content padded box, actions.y >= content.bottom and media.bottom <= content.y in that DOM order. Shared parent movement is allowed; no viewport containment requirement for naturally scrollable page content. For dynamic text, card/content height may jump/grow; action offset follows content bottom without overlap; no animation or monotonic interpolation promised. For parent overlay entry only paired Card/Content containment is audited; its travel/overshoot is owned by overlay auditor. Rules use tolerance0.5px, minSamples2, maxFrameGap100ms set above. Native video/actual images complement rectangles; no endpoint-only motion signoff.

## Open criteria and limits

No Figma access/parity, full screen-reader/physical touch/hardware keyboard or exhaustive browser OS coverage. Exact MD3 vertical padding comes from explicit package contract, since accessed official measurement prescribes only horizontal inset. Arbitrary consumer fixed-width descendants intentionally excluded from general reflow obligation; ordinary long plain text remains in scope. Scope remains static part, not all parent variants/transitions. Unexecuted rows remain UNVERIFIED.


## Inventory amendments

Initial file remains unchanged (SHA256 7b169f017d46d9b65fd0a9aa01817fd688462a47bbc4a5c2edddee2e09f9d5f2). First library UI check: 2026-11-29T00:31:56.427Z. Source-only official browser reading preceded initial discovery; initial saved at2026-11-29T00:28:37.353Z. After save the parent disclosed Card root/Surface issues; they were not transferred to CardContent. Our own native hidden tests confirm Content's padding-only wrapper preserves hidden.

| Revision/date-time | IDs | Discovery timing/trigger | Correction/source | Retained failure and rerun |
| --- | --- | --- | --- | --- |
| 2 / 2026-11-29T00:33:59.569Z | CC-02, CC-03, CC-07 | after first three-engine observation; before affected rerun: The native narrow comparison had a different inherited font/letter spacing and page font enlargement left Card content at 16px while native control became32px. Initial height-equality checks failed in all3. No overflow was observed. | Keep original failures. Use explicit identical consumer-selected typography on CardContent and native control (Roboto,sans-serif,letterSpacing0,lineHeight1.5,size16/32), assert both actual32px before judging enlarged layout; retain original0.5px/1px tolerances. Place grow trigger next to its scroll region so native video can observe content changes. Fresh immutable v2 module/HTML marker, not cached HMR. Source: Public native style forwarding; src/components/surface/surface.styles.ts after observation explains inherited bodyLarge; CardContent source has no font rules. The revised control removes parent typography as a confounder, rather than treating parent output as the oracle. | Three-engine narrow/actual32px reflow and images; Three-engine normal/reduced dynamic paired geometry/native video. fixture/control adequacy error, not a CardContent defect. |
| 3 / 2026-11-29T00:36:31.333Z | CC-08 | after direct Node mixed-barrel failure and before final judgment: Raw Node react-server mixed root/family imports failed on useEffect from client ripple dependency; pure CardContent module import/JSX succeeded. | Do not infer raw mixed-barrel Node react-server support from server-compatible component contract. Retain exact failure and successful pure-module control; judge actual RSC compiler/consumer separately. No product exception or threshold loosened. Source: https://react.dev/reference/rsc/use-client, React19.3 docs accessed2026-11-29, describes compatible bundler transformation of client boundaries. scripts/check-package.mjs134 documents raw Node client-reference limitation. Real production Next server-authored /surfaces imports root and emits expanded native CardContent in Flight; /streaming styled content available. | Native pure CardContent module react-server control; Actual production Next RSC request and server-expanded CardContent context. unsupported invocation; no CardContent defect demonstrated. |
| 4 / 2026-11-29T00:40:30.645Z | CC-04, CC-05 | after final-controls diagnostic asserted mouse click must focus uninert button in WebKit: final-controls.json WebKit enabledFocus=false produced a failed diagnostic predicate; native mouse click also did not focus the independent Continue button. | Preserve false original diagnostic predicate. Do not require universal pointer-induced focus from a native div/button contract. Reverify actual uninert events and programmatic keyboard focus against native sibling. Source: Initial inventory explicitly permits native WebKit focus policy exceptions and requires equivalent native controls. Equivalent bare div/button produced identical mouse-focus=false; both library/native accepted real mouse+Enter clicks and programmatic focus. | WebKit uninert library/native real pointer+keyboard events and programmatic focus. invalid mouse-focus oracle; native platform behavior, no CardContent defect. |

## Execution and invariant results

Browsers actually executed: Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOSarm64; Node26.13.1 / Playwright1.64.1. Firefox uses isolated CFFIXED_USER_HOME under /private/tmp per common environment control, without changing HOME or user data. Built public package imported through root; root/subpath identity separately checked under nativeNode. Own harnesses have viewport metadata; touch actual inner/clientWidth390 were asserted. Fresh immutable cc-v2 module and marker used after correcting fixture; originalv1 retained. Real timers/rAF, no clock fixture or motion CSS overrides.

Commands: asdf exec node read-sources.mjs (official sourceHTTP200); run-audit.mjs (all3,82diagnostic checks,6original typography control failures retained); amend-and-create-v2.mjs before rerun-v2.mjs (corrected narrow/actual32px checks and paired dynamic samples passall3); check-server.mjs (normalSSR/HTTP pass, rawNode mixed-barrel react-server attempt exit1 retained); pure-module react-server command and check-rsc-consumer.mjs (success); platform-controls.mjs (native keyboard/palette controls); final-controls.mjs (extra node identity/scroll-reachability, WebKit invalid mouse-focus predicate retained); verify-webkit-pointer-focus.mjs (equivalent native behavior + actual events pass); prepare-visuals.mjs/seek-supplement.mjs (native seeks + contact sheets). Scripts and raw outputs are in this directory. A one-off diagnostic aggregation CLI syntax error was corrected withPython; missing optionalPythonPIL was avoided using already-installedsharp. Neither changed UI evidence. No root tests/builds/formatters ran.

| Invariant/v1+amendments | Result | Expected vs observed / scope | Evidence |
| --- | --- | --- | --- |
| CC-01 | PASS | All four padding values16px; marginless first-child top/left inset16px all3. Actual Storybook3variants and own ordinary/native refs confirm. Consumer24px override accepted. | raw/results.json; images/chromium-storybook.png; cross-engine-contact.png |
| CC-02 | PASS | Original unequal typography/effective-size failure preserved. Revised equivalent fonts: normal heights704px in all3; actual32px heights2672px Chromium/WebKit,2720px Firefox, each identical to its native sibling.176pxcontentWidth176,320pxdocumentWidth320. Dynamic paragraphs1->7->1 and height113->449->113 all3; action reached by scrolling. | raw/v2-results.json; raw/final-controls.json; native dynamic/supplement contacts |
| CC-03 | UNVERIFIED | Ordinary/consumer-selected heading and body sizes preserved, inherit parent color, transparent own background. Light/dark/localized/actual32px views pass. Native WebKit UA forced palette cannot be established; explicit Card system colors readable. | images/cross-engine-contact.png; images/webkit-forced-colors.png; raw/platform-controls.json |
| CC-04 | PASS | Ordinary hidden produces zero box all3; show/hide retains the identical node, children restored. Inert focus/hit suppression matches native. Uninert real pointer/keyboard events and focus allowed; WebKit native pointer-focus exception separately established. | raw/results.json; raw/final-controls.json; raw/webkit-pointer-focus-control.json |
| CC-05 | PASS | ActualDIV no default role/tabindex; class/title/lang/description/data/style/ref preserved; root/subpath identity; child mouse/Enter/Space each bubbles once. Native keyboard paths, Option+Tab WebKit control and emulated390px touch input pass. | raw/results.json; raw/platform-controls.json; raw/webkit-pointer-focus-control.json; raw/server-results.json |
| CC-06 | PASS | DOM order retained media/content/actions and actions/content/media; nested native headings/list/link preserved. Dialog+Popover actual content action clicks succeed, paired Card/content contained normal/reduced all3. | raw/*/nested-layout.json; raw/final-controls.json; images/native-nested-contact.png; native-supplement-contact.png |
| CC-07 | PASS | No owned component animation/transform. Actual paired Card/content containment and action/content gap0 in dynamic normal/reduced resize/hover, nontruncated adequate recordings. Native video frames viewed including instantaneous expanded/collapsed poses and actual overlay poses. Parent motion design is outside scope. | raw/*/*layout.json; native-frame-index.json; native-supplement-index.json; native contact sheets |
| CC-08 | PASS | Built NodeSSR emits native styled-class div and native props. Node pure module under react-server succeeds. Actual Next Flight expands contentDIV; /surfaces JS-off and hydrated styles passall3, /streaming contains content. Mixed Node barrel fails expected unsupported invocation, preserved rather than claimed PASS. | raw/server-results.json; raw/pure-module-react-server.json; raw/rsc-consumer.json; images/chromium-production-nojs.png |
| CC-09 | UNVERIFIED | Axe all3 zero violations, manual heading/list/link/description ordering and hidden preservation verified. Full native UA high-contrast palette in WebKit and actual screen-reader session unverified. | raw/*-axe.json; raw/final-controls.json; raw/platform-controls.json |

Spatial evidence uses shared recordMotion and analyzeSpatialConstraints on actual paired bounding rectangles. Predeclared0.5px/min2/max100ms criteria unchanged. Every recorded relation had paired samples, nontruncated frames, monotonic timestamps and adequate cadence; no spatial violation. MaximumrAFgap42.3ms. Instant content reflow is legitimate; no owned interpolation is promised. Intermediate popover opacity/position is visible in native frames, but this audit does not approve that parent's trajectory or imply sub-frame certainty.

| Browser/motion/scenario | Frames | Paired samples per rule | MaxrAFgap | Truncated | Violations |
| --- | --- | --- | --- | --- | --- |
| chromium/no-preference/dynamic-layout | 43 | 43/43 | 41.2ms | false | 0 |
| chromium/no-preference/nested-layout | 42 | 42/30 | 18.7ms | false | 0 |
| chromium/no-preference/hover-layout | 89 | 89 | 20.0ms | false | 0 |
| chromium/reduce/dynamic-layout | 43 | 43/43 | 38.7ms | false | 0 |
| chromium/reduce/nested-layout | 46 | 46/31 | 17.7ms | false | 0 |
| chromium/reduce/hover-layout | 36 | 36 | 17.7ms | false | 0 |
| firefox/no-preference/dynamic-layout | 87 | 87/87 | 11.0ms | false | 0 |
| firefox/no-preference/nested-layout | 120 | 120/61 | 13.0ms | false | 0 |
| firefox/no-preference/hover-layout | 163 | 163 | 11.0ms | false | 0 |
| firefox/reduce/dynamic-layout | 88 | 88/88 | 11.0ms | false | 0 |
| firefox/reduce/nested-layout | 84 | 84/60 | 10.0ms | false | 0 |
| firefox/reduce/hover-layout | 66 | 66 | 10.0ms | false | 0 |
| webkit/no-preference/dynamic-layout | 44 | 44/44 | 27.0ms | false | 0 |
| webkit/no-preference/nested-layout | 100 | 100/35 | 27.0ms | false | 0 |
| webkit/no-preference/hover-layout | 95 | 95 | 30.0ms | false | 0 |
| webkit/reduce/dynamic-layout | 44 | 44/44 | 26.0ms | false | 0 |
| webkit/reduce/nested-layout | 45 | 45/31 | 33.0ms | false | 0 |
| webkit/reduce/hover-layout | 37 | 37 | 25.0ms | false | 0 |
| chromium/no-preference/v2-dynamic | 61 | 61/61 | 37.6ms | false | 0 |
| chromium/reduce/v2-dynamic | 61 | 61/61 | 42.3ms | false | 0 |
| firefox/no-preference/v2-dynamic | 122 | 122/122 | 12.0ms | false | 0 |
| firefox/reduce/v2-dynamic | 124 | 124/124 | 12.0ms | false | 0 |
| webkit/no-preference/v2-dynamic | 64 | 64/64 | 25.0ms | false | 0 |
| webkit/reduce/v2-dynamic | 64 | 64/64 | 18.0ms | false | 0 |

Images actually opened using available vision tooling (10):

- test-results/ui-review/2026-11-28/card-content/images/chromium-ordinary.png
- test-results/ui-review/2026-11-28/card-content/images/chromium-narrow.png
- test-results/ui-review/2026-11-28/card-content/images/webkit-forced-colors.png
- test-results/ui-review/2026-11-28/card-content/images/cross-engine-contact.png
- test-results/ui-review/2026-11-28/card-content/images/native-dynamic-contact.png
- test-results/ui-review/2026-11-28/card-content/images/native-nested-contact.png
- test-results/ui-review/2026-11-28/card-content/images/native-supplement-contact.png
- test-results/ui-review/2026-11-28/card-content/images/chromium-storybook.png
- test-results/ui-review/2026-11-28/card-content/images/chromium-production-nojs.png
- test-results/ui-review/2026-11-28/card-content/images/chromium-v2-narrow.png

Native frame sources/timestamps are indexed in native-frame-index.json and native-supplement-index.json;51native frames were actually inspected through labelled contact panels, not each opened separately. Initial sparse seeks missed some brief states; supplemental seeks show expanded Chromium/Firefox content at0.30–0.55s and normal WebKit nested popup at2.10–2.50s. This is seek coverage, not evidence of a component paint defect.

## Anomalies and investigation beyond assertions

- **A-01 / CC-02/03 — fixture typography mismatch (closed as control error).** Original library/native heights728/704 (Chromium+WebKit) and752/704(Firefox), and apparent enlargement728/2672 or752/2720, failed exact-control comparison despite no overflow. Competing explanations: wrapper imposed type, parent body style, font fallback, measurement. Inspected Content's padding-only styles and Surface's inherited body typography; revised both consumer roots to independently chosen identical font/fallback/spacing/line-height and actual16/32px. Equality and reflow pass unchanged0.5px/1px thresholds. Both failed attempts and new evidence retained. This is not an accepted product deviation.
- **A-02 / CC-08 — rawNode mixed-barrel react-server failure (unsupported invocation).** useEffect is absent from React's raw server condition but eagerly imported client ripple through the mixed root/card barrel. Competing explanations: Content client leak versus missing RSC client-reference bundler. React official use-client docs and package-check rationale establish compatible bundler boundary requirement; pure compiled Content module imports and creates div JSX underreact-server. Production Next server-authored root import and text/x-component expandeddiv evidence pass. No raw mixed-barrel Node RSC guarantee is invented.
- **A-03 / CC-05 — native WebKit keyboard focus policy (intended native behavior in this environment).** OrdinaryTab skips both library/native buttons after a link, Option+Tab reaches both; Enter/Space activation still works. Native control distinguishes wrapper interference. Firefox's Alt+Tab differs and is not required as a cross-platform shortcut.
- **A-04 / CC-03/09 — WebKit forced-color emulation capability (verification limit).** Media query matches but CSS.supports isfalse; native auto/none controls both retain authored colors, while Card's explicit media CSS yields readable black/white inherited byContent. Full UA palette remainsUNVERIFIED; no product defect or full forced-colors PASS is inferred.
- **A-05 / CC-04/05 — final diagnostic mouse-focus predicate invalid for WebKit (closed as native-control/oracle correction).** final-controls.json's enabledFocus=false makes its aggregatefalse. Equivalent native uninert button also does not receive mousefocus; both receive2actual mouse+Enter clicks and allow programmaticfocus. Original false record remains. Node identity, growth449/113px, semantic order and action hit/reachability independentlypass.
- **A-06 / CC-07 — sparse native seeks initially missed transient expanded/popup state (closed as sampling-selection artifact).** Native supplemental seeks show the missing visible states. Bounding records remained adequate; no component trajectory is inferred from cadence alone.

Beyond assertions I inspected typography hierarchy, inset consistency, CJK/Arabic wrapping, default inherited colors and native controls, focused input outline, action spacing, media joins, native intermediate clipping and all console/event/focus data. No additional unexplained CardContent appearance, geometry, semantic or event deviation was observed in the declared finite matrix. Browser console warnings/errors and pageerrors: zero in the main three-engine run.

## Component checklist

| Category | Status | Scope/evidence/limits |
| --- | --- | --- |
| Functional correctness | PASS | CC-01/04/05: default padding, accepted native props/ref, override style, empty content, hidden/inert and natural child event counts; raw/*-results.json; final-controls + WebKit native control. No owned form value/reset state. |
| Behavioral correctness | PASS | CC-04/05: hidden show/hide preserves DOM identity, uninert real activation; content growth/collapse; wrapper installs no focus/state behavior. Native macOS focus exceptions controlled. |
| Visual correctness | UNVERIFIED | CC-03 tested light/dark Material+forest, localized/enlarged three-engine contact and native frames viewed; explicit high-contrast inheritance observed. Full native WebKit forced palette unsupported; no Figma or baseline parity. |
| Motion correctness | NOT APPLICABLE | CC-07: CardContent owns no animation/transition. Normal/reduced coupled geometry was recorded and reviewed under Layout stability/Integration; no parent trajectory approval or interpolation claim. |
| Layout stability | PASS | CC-02/06/07: actual paired containment and zero content/actions gap in normal/reduced dynamic resize/hover/nested contexts all3; no truncation, no violations, max rAF gap42.3ms across retained runs. Actual native frame poses viewed; no sub-frame certainty. |
| Accessibility | UNVERIFIED | CC-09: all3 axe WCAG2/2.1A/AA scans zero violations; manual heading/list/link/description semantics, hidden and keyboard paths pass. Complete WebKit native forced-color rendering and screen-reader sessions remain unverified. |
| Keyboard interaction | PASS | CC-05: real Tab/Shift+Tab exit, Enter/Space, wrapper not a tab stop; WebKit Tab skip + Option+Tab matches bare native control. Same uninert keyboard activation and programmatic focus confirmed. |
| Touch interaction | PASS | CC-05: Chromium hasTouch/isMobile390x700 with viewport meta and actual inner/clientWidth390; native child tap/input editing + wrapper bubbling counts pass. Scope is emulated touch. |
| Responsive behavior | PASS | CC-01/02:1000->320->1000 resize;176px columns, English/German/Arabic/CJK long token, actual32px text; native equivalent controls exact heights per engine and document scrollWidth320. |
| Integration | PASS | CC-06/07: media/content/actions and reordered/nested blocks; primary area; constrained grid/scroll/transformed parent; Dialog+Popover containment all3 normal/reduced; expanded trailing action scrolled into view and actually clicked. Other owners not fully audited. |
| Theme compatibility | UNVERIFIED | CC-03: Material Storybook + forest light/dark inherited content colors and explicit forced-color Card system colors pass. Full UA forced-color substitution in WebKit unsupported; native control demonstrates limit. |
| RTL | PASS | CC-02/03: native dir/lang forwarding via SSR, Arabic and inherited start alignment,320px dark/enlarged images in all3; long content reflows with document width320. No directional composite keyboard contract. |
| SSR and hydration | PASS | CC-08: built Node SSR exact div/children/native props; root/subpath export identity; production Next /surfaces styled with JS off and JS on in all3, zero hydration console messages; /streaming HTML contains emitted card content. Passive component has no owned hydration. |
| RSC compatibility | PASS | CC-08: actual production Next server-authored root import returns text/x-component with expanded div CardContent; streamed HTML; pure compiled CardContent module succeeds under react-server. Raw mixed-barrel Node failure retained as unsupported invocation. |
| Browser compatibility | UNVERIFIED | Core finite matrix executed Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOSarm64. Platform keyboard differences controlled. Complete native WebKit forced-color palette cannot be verified here; other OS/browser versions outside claims. |

## Accessible references

Exact official metadata in source-access-control.json. Official live Card specs/guidelines/accessibility each renderedHTTP200 in realChromium; web-text shell alone was not treated as unavailability. Horizontal16dp comes from official measurements; vertical16px is explicit package adaptation. AndroidXCard.kt at89d9aa6a5b9fc6e4847002be42f3c6891b091c9e was directlyaccessed after initial discovery to corroborate optional content-column composition, not to invent a wrapper dimension. HTML Living Standard hidden, WCAG2.2Reflow and React19.3use-client sources were actually accessed and applied as recorded. No Figma reference was accessed.

All wholesale external source payloads under source-local/ are **localOnlyDoNotPublish**. Their exact URLs/revisions and sanitized metadata are publication-safe; no wholesale downloaded source is a finding attachment.

## Findings and handoff

findings.json is empty: no confirmed/proposed CardContent-specific actionable issue. Confirmed Card root/Surface issues remain with their independent owners; this wrapper did not reproduce the ordinary nativehidden failure. No fix or baseline candidate was authored, so independent fix re-verification and human baseline signoff are not applicable to this audit turn. Baseline image comparison/approval remainsUNVERIFIED and is not implied by inspected diagnostic images.

Reusable test/methodology gaps:

- Native comparison controls must match actual inherited typography, including fallback and letter spacing. Page font enlargement alone does not establish that a nested component is enlarged; assert the component computed size.
- Generic raw react-server Node imports of mixed client/server barrels are an invalid stand-in for an RSC-compatible bundler. Use pure-module controls and actual server-authored Flight evidence.
- A universal mouse-click-must-focus assertion is invalid for native buttons on macOS WebKit. Compare equivalent native semantics and actual events.
- Existing Card browser tests contain an inline-start padding check and broad parent integration; they omit all-side padding/child inset, CardContent native hidden/inert/ref identity, equivalent bare controls, unbroken/localized actual32px reflow and independent static-part cross-engine checks.
- Native-video timestamps vary across engines; sparse fixed seeks initially missed Chromium/Firefox expanded content and WebKit popup poses. Supplemental native seeks resolve the selected-frame coverage; no missing pose was silently inferred from cadence.

Remaining limits:

- WebKit27.2 on this host matches forced-colors media but CSS.supports(forced-color-adjust:auto) is false and native auto/none controls retain authored colors. Complete UA forced-color palette behavior is UNVERIFIED; explicit parent system-color CSS inheritance is observed.
- Physical touch devices, physical hardware keyboards and assistive-technology screen-reader sessions were not executed. Emulated Chromium touch and real browser keyboard events are the tested input scopes.
- No Figma reference was accessed and no Figma parity or baseline approval is claimed. No baseline comparisons or updates were run.
- No production tree-shaking/performance budget, every possible child/native attribute, arbitrary consumer CSS, other OS versions or exhaustive parent Card/overlay motion contract is claimed.
