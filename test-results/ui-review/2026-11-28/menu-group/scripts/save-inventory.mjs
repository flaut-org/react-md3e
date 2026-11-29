import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url).pathname;
const now = new Date().toISOString();
const text = `# MenuGroup — UI Invariant Discovery v1

Saved mechanically: ${now}. Immutable initial inventory. Reviewer: independent menu-group QA session.
Task: original-user-request.md and orchestration/agent-brief.md; public MenuGroup only, with bounded parent integration.
Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Pre-existing untracked orchestration/issue-template files belong to others. This reviewer writes only menu-group diagnostics.
First library UI check: not yet performed. Official reference browsing is source consultation, not library UI observation.
Exposure: read required architecture/design docs including their descriptions of prior tests and unfolding measurements; no existing result, screenshot, trace, test outcome, implementation component or test body examined. Their verification claims do not establish correctness.

## Six discovery bases and accessible sources

| Basis | Access, expectation, limits |
|---|---|
| Official specification | Real Chromium 156 read exact https://m3.material.io/components/menus/overview, /specs (including expanded Menus–Common), /guidelines, /accessibility, HTTP 200 on 2026-11-29, living November 2025 Expressive update. Grouping bundles related actions; gap 2dp, group padding 2dp; optional label text in anatomy. Gaps on web and scrolling gaps are explicitly not official treatments. AndroidX Menu.kt/MenuTokens.kt at 33b3d2d28722bf91670634ab0e707192330de497 accessed HTTPS 200; baseline MenuTokens v0_210 does not prescribe current Expressive group-caption styling. Menu.kt has DropdownMenuGroup and 2dp group vertical padding. Wholesale reference files in source-local are local only. Figma not accessed; no parity claim. |
| Component purpose | Visually and semantically bundle related menu actions without making a new popup, action, selection owner, or focus stop. Caption must identify its group without obscuring commands. Derived from official grouping purpose and docs/components/menu.md. |
| Public contract | docs/components/menu.md and menu.types.ts: MenuGroup accepts native div props/ref except role, children and optional ReactNode label; visible label or aria-label/aria-labelledby names group. layout=grouped has direct group surfaces, fixed transparent 2px gap, 4px content padding, 8px inner/active outer16px corners. Documented web adaptation permits scrolling at small viewports. No render/as API or own controlled state/forms. Public export from root and /menu. |
| Spatial relationships | Caption precedes associated commands, items stay within their group's horizontal content area at rest, direct sibling groups align and do not overlap. Single group has both outer corners; first/last groups own outside corners. Group surfaces and caption travel with parent unfolding; caption glyph dimensions are compensated. Derivation uses anatomy and public unfolding contract, not current DOM. |
| Expected user interactions | Group/caption have no default action or roving-focus slot. Parent arrow navigation/typeahead crosses groups; pointer/touch command action occurs once, caption press alone does not select/dismiss; native event handlers still bubble conventionally. WAI-ARIA APG menubar/menu and menu-button patterns accessed via web, 2026-11-29. Native hidden and aria labeling follow ordinary HTML/ARIA semantics, with equivalent bare div controls. |
| General UI quality | WAI-ARIA 1.2 group role (W3C Recommendation 2023-06-06), https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute (living 2026-11-27), WCAG 2.2 reflow 1.4.10 and resize text1.4.4 accessed via web on2026-11-29. Preserve names, meaningful numeric0 content, readable contrast, no label/item overlap at320CSSpx and200% text; forced colors must not erase identification. No arbitrary minimum caption height. |

## Anatomy, ownership, input map and counterexamples

Anatomy: native-div-compatible semantic group; optional noninteractive caption; menu-item children. Parent Menu owns portal, focus, placement, unfolding and selection dispatch. Group owns label association and grouped-surface participation. Inputs: native attributes/ref/style/events and label/children, parent layout/variant, inherited theme/direction. States: label/no label/ARIA name; standard/grouped; visible/hidden; changed label/children; mounted/retained hidden via parent. No own disabled, reset, selection, error, animation or form model.
Journeys: open → identify related actions → navigate across caption/group boundaries → activate; repeat with changed content; narrow/RTL/readability; nested parent portal. Boundaries: meaningful label0; long localized/rich caption at200% text; native hidden; single group; constrained hidden ancestor; short viewport with scrolling.
Counterexamples accepted: scrolling may hide offscreen rows by design; rich ReactNode labels may wrap; consumer native tabIndex may intentionally focus a group; no label is valid when external ARIA name is supplied; empty/null/false ReactNodes need no visible caption; deliberate CSS overrides may alter defaults; parent expressive unfolding can overshoot within its documented bound. Group is not a form control, and arbitrary embedded actions are outside recommended menu content.

## Category coverage

| Category | IDs / rationale |
|---|---|
| geometry | MG-G1, MG-G2 |
| layout | MG-L1 |
| motion | MG-M1 bounded parent-motion integration only. No own state transition/animation contract. |
| visual | MG-V1 |
| state | MG-S1 native visible/hidden and content-update correspondence; own selection/reset N/A. |
| interaction | MG-I1 |
| integration | MG-X1 |

## Falsifiable invariants

Common measurement tolerance:0.5CSSpx for settled edges/gaps/padding (subpixel rounding atDPR1);1CSSpx for compensated caption glyph/box dimensions across actual native frames (font antialiasing/subpixel transforms). No tolerance for missing text, names, roles, events or native hidden behavior. Contrast uses4.5:1 for ordinary small text; exact Figma pixels unverified. Geometry tolerances are declared before observation.

- **MG-G1 / geometry, visual** — Direct two-group composition at rest, standard and vibrant light/dark, plus single-group control. Grouped sibling left/right edges agree within0.5px, measured surface gap2px±0.5, no opaque bridge across gap, 8px inner corners and16px active outer corners per public web contract; standard layout does not create distinct group surfaces. Exceptions: parent inactive corner morph outside this bounded root-only case, consumer style override. Explicit web contract + official grouping rationale. Verify actual rectangles/computed shapes and viewed screenshot/pixel region; no transform-only proof. Checklist: visual/layout/theme/RTL/integration.
- **MG-G2 / geometry / source conflict** — Grouped content padding. Measure actual group padding and equivalent item/caption insets; public docs promise4px, official Common table and AndroidX group vertical padding show2dp. Do not conflate item inset16 with group padding. Expected public4px±0.5; official conformance remains OPEN pending anatomy mapping/adaptation rationale. No silently chosen exception. Record both and investigate exact source support. Checklist: visual/integration; official numerical-conformance claim UNVERIFIED until resolved.
- **MG-L1 / layout, geometry** — Breakable long and rich captions, localized RTL, 320×640 and200% text, resize1024→320 with popup open and short320×240. Caption text must remain perceivable, not overlap first item or adjacent group, and not escape horizontal group/popup edges by>0.5px. Commands remain reachable by parent scrolling; wrapping/growth and documented scrolling allowed. Single unbreakable token fallback explored as hypothesis if not expressly promised. Derived purpose/WCAG reflow and resize; examine per-text Range rectangles, scroll/client sizes, screenshot and actual last command activation. Checklist: responsive/layout/accessibility/RTL.
- **MG-V1 / visual** — Default caption/group readable and distinct across light/dark, standard/vibrant, forced colors and a custom CSS-theme scope. Small-text contrast≥4.5:1 where resolved colors permit measurement; no caption/item occlusion or clipping, visible label unaffected by parent settled surface. Caption's exact typography/spacing has no independently prescribed token in consulted references: do not invent a number. Derived quality plus official standard/vibrant color roles; view useful images, computed colors/axe, native forced-color auto/none controls per engine. Checklist: visual/accessibility/theme/browser.
- **MG-S1 / state, accessibility** — String/rich/numeric0 labels; aria-label and aria-labelledby naming; changed label and unmount/remount; ordinary native hidden and equivalent barediv. Group role and accessible name correspond to the accepted naming input; meaningful0 renders/names as0; custom id/data/class/style/ref/events reach actual div. Default hidden removes visible layout/hit and AX exposure, matching barediv with same accepted prop. No own selection/forms/reset expected. Exceptions: intentionally empty/null/false label; CSS consumer overriding hidden excluded. Explicit ReactNode/native-div public API + HTML/ARIA semantics. Verify DOM+ariaSnapshot/computed rect/visibility, real pointer hit, ref and update logs, bare control; attribute presence alone inadequate. Checklist: functional/accessibility/integration.
- **MG-I1 / interaction** — Fresh pointer-first and keyboard-first pages, emulated touch. Nonfocusable default group/caption cannot trap or add a navigation stop; ArrowDown crosses the group boundary to next child command; caption press does not invoke a command or dismiss; command pointer/keyboard/touch activation once; native group handler bubbles once. Escape and actual Tab/ShiftTab exit sampled only as integration controls. Consumer tabIndex exception explicit. Derived grouping purpose and public parent-shared navigation. Need actual input/focus/event logs, not scripted click. Checklist: behavior/keyboard/touch/accessibility.
- **MG-M1 / motion, geometry** — One representative normal and reduced parent open/close pair, two direct groups and visible captions. Groups share parent progress/width/alignment; gap may scale with parent progress (2×scale), never reverse order/overlap. Group surface local travel is parent-coupled; allowed parent scale0.001–1.05, expressive overshoot allowed, no own lateral drift. Caption glyph/compensating wrapper height/width stays settled±1px when visible; document edge clipping during compressed parent reveal separately. Use shared recordMotion/analyzeSpatialConstraints on paired actual rectangles: sibling x/width agreement±0.5; gap range0–2.1px±0.5 (2×1.05), group rectangle within the parent envelope except inverse-compensated caption may extend during reveal; no caption-compensation-height exception from observed output. Require nontruncated paired≥3samples, max rAF gap≤50ms and actual normal intermediate poses; native video frames viewed; gaps/inadequate poses→UNVERIFIED. Reduced has no finite motion requirement, outcomes/relationships still apply. Checklist: motion/layout/integration. No velocity-preservation claim.
- **MG-X1 / integration** — Built Storybook plus public-built-package harness; constrained overflow-hidden/transformed ancestor and nested Dialog/Popover representative composition, custom CSS theme/RTL, productionNext/SSR/trueRSC evidence as available. Names/content and grouped relationships survive ordinary portal placement; native ref/props remain realDOM. No new group styling runtime or root client directive for static composition. Inspect production HTML/hydration console and emitted boundary; actual framework RSC required for purity claim, ordinary SSR/Node react-server alone insufficient. Native-div does not admit render/as polymorphism; related function-render matrix N/A. Checklist: integration/SSR/RSC/browser.

## Finite planned scenario matrix

1. Built Storybook grouped menu in Chromium: named groups, visuals, one cross-boundary navigation/action.
2. Public harness three engines: standard/grouped two groups+single control, visible/rich/ARIA/numeric0 names, ref/data/id/native event; visible→hidden comparison with barediv; fresh pointer and keyboard cross-boundary path.
3. Chromium boundary cluster: long breakable/localized caption,200% text,320wide/240short/resize while open, last item reachability; RTL+dark/vibrant custom theme. At least two independent boundary cases are numeric0 and hidden; long/enlarged provides additional exploration.
4. Three engines theme/forced-colors controls, representative axe/manual semantics; Chromium touch real tap. No exhaustive variant Cartesian product.
5. One normal/reduced Chromium native-motion open/close pair with group/caption actual rectangle utility; screenshot-free native recording, native-frame contact sheet viewed.
6. Bounded constrained/nested portal and productionNext SSR/hydration/RSC if accessible component evidence. No full parentMenu re-audit.

Open criteria: official2dp vs public4px padding; no exact caption token; unbreakable token fallback hypothesis; trueRSC depends on existing server-authored route evidence; WebKit forced-color/keyboard platform controls. Physicaltouch/AT/CI/baseline approval/Figma parity are not claimed.

## Amendments

None before first component observation. Later changes must append in report.md; this file is preserved.
`;
await writeFile(`${root}initial-inventory.md`, text);
await writeFile(`${root}report.md`, await readFile('docs/testing/ui-quality-report.template.md', 'utf8'));
await writeFile(`${root}discovery-order.json`, JSON.stringify({ component: 'MenuGroup', discoverySavedAt: now, firstUiCheckAt: null, inventoryVersion: 1 }, null, 2));
console.log(JSON.stringify({ discoverySavedAt: now, path: `${root}initial-inventory.md` }));
