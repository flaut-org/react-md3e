# Surface independent UI QA — initial inventory v1

Saved: 2026-11-28T21:01:00Z. Reviewer: independent `/root/qa_surface` session.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Scope: original catalog audit request in `../orchestration/original-user-request.md`; Surface only.
No component/test/baseline edits. Diagnostic ownership: this directory only.
First UI check: pending, to be recorded in report. Preserve this file unchanged after save.

## UI Invariant Discovery

Prior exposure: read AGENTS, README, architecture, Surface docs/public types, theming, QA workflow/template/config and shared spatial/motion utilities. Surface docs contain a Verification paragraph claiming tests and Chromium coverage; that unsolicited exposure is recorded but is not used as an oracle. No rendered UI, screenshots, test results or component implementation have been inspected. An `rg` query also exposed the shared surface-color role mapping, consistent with the public docs; color expectations below are taken from the docs, not the implementation.

| Discovery basis | Access, expectations, gaps |
| --- | --- |
| Official specification | Android developer Surface API accessed 2026-11-28: https://developer.android.com/reference/kotlin/androidx/compose/material3/Surface.composable (current page, API added 1.4.0). Responsibilities include shaped fill, paired content color, border, shadow; native platform clipping/touch and tonal-elevation semantics differ from the explicit web adaptation. https://m3.material.io/styles/shape/corner-radius-scale and https://m3.material.io/styles/elevation/overview returned JavaScript-required shells. Pinned ShapeTokens https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ShapeTokens.kt and its raw URL were inaccessible (cache miss). Figma not accessed; no parity claim. |
| Purpose | Structural painted container: consumer content must remain readable, semantically appropriate, and operable. It does not supply padding, hierarchy, selection, overlay, or click semantics. |
| Public contract | `docs/components/surface.md`, `surface.types.ts`, index, `docs/theming.md`, README/architecture at audit HEAD. Defaults div/medium/surface/0/filled/clip false. Nine corner sizes plus pill, 17 named paired colors, elevation 0–5, outlined 1px outlineVariant, nine native tag choices; native props/ref/class/style forwarded. Server compatible, compiled CSS automatic. |
| Spatial relationships | Content grows in normal flow; caller owns width/padding/wrapping. Corner clipping is opt-in; un-clipped descendants/focus rings may extend beyond border box. Border/shadow must not change explicitly sized border-box geometry or requested background. Nested surfaces use their own roles. |
| Expected interactions | Passive roots add no tab stop/role and do not intercept child keyboard/pointer/touch activation. Consumer native events fire once per native action. Native hidden must remove visibility. Consumer changes presentation props; Surface owns no interactive state. |
| General UI quality | W3C reflow https://www.w3.org/WAI/WCAG22/Understanding/reflow.html and focus visibility https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html accessed. Test supported wrapping at 320 CSS px/200% text, visible focus, matching readable colors, semantic landmarks, forced colors. These pages are informative guidance; explicit public contract and derived usability requirements are distinguished below. |

Anatomy/state/input map: one native Surface root -> arbitrary consumer children. Root state is consumer-controlled presentation props and native attributes. Children own interactions and any overlay. Theme scope supplies CSS variables. Normal/reduced motion and RTL do not add Surface transitions. No loading/error/disabled/selected/controlled form value is part of this primitive. Successful journey: server/native container -> read content -> Tab into its child action -> activate -> consumer updates presentation or content. Cancellation/dismissal and nested overlay focus are owned by the child; verify only Surface noninterference in one nested integration case.

Counterexamples considered: native inline spans may fragment and follow inline baseline rules; figure has UA margins; arbitrary unbreakable text or deliberate fixed widths may overflow without being a Surface defect; full uses pill radius and CSS clamps curved corners to element size; `clip=true` intentionally clips outside content/focus rings; custom theme overrides can break contrast and are caller responsibility; elevation does not imply z-index or tonal tint; consumer CSS may override defaults; no universal animation, containment or no-overshoot rule is imposed on descendants.

| Category | Invariants |
| --- | --- |
| geometry | SF-01, SF-03, SF-04, SF-06 |
| layout | SF-05, SF-06 |
| motion | SF-08: static spatial persistence during prop update/input; finite animation/interpolation/overshoot N/A because Surface owns none. |
| visual | SF-01–04, SF-09 |
| state | SF-07–08: native attributes and consumer-owned prop updates. Selection/form/disabled state N/A because Surface has no such API. |
| interaction | SF-07, SF-10 |
| integration | SF-02, SF-05–06, SF-09–11 |

