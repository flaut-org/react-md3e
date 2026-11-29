# Shape — independent initial UI invariant inventory

Version 1; saved 2026-11-28T21:25:30Z, before first browser/UI observation. Reviewer: independent `/root/qa_shape`. Scope: public Shape only. Original request and execution contract: `../orchestration/original-user-request.md` and `agent-brief.md`. HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`; unrelated `.github/ISSUE_TEMPLATE/` untracked. Own directory only; no implementation/test/baseline changes.

The report template was copied to `report.md` before testing. No component implementation, existing tests/results, screenshot or trace inspected. Exposure limitation: the required `docs/components/shape.md` contains implementer architecture/verification claims; these were encountered while reading the public API and provenance. Their claimed test success is NOT an oracle. This is independently derived contract discovery with that exposure, not a claim of completely blind discovery.

## Six discovery bases and sources

| Basis | Accessed source, expectation and gap |
|---|---|
| Official specification | Android Developers MaterialShapes reference, accessed 2026-11-28, https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes, catalog names and rounded-square identity. Versioned geometry reference: AndroidX commit `89d9aa6a5b9fc6e4847002be42f3c6891b091c9e`, MaterialShapes.kt. Exact independent geometry comparison requires accessible source/export, not current library snapshots. M3 overview https://m3.material.io/styles/shape/overview-principles and morph https://m3.material.io/styles/shape/shape-morph return JavaScript-only content to web extraction. Figma unavailable/unrequested; no parity claim. CSS Shapes draft 2026-11-16 https://drafts.csswg.org/css-shapes-1/#interpolation-of-basic-shapes supports compatible polygon interpolation, not a requirement for a particular spring. |
| Component purpose | Decorative silhouettes, masked imagery, meaningful illustration wrapper; no essential text or interactive child obligations. A selected catalog silhouette should remain visible, contained and recognizably distinct. Source: Shape public documentation, README architecture, original request. |
| Public contract | `shape.types.ts`, public index/catalog and docs read at audit HEAD. 35 variants; default cookie9Sided, medium 80px, primaryContainer; sizes 40/80/120; native div props/ref except role/color; named wrapper role img, decorative aria-hidden default; exact static mask opt-out; morph true retargets in place; reduced motion disables transition; custom sizing; direct image full crop/SVG 40%; theme/RTL/forced colors; server compatibility. |
| Spatial relationships | Equal dimensions preserve proportions; custom nonsquare boxes deliberately distort. Direct image is coupled to box edges and clipped by its contour. Morph changes contour, not wrapper/sibling position. Constrained parent may intentionally clip Shape; no overlay escape obligation. |
| Expected user interactions | Shape has no intrinsic selection/keyboard navigation; consumer changes variant and native handlers must forward. Surrounding native buttons retain focus after morph. Repeated/rapid retargets must settle to latest prop; static opt-out immediate. Default decorations should not become tab stops. |
| General UI quality | WCAG 2.2 (2024-12-12) https://www.w3.org/TR/WCAG22/#non-text-content: decorative versus meaningful imagery naming. HTML Living Standard (2026-11-27) https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute: ordinary hidden semantics; compare accepted hidden prop with bare div. No generic text contrast obligation on purely decorative fill; non-text illustration visibility and foreground are still reviewed. |

## Anatomy, state, input map and counterexamples

Anatomy: one semantic wrapper with colored silhouette, optional direct noninteractive img/SVG; surrounding consumer control and sibling content are separate. Consumer owns variant/size/morph/color and lifecycle. Shape owns role/decorative semantics and CSS contour transition. Inputs: prop change, pointer click handler on div (native forwarding only), keyboard activation of external control, touch of external control, resize, media/theme/direction changes. No form value, validation, loading, cancellation, popup ownership or required interaction state.

Journeys: decorative catalog browse; named masked illustration; external toggle circle→heart and rapid variants→final flower; reduced-motion/static opt-out; resizing inside clipped/scrolling parent; named Shape within nested overlay; native hidden/ref/style use. Boundaries: 24px custom shape with oversized image and 160×80 deliberate distortion; 96px hidden/scrolling parent; compact 320px viewport/large text; 35 catalog endpoints; non-Latin label/RTL; rapid retargeting.

Counterexamples explicitly allowed: Shape may crop text/child content; docs prohibit essential text/interactive child use. A 120px Shape may overflow an intentionally 96px parent unless consumer constrains it. A nonsquare override may distort; not a defect. Spring contour interpolation may overshoot endpoint geometry; do NOT globally demand monotonic contour points. Clipping can remove corners and has nonrectangular hit regions. Consumer style can intentionally override defaults. Remount need not animate. Explicit `aria-hidden` may override intended exposure and is assessed with docs/types rather than presuming every combination meaningful.

## Predeclared tolerances and evidence

DOM sizes/relative alignment: ±0.5 CSS px (subpixel serialization); fixed morph wrapper/sibling coordinates ±0.5 CSS px from pre-action geometry in unchanged viewport. Native image edges paired to root: ±0.5px. Native hidden: no rendered rect and no hit target, compared with bare hidden div under identical CSS except component styles. Visual silhouette review: no unexplained blank fill, child paint beyond silhouette, missing lobes or prominent discontinuity; no invented Figma pixel metric. Exact AndroidX curve parity remains UNVERIFIED without independent reference raster. Normal motion must show at least one actual intermediate contour pose different from BOTH endpoints in native screenshot/frames; sampled computed clip values only supplement this. Shared rAF spatial utility max gap 50ms (3 frames at nominal 60Hz), min 6 paired samples, nontruncated. Gaps require native video review; do not infer all-frame correctness. Screenshots use animations allow for motion. No clock mocking or CSS animation slowing. Root stays fixed; contour expressive overshoot permitted inside the painted/clipped surface envelope. No page edge or overlay anchor is owned by Shape.

## Seven-category inventory

| Category | IDs |
|---|---|
| geometry | SH-G1, SH-G2 |
| layout | SH-L1 |
| motion | SH-M1, SH-M2 |
| visual | SH-V1, SH-V2 |
| state | SH-S1 |
| interaction | SH-I1, SH-I2 |
| integration | SH-N1, SH-N2 |

All categories apply. No need to invent controls or popup motion for the component.

### SH-G1 — geometry; related visual/state

Scenario: all 35 variants, default and 3 sizes, morph/static endpoint at 1000×900; default theme. Expect default cookie9Sided, medium 80×80; small 40, large 120; finite visible box, distinct visible catalog contours and rounded-square rather than unrounded Surface square. Explicit docs/catalog and Android reference; user can select intended decorative shape. Exceptions: custom style can override dimensions and nonsquare shapes may distort. Verify DOM/API catalog plus viewed catalog contact sheet and representative endpoint masks; ±0.5px. Full independent curve fidelity remains open if source extraction unavailable. Rows: functional, visual, browser.

### SH-G2 — geometry; related integration/layout

Scenario: direct oversized image and SVG in 120px Shape; 24px/160×80 custom cases. Expect image border box covers root, object fit cover, masked content does not paint outside contour; SVG occupies 40% each dimension and paired foreground. Explicit web contract; clipping visual content is core purpose. Exception: arbitrary nested wrappers/consumer CSS outside direct-child contract. Verify paired actual rects, computed fit and viewed screenshots; ±0.5px. Rows: functional, visual, layout, integration.

### SH-L1 — layout; related geometry/integration

Scenario: in-place variant change, hidden/scroll/transform constrained parent, 320px/1000px resize and 200% text. Expect variant change alone never changes root box or surrounding sibling geometry; custom responsive dimensions track parent without geometry callbacks. Parent clipping/scrolling allowed by consumer. Source derived from decorative layout role and explicit percentage-scaling contract; protects unrelated content. Verify shared `recordMotion`/`analyzeSpatialConstraints` paired actual rectangles and resize images. ±0.5px. Rows layout, responsive, integration.

### SH-M1 — motion; related geometry/visual

Scenario: mounted morph=true circle→heart, then rapid retarget to flower under normal motion, all engines. Expect actual intermediate contour rather than instantaneous discrete swap, ending at latest variant, child crop maintained, wrapper and sibling remain fixed. Expressive contour overshoot permitted; root translation/scale is not a variant transition. No monotonic vertex restriction. Explicit morph contract/CSS interpolation, derived fixed layout rationale. Verify real-clock native screenshots/video + supplemental clip sampling, shared actual rectangle spatial recording; endpoint/intermediate evidence must be distinguishable and cadence adequate. Rows motion, layout, behavior, browser.

### SH-M2 — motion; related state/accessibility

Scenario morph=false and prefers-reduced-motion: same prop change. Expect no continuing clip transition while target contour becomes selected; fixed box, no focus movement. Explicit docs and reduced-motion architecture. Exception remount naturally starts target. Verify all engines media/control state, immediate+settled clip samples and viewed endpoint; transitions <=one rAF for reduced/static, no running relevant animation after two frames. Rows motion, behavior, accessibility.

### SH-V1 — visual; related integration

Scenario light/dark/brand themes, supported color pairs, RTL and forced colors. Expect decorative fill and paired SVG visible; ThemeProvider named roles inherited; RTL does not mirror shape absent consumer CSS; forced colors silhouette remains perceivable. Explicit docs; derived visibility purpose. Decorative fill not required WCAG text contrast. Verify computed role colors against local CSS variables, actual screenshots, same clip geometry RTL/LTR. Source gaps recorded; no Figma parity. Rows visual, theme, RTL, accessibility.

### SH-V2 — visual; related state/geometry

Scenario entire catalog morph and static endpoints. Expect no blank, duplicate erroneous contour, obvious detached spikes/holes or missed prominent silhouette features. Official MaterialShapes naming and purpose; exact curve fidelity open hypothesis without accessible geometry reference. Verify viewed 35×2 grid, representative circle/heart/pixel/rounded square; pixel area tooling supplemental. Raster differences from polygon approximation allowed. Rows visual, functional.

### SH-S1 — state; related accessibility

Scenario default decorative, aria-label, aria-labelledby with empty-alt child, label removal and renaming. Expect default hidden semantics, meaningful wrappers expose one img with correct name, no duplicate meaningful child image; change to decorative removes name/role per public contract. Role consumer override not promised. Explicit docs plus WCAG 1.1.1. Exceptions consumer explicitly hidden imagery must remain hidden. Verify ARIA snapshot/DOM, axe and name queries/manual inspection. Rows functional, accessibility.

### SH-I1 — interaction; related state/integration

Scenario ref/class/style/data/title/hidden/inert native props, click handler compared with bare div, surrounding controls. Expect ref real wrapper; native attributes/styles applied; hidden actually not rendered/hit; div click handler once per click without intrinsic keyboard button behavior. Explicit accepted div props plus HTML standard; no invented button role. Native div hidden control discriminates user-agent/fixture effect. Exceptions explicit consumer display overrides hidden would be consumer responsibility; audit hidden has no inline display override. Rows functional, behavior, interaction, integration.

### SH-I2 — interaction; related motion

Scenario Tab external before/change/after buttons, mouse and emulated touch; rapid activation. Expect passive Shape absent sequential focus order, external triggering control retains focus, one consumer state event per activation; final latest prop visible. No Shape keyboard navigation/dismissal because decorative image. Explicit docs/native contract and derived no focus theft. Verify real input/focus/event counters, full keyboard tab path, touch context CSS viewport validated. Rows keyboard, touch, behavior.

### SH-N1 — integration; related all

Scenario built public subpath/root imports, Storybook, constrained parent and nested Dialog/Popover, all three engines. Expect no component console/hydration errors, no missing compiled CSS; Shape retains above invariants under theme/overlay scopes without clipping unrelated controls. Do not independently assess parent widget catalog. Source package architecture and public docs; source limits apply. Verify actual built Storybook, harness marker/module identity, interaction and axe. Rows integration, browser, accessibility.

### SH-N2 — integration

Scenario production Next /surfaces server HTML/no JS and hydrated page; built Shape module graph. Expect Shape markup and silhouette without JS and no client directive/hook dependency for passive Shape; client consumer morph may hydrate separately. Explicit RSC docs/architecture. Verify HTTP/server document and no-JS real browser plus module import inspection; no full streaming claim without actual stream evidence. Rows SSR/hydration, RSC.

## Planned finite scenario matrix

1. Built Storybook Shape catalog/morphing actual browser; inspect console and image.
2. Unique v1 built-public-package harness: 35 variants × morph/static endpoint grids, default/sizes, imagery/SVG, names/native props/hidden bare-div controls.
3. Chromium, Firefox (per-agent app-data path), WebKit: desktop normal and reduced, default dimensions/ARIA/hidden/control events, real-clock native motion+paired spatial, static opt-out, rapid retarget, theme/RTL.
4. Chromium 320×700 emulated touch + 1000×900 resize; 24px/160×80 custom styles, oversized image, clipped 96px parent, parent scroll/transform, 200% text.
5. Nested overlay consumer smoke, keyboard focus and touch external controls, axe, light/dark/forest colors and forced colors.
6. Next /surfaces no-JS/server/hydration and direct built module inspection; record streaming limits.
7. After independent run, inspect existing Shape tests for meaningful missing coverage; never run global suite or update baseline.

Open criteria: official M3 JS guidance and Figma inaccessible; exact native AndroidX curve rendering may remain UNVERIFIED. Native rAF/video cadence may limit motion claims. Physical touch/AT, non-macOS platforms, full production tree-shaking and velocity-preserving spring retargeting outside claim.

Amendments: append in report, never rewrite this v1.
