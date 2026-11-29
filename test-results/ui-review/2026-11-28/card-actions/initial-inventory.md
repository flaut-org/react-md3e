# CardActions independent UI QA — initial inventory v1

Task: original comprehensive catalog audit; this session owns public CardActions only. Audit/backlog, no fixes, test edits, baseline updates or signoff.
Contract: native div props/ref, 16px padding, trailing alignment, 8px wrapping gap; disableSpacing removes gap; server compatible. Independent child actions remain independent; this part adds no toolbar semantics or interaction ownership.
Worktree: /Users/abriginets/react-md3e; main; HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Observed untracked .github/ISSUE_TEMPLATE/ belongs to parent. Other component audits run concurrently.
Reviewer: /root/qa_card_actions independent session. Original request and orchestration/agent-brief.md read.
Initial inventory saved mechanically: 2026-11-29T00:38:51.634Z. First library UI check: not yet executed.
Exposure: read Card public design document including its unexamined verification summary claiming existing coverage; these claims are not an oracle. No implementation component/style code, existing tests/results/images/traces or library UI read yet. Official source pages viewed as reference consultation only.

## UI Invariant Discovery

| Basis | Source/access and expectations/gaps |
| --- | --- |
| Official specification | Real Chromium read exact M3 /components/cards/guidelines, /specs, /accessibility (200, metadata in source-access-control.json). Specs loaded on 6s retry; card horizontal padding 16dp. Optional action blocks may contain buttons, icons and selection controls; independent controls get Tab stops. Android developer Card page last updated 2026-11-10 read via web. Pinned AndroidX Filled/Elevated/OutlinedCardTokens at 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e fetched 200; they define Card surface states, no action-row layout. No Figma URL/node provided/accessed; no Figma parity claim. |
| Component purpose | Group supplemental actions for one subject without hiding content or imposing a widget model. Derived containment/reflow/DOM-order requirements protect completion of each independent action. |
| Public contract | docs/components/card.md Container and parts / Primary actions / Server sections at HEAD; CardActionsProps = ComponentPropsWithRef<'div'> & disableSpacing?:boolean; root/Card subpath export. The documented 16px/8px/trailing/wrap are web adaptation requirements, not forced AndroidX action-row metrics. |
| Spatial relationships | Action row in normal Card flow, padding interior around children; logical trailing aligned rows and gap. Children may wrap, grow Card height, scroll with a deliberately constrained ancestor, and move coupled with a moving parent. No self-owned transition. |
| Expected interactions | Standard independent native child controls keep their semantics, keyboard and pointer/touch action; wrapper is skipped unless consumer intentionally assigns tabIndex/role/handlers. Native div hidden/inert/ref/ARIA attributes must be meaningful. No form reset/value or composite arrow model on div. |
| General quality | WHATWG interaction.html#the-hidden-attribute (Living Standard 2026-11-27) read: hidden content is not rendered, generic display styling can defeat it and authors must take care. WCAG22 Recommendation 2024-12-12 #reflow/#resize-text/#focus-order/#keyboard are rationale for readable wrapping and ordered focus. CSS Flexbox ED 2026-05-08 alignment/wrapping consulted. WAI-ARIA1.2 toolbar does not apply by default. |

References (accessible exact URLs):
- https://m3.material.io/components/cards/guidelines (Actions; Responsive layout)
- https://m3.material.io/components/cards/specs (Measurements)
- https://m3.material.io/components/cards/accessibility (Keyboard; Focus; Semantics)
- https://developer.android.com/develop/ui/compose/components/card
- https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FilledCardTokens.kt (and ElevatedCardTokens.kt, OutlinedCardTokens.kt)
- https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute
- https://www.w3.org/TR/2024/REC-WCAG22-20241212/#reflow
- https://www.w3.org/TR/wai-aria-1.2/#toolbar
- https://drafts.csswg.org/css-flexbox/#propdef-justify-content

Anatomy/state/input map: CardActions is an optional static div row; consumer owns children/count/order/text, disableSpacing, visibility and DOM attributes. Child button/link/input own interaction/disabled/focus; Card is an optional normal-flow parent. Row changes on consumer prop/content/width/direction/theme changes. No open/close/selection state, self timer or own animation. Parent movement is integration, not CardActions-owned motion.
Journeys: scan card, Tab through every independent action, activate one exactly once, resize/relocalize without losing actions, toggle availability/hidden/actions, use row in scroll/hidden parents or nested dialog/popover, receive server HTML and streamed markup.
Counterexamples: wrapping onto multiple rows and increased parent height are legitimate; 16px padding can be intentionally overridden via accepted style/className; an intrinsically oversized nonwrapping child may exceed a consumer width so containment claims apply to breakable/fit-capable children; custom tabindex/role intentionally changes semantics; hidden='until-found' differs from hidden=true; hidden ancestors deliberately conceal descendants; native link Space retains scrolling; row need not be animated, sticky, or a toolbar. Official Card alignment can vary with layouts; library's default trailing contract applies unless consumer overrides.