## Predeclared invariants

All sizes are CSS px. Geometry tolerance is 0.5px for subpixel rounding; integer default radii/borders use ±0.01px in computed style. Exact RGB role comparison uses a temporary unpainted reference element resolving the same public CSS variable, not hardcoded observed values. Pixel images support appearance/clip/focus judgments but are not baseline comparisons. No predeclared acceptance threshold is inferred from implementation output.

### SF-01 — geometry/visual: corners

Scenario: all corner roles in default theme, explicitly sized 120×72 samples; custom theme medium=18, largeIncreased=23, extraLargeIncreased=37, extraExtraLarge=53.
Expected: none=0, extraSmall=4, small=8, medium=12, large=16, largeIncreased=20, extraLarge=28, extraLargeIncreased=32, extraExtraLarge=48; full uses theme pill token (exact numeric value independently read from generated theme). All four corners agree; custom roles follow theme. Exception: visual used radii clamp to half dimensions; `none` remains zero. Explicit public Surface/theming contract protects predictable corner composition.
Verify computed corners and viewed contact sheet in all three engines. FAIL if requested token mismatch; external MD3 exact parity remains UNVERIFIED because pinned visual reference inaccessible. Checklist visual/theme/functional/browser.

### SF-02 — visual/integration: fill and foreground pairing

Scenario: all 17 roles, light/dark, default and one generated seed theme, nested scope.
Expected fill matches requested public theme role; foreground matches documented paired role; elevation changes do not change fill. Surface roles use onSurface, inverse uses inverseOnSurface, accent and container use corresponding on-role. Exceptions: caller style override or contrast-breaking custom overrides are allowed. Explicit public contract and Android preferred content-color responsibility. Verify computed styles against public-variable references, inherited child color, viewed sheets, axe contrast within representative unmodified scheme; FAIL mismatch, color contrast claim only for exercised content. Checklist visual/theme/integration/browser.

### SF-03 — geometry/visual: outline and elevation

Scenario: filled/outlined, elevation 0–5, fixed border-box width/height.
Expected outlined has 1px solid outlineVariant border; filled has no visible boundary unless caller supplied; level0 has no shadow, 1–5 distinct non-none shadows; fill stays requested role; border/shadow does not grow fixed border-box. Exceptions: forced colors deliberately adds CanvasText boundary/removes shadows. Exact Android shadow rasterization N/A per web adaptation. Explicit docs. Verify computed borders/shadows/paired rects and viewed sheet. Checklist functional/visual/layout/theme.

### SF-04 — geometry/visual: clipping opt-in

Scenario: same 160×96 radius28 container, deliberately overflowing positioned child at x=-10/y=-10; compare clip false/true.
Expected false permits outside child hit/paint; true masks corner/outside child; no extra child padding. Exception clip=true can clip consumer rings by explicit opt-in; unrelated clipping ancestors may clip both. Explicit docs and derived preserve outside focus/out-of-flow composition. Verify document.elementFromPoint at same geometric corner/outside probes, native focus screenshots, computed overflow and rects. Checklist visual/behavior/accessibility/integration.

### SF-05 — layout/integration: content growth and constrained parents

Scenario: 220px parent, long wrapping text and inline child, 320px and 1280px viewports, 200% text; nested Surface in scroll/overflow hidden parent.
Expected default root has no intrinsic fixed height or padding that truncates normal-flow wrapping content; all lines fit root height and parent width when fixture supplies `overflow-wrap:anywhere` and `min-width:0`. Resizing recomputes flow; scrolling lets content be reached. Exceptions arbitrary nonwrapping/fixed-size content and explicitly clipped parents. Derived from structural purpose and reflow guidance. Verify actual root/text rects, scrollWidth/clientWidth (≤1px numerical rounding), viewed compact/large text image. Checklist responsive/layout/visual/integration.

### SF-06 — geometry/integration: native element and consumer styling

Scenario: div/span/article/section/aside/figure/header/footer/main; native id/title/data/aria/dir/hidden/inert plus class/style/ref; inline span in paragraph; custom outline radius and padding.
Expected selected native tag and DOM ref identity; attributes preserved; class/style take effect; hidden removes rendered boxes; no imposed role/tabindex or inline content corruption. Exceptions UA margins/display semantics are native and consumer can intentionally set display. Explicit types/docs, derived native usability. Verify DOM attributes/ref logs, native hidden control, inline rects and semantic tree. Checklist functional/accessibility/integration/browser.