| Discovery category | Invariants / applicability |
| --- | --- |
| geometry | CA-G01 default padding/gap/trailing alignment; CA-G02 disableSpacing |
| layout | CA-L01 wrapping and DOM order, enlarged/long/constrained text; CA-L02 dynamic growth/resize |
| motion | CA-M01 parent-coupled integration only; own finite transition NOT APPLICABLE (static layout part, no state transition promise) |
| visual | CA-V01 inherited theme/readability/focus integration; spacing visuals in G/L |
| state | CA-S01 meaningful hidden/inert/native props and consumer ownership; no controlled form state/reset contract |
| interaction | CA-I01 no imposed semantics/tabstop; CA-I02 child actions and native callbacks/ref |
| integration | CA-N01 parent/overlay/SSR/RSC/staticCSS; CA-M01; CA-L01 |

Predeclared tolerances: CSS geometry ±0.5 CSS px for 16/8/0 and same-row alignment/relative offsets (subpixel rounding only); containment/nonoverlap ±1px to tolerate borders/rounding, not clipping. No pixel baseline comparison or unsupported numeric color/motion duration promise. Motion recording real clock, >=12 paired samples, no truncation, maximum rAF gap 50ms; if gaps exceed this, native frames reviewed and motion sampling stays UNVERIFIED. Normal parent translation must have at least 3 distinct interior x poses; all row/child translations must remain coupled within ±0.5px. No assumption cadence alone proves interpolation.

Invariant entries (each scope concerns CardActions, not certification of other parts):