### SF-07 — interaction/state: passive root and child input

Scenario: buttons/links/input inside root, consumer onClick on root. Mouse click, Enter/Space on child button, Tab sequence, emulated touch.
Expected passive root absent from Tab order unless caller supplies tabIndex; children remain focusable/activate exactly once; root consumer click bubbles once per button activation; no internally injected state or aria. Exceptions native link vs button keyboard semantics, caller stopPropagation. Explicit docs/native web semantics. Verify real browser inputs, event log/focus/hit target, screenshots. Checklist behavior/keyboard/touch/accessibility.

### SF-08 — motion/state/layout: presentation update stability

Scenario: native consumer control alternates color/shape/elevation/variant 12 times; fixed border-box Surface remains in fixed parent; normal and reduced motion.
Expected consumer-supplied final props are displayed with no independently owned selection state or finite animation; no root or marker displacement or extra height from shadows/outline. Spatial envelope: root x/y/w/h stays authored geometry; marker remains at authored x/y offset to parent; no covered-edge or overlay-trajectory contract because this is a static container. Descendant animations are excluded. Exceptions explicitly animated caller styles, absent in this fixture. Derived static presentation contract, explicit no state. Verify shared recordMotion + analyzeSpatialConstraints on paired parent/root/marker rects, tolerance0.5, max gap100ms, at least2 paired samples. No intermediate-pose requirement because no owned animation; capture normal/reduced native screenshot and report cadence/truncation. Checklist motion (owned interpolation N/A)/layout/functional.

### SF-09 — visual/accessibility: forced colors

Scenario: Chromium forced-colors active, filled and outlined elevation3 surfaces with child text/action.
Expected Canvas fill, CanvasText readable foreground/boundary, shadows none. Explicit Surface docs. Verify computed colors against independent system-color probes and viewed screenshot; axe/manual semantics. Other-engine forced-color emulation unavailable becomes UNVERIFIED, not inferred PASS. Checklist accessibility/theme/visual.

### SF-10 — integration: native child/overlay noninterference

Scenario: un-clipped Surface in constrained/scrolling parent containing library Button and Popover child; one nested Surface inside popup. Keyboard open/content interaction/Escape and pointer content activation.
Expected Surface neither clips portaled popup nor steals child focus/activation; nested fill/corners remain owned by nested surface. Full Popover correctness not audited here. Derived component composition purpose; explicit clip=false. Verify focus/hit testing/events/native screenshot/console. Checklist integration/behavior/accessibility.

### SF-11 — integration: server package boundary

Scenario: public `/surface` and root exports under native Node and react-server conditions; production Next `/surfaces` with JS disabled and with JS enabled; streamed Surface evidence if route contains it.
Expected styled native Surface HTML visible without JS, children/semantic tag and theme preserved; no hydration errors; Surface module has no client directive/hooks/runtime style/color generator. Explicit AGENTS/architecture/public docs. Verify server render output + built native graph inspection, production no-JS browser/computed style, production hydration console and route source identity. Existing test results not sufficient. Full package-wide tree shaking and every bundler/RSC stream are outside finite scope, UNVERIFIED. Checklist SSR/RSC/integration/browser.

## Planned finite matrix and adequacy

1. Built Storybook Surface default and one variant on Chromium, Firefox, WebKit; inspect meaningful screenshot and console in each.
2. Unique public-package harness v1: all corners, colors, elevations and outline in light/dark; nested custom generated theme; all native tags/refs/attributes; idle/rapid prop update normal/reduced.
3. Boundary A: 320px viewport plus 200% text/wrapping content, resize to desktop; RTL long Arabic label and LTR no-overflow comparison. Mobile viewport meta and assert innerWidth/clientWidth before claims.
4. Boundary B: overflow/focus ring clip false/true pair with hit probes, scroll/hidden parents and native hidden attr vs a plain div control.
5. Real keyboard/mouse/emulated touch within Surface; nested Popover integration (Chromium), axe + manual semantics. Three engines cover core matrix; touch/forced-colors detailed Chromium scope only.
6. Native Node/react-server imports + production Next no-JS/JS rendering. Inspect matching route, not unrelated component results.

Use asdf Node26.13.1, Playwright installed browsers; services6106/6206/3100 supplied by parent. Launch local browsers with authorized escalation; Firefox uses isolated CFFIXED_USER_HOME. First UI time/actual versions recorded later. Images actually viewed listed later. No baseline generation/signoff. Official MD3 shell and pinned source/Figma access gaps remain explicit; no blanket conformance approval.