- CA-G01 / geometry + layout/visual / explicit docs/card.md row. Default row with fit-capable children, LTR/RTL, no CSS overrides: padding all sides 16px ±0.5; actual same-line adjacent border boxes separated 8px ±0.5; each row trailing edge 16px from row logical end ±0.5; no child overlap. Exception unequal heights do not require equal top/bottom padding to every child; wrapping rows may differ in count. Verify computed padding plus actual bounding rects and viewed images at 360/720 widths in three engines. FAIL for violated metrics; no adoption from output. Checklist visual/layout/responsive/theme/RTL.
- CA-G02 / geometry + state / explicit disableSpacing contract. Toggle disableSpacing false→true→false; actual same-line gaps 8→0→8px ±0.5, padding/alignment/DOM order unchanged. No requirement to remove consumer margins; fixture zero margins. Verify props, rects, rapid consumer toggle, images. Checklist functional/behavioral/layout.
- CA-L01 / layout + geometry/integration / explicit wrapping, derived WCAG reflow. At 220px parent / 320px viewport and 200% font in 300px parent with breakable long labels, actions reflow rather than overlap or clip, every text/target lies inside usable row/parent ±1px; DOM and ordinary focus order stay supplied order in LTR/RTL. Exceptions intrinsically nonwrapping children too wide, intentional consumer overflow. Include >2 actions mixed links/buttons, two rows, empty/one child. Verify rect/intersection/text overflow/hit tests/viewed images and actual tab. Checklist layout/responsive/RTL/accessibility.
- CA-L02 / layout + state / derived consumer ownership. Add/remove/reorder actions and resize 720→220→720; visible count/text/DOM order follow current props, parent grows enough to include rows and subsequent sentinel stays below, no stale blank action space beyond documented padding. No transition promise for reflow. Verify data-harness marker, DOM/rects, image before/after. Checklist functional/behavioral/layout/responsive.
- CA-S01 / state + interaction/integration / explicit ComponentPropsWithRef<'div'>, WHATWG hidden rationale. hidden=true must match bare native div hidden: no visible box/action tab/hit/AX exposure; hidden=false restores current children. inert disallows focus/activation like native inert; default styling must not accidentally make ordinary hidden content visible. Custom intentional display override excluded. Native id/title/data/ARIA/style/className and handlers forwarded, supplied refs resolve DIV. Compare bare native div equivalent props and actual behavior, not attribute presence alone. Checklist functional/behavioral/accessibility/integration.
- CA-I01 / interaction + state / explicit no toolbar, M3 accessibility. Default wrapper has no widget role/tabIndex installed, child independent controls keep button/link/input semantics and separate tabstops in source order. Pointer-first vs keyboard-first fresh contexts; Tab/Shift+Tab exit. Native WebKit platform tab preference controlled with bare children/Option+Tab where needed. No arrow navigation imposed. Verify ARIA snapshot, focus log, axe scope, actual keyboard. Checklist accessibility/keyboard/behavioral.
- CA-I02 / interaction + integration / native child contract + div native props. Mouse, keyboard Enter/Space on button and emulated touch activate only intended child once; wrapper native onClick sees normal one bubbling event without becoming an action itself; disabled child stays unavailable; native link Enter works. Row padding click only invokes explicitly supplied wrapper handler. No child-owned ripple/timing conformance claim. Verify event logs/focus/hit testing for native child controls and library Button integration; no test of unrelated component internals. Checklist functional/behavioral/keyboard/touch/integration.
- CA-V01 / visual + integration / derived inherited scope quality. Light/dark and standard/expressive themes, RTL and forced-color controls: row remains transparent/nonintrusive; labels readable, no unexplained clipping/overlap, focused child indicator remains discernible within available padding. Consumer owns arbitrary text contrast/style. Verify viewed images plus scoped axe; UA forced-colors support control before claim. No Figma parity. Checklist visual/theme/RTL/accessibility.
- CA-M01 / motion + geometry/integration / derived parent coupling. Consumer parent performs 120px translateX 600ms linear (fixture input only), normal and reduced-motion (consumer chooses immediate). Row and children have same translation, invariant relative offsets/gaps/padding; all stay inside parent envelope; no detached action surface. No CardActions own overshoot requirement. Parent may move 0..120px monotonic; no overshoot because this fixture explicitly defines linear. Native normal frames must show interior poses, reduced motion can be immediate. Use shared recordMotion/analyzeSpatialConstraints on paired rects, predeclared cadence, native recorded frames actually viewed. Checklist motion/layout/integration/theme.
- CA-N01 / integration / explicit server/staticCSS contract. Built public root/card export renders styled CardActions native div in SSR, browser hydration preserves children/props, server entry has no client directive/hook/runtime CSS insertion; RSC stream carries available actions. Verify production Next /surfaces and /streaming server HTML + JS-disabled browser, actual hydrated semantics/console, CSS-free node react-server import/render + own minimal stream if fixture missing actions. Production optimized bundle performance not inferred from Vite. Test constrained scroll/hidden and Dialog containing Popover with CardActions children as finite composition checks; no full parent audit. Checklist integration/SSR/RSC/browser.

## Planned scenarios before UI observation

1. Built Storybook Card story (discover story IDs after save): existing default layout/image inspection only, independent oracle above.
2. Own immutable built-package harness v1 in Chromium, Firefox isolated CFFIXED_USER_HOME, WebKit: 720 wide light and 360 dark; default/disableSpacing/empty/one/mixed actions, ref/native attributes/ARIA.
3. Boundary A: 220px parent in 320 viewport, five breakable labels; resize both directions, DOM reorder/remove/add; strict no-overlap, wrap count and sentinel geometry.
4. Boundary B: 200% font 300px parent, long localized breakable labels in RTL; inspect full strings, flow, hit testing and focus; separate from device scale.
5. Native hidden/inert vs bare div; actual hidden toggles and tab/hit/AX. Fresh keyboard-first and pointer-first pages and child disabled/form-like controls only as composition (CardActions has no form state/reset API).
6. Nested Dialog→Popover row; constrained scroll/overflow-hidden parent; child hit tests and activation; rapid 10 toggles/reorders.
7. Consumer parent movement real-clock normal/reduced, paired rectangle constraints/native video; no own static motion invented. Theme/forced colors images; scope UA controls.
8. Production server/hydration and streamed CardActions evidence, three engines named precisely. Physical touch, AT, Figma and canonical Linux baselines remain UNVERIFIED.

Open criteria: Figma absent; arbitrary consumer intrinsic unbreakable content containment intentionally not guaranteed. Motion and RSC methods need inspect available fixture after inventory; if not observable report UNVERIFIED. No seed registry ID confirmed for CardActions (rg CARD returned no match); local IDs retained, no registry/test edits.

## Execution and results

Not yet begun. All 15 checklist rows UNVERIFIED until individual evidence recorded in report.md. Initial inventory preserved; append any later criteria amendments with timing/source in report.md.
