# Avatar independent UI QA — initial inventory v1

Saved: 2026-11-28T21:43:03.198Z. Reviewer: dedicated independent Avatar QA agent. Initial version is immutable.
Task: catalog audit/backlog only; original request and orchestration brief read before discovery.
Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435.
Ownership: only test-results/ui-review/2026-11-28/avatar. No source/test/baseline changes.
First library UI check: NOT YET EXECUTED. No component implementation, existing tests, results, library screenshots or traces read.
Exposure: architecture and Avatar design notes include verification claims; those paragraphs were encountered while locating the public contract, but are not used as correctness evidence. Parent supplied environment/infrastructure controls, no Avatar results.

## UI Invariant Discovery

| Discovery basis | Sources accessed; expectations and limits |
| --- | --- |
| Official specification | Exact https://m3.material.io/components/lists/specs loaded in real Chromium, HTTP200, title Lists – Material Design 3, 10871 body characters, 2026-11-28T21:41:18.975Z. Text/web tool returned JS shell; actual browser verified content. Official screenshot viewed. List leading avatar applies, not a standalone MD3 Avatar specification. Pinned AndroidX ListTokens.kt revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e fetched directly: 40dp, CornerFull, PrimaryContainer/OnPrimaryContainer, TitleMedium. https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ListTokens.kt. Base UI Avatar 1.9.0 docs accessed https://base-ui.com/react/components/avatar: stacked keepMounted/lazy/server behavior. No Figma access or parity claim. |
| Component purpose | Represent a person/entity with photo, short initials or silhouette. Identity must remain perceivable during image failure/loading without disturbing adjacent layout. Derived purpose, not an official independent Avatar variant taxonomy. |
| Public contract | docs/components/avatar.md and avatar.types.ts/index.ts read at HEAD. Root/subpath export, span-native props/ref/style, 32/40/56 sizes, circular/rounded/square, children fallback, first trimmed Unicode code point of alt, silhouette without name, one root img role/name, decorative default, imgProps native attributes/ref/callbacks excluding src/srcSet/alt/children, server-compatible initials and private image boundary. README/architecture read. No render/as/polymorphic public prop: function-render test is NOT APPLICABLE. |
| Spatial relationships | Root reserves square size; image/fallback occupy same box; mask clips image; inline/list neighbors keep their position during loading/error/replacement. Constrained flex parent may overflow if physically smaller than avatar, but cannot compress a documented size. Consumer style overrides are legitimate exceptions. |
| Expected user interactions | Default Avatar is passive and should not add a Tab stop or synthesize button actions. Native pointer handler/tabIndex should forward when explicitly supplied. Delayed success/error/source replacement should change presentation and native events without stealing focus; repetition must settle on latest source. |
| General UI quality | WCAG 2.2 non-text content https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html accessed via web; one meaningful alternative, decorative ignored. HTML hidden contract https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute accessed, Living Standard updated 2026-11-27: native hidden ordinarily removes rendering, avoid overriding it in component CSS. Native image contract https://html.spec.whatwg.org/multipage/embedded-content.html (img/source) and Base UI guidance. Relevant color contrast: ordinary short initials 4.5:1 in default palette, WCAG-derived text readability rationale; photos themselves exempt. Forced colors must preserve visible boundary, explicit local contract. |

Anatomy/state/input map: outer span owns name, dimensions and variant; fallback owns visible initials/icon; image leaf owns native source requests and loading status. States: no source; pending; success; failure; replacement pending; recovery; unmount. Inputs: src/srcSet/imgProps/children/alt/ARIA/native span attrs/theme/direction; optional native click, explicit tabIndex; external viewport/parent resize. Default has no action/selection/open state.
Journeys: recognize decorative avatar beside a name; identify meaningful standalone avatar; load a photo; survive missing/slow sources; rapidly replace a source; lazy-load offscreen; compose in constrained List and nested overlay; hide via accepted native attributes.
Counterexamples: image cropping is intentional; arbitrary long children need not be fully visible in a fixed badge; first Unicode code point is not promised grapheme segmentation; consumer style may resize/recolor; images can have unequal intrinsic aspect ratios; a parent smaller than root may deliberately clip; no mandatory fade/expressive spring exists; explicit aria-hidden can suppress a named avatar; callbacks for pre-hydration completed requests are not replayed.

All geometry tolerances below are 0.5 CSS px (subpixel rounding, declared before observation); repeated exact event counts use zero tolerance. Spatial max rAF gap 100ms, at least 2 paired samples per rule, no truncation, finite monotonic timestamps. Stable coordinates may be compared with pre-action geometry because immobility, not its absolute position, is the derived requirement. Sampling gaps leave affected trajectory claims UNVERIFIED and require native frame/video review. No subframe certainty claimed.

| Category | Invariants / applicability |
| --- | --- |
| geometry | AV-G1 square documented sizes and shape; AV-M1 image/fallback alignment |
| layout | AV-L1 stable reserved space, constraints and resizing |
| motion | AV-M1 static spatial envelope during source lifecycle, normal/reduced. Geometric interpolation/overshoot requirements NOT APPLICABLE: no promised geometric animation; instant content replacement allowed. |
| visual | AV-V1 readable theme colors/shape/crop/forced boundary |
| state | AV-S1 fallback choice; AV-S2 lifecycle/latest-source/events |
| interaction | AV-I1 passive focus and explicit native props; AV-A1 names |
| integration | AV-N1 native semantics; AV-X1 List/overlay/theme/SSR/RSC/cross-browser |

### AV-G1 — geometry (visual/layout)
Scenario: default and all 3 sizes × 3 variants, initials, success and error; ordinary parent or flex row.
Expected: width=height=32/40/56px, default40px; circle fully rounded, square zero radius, rounded nearest theme small radius; root not flex-shrunk. 0.5px tolerance. Exceptions: explicit consumer width/height/style; parent may itself clip.
Source: explicit public size/variant contract; official pinned List default40/CornerFull. Protects legible identity and predictable allocation.
Verification: actual bounding rectangles/computed radius + viewed matrix images; PASS requires all planned examples, not one default screenshot. Checklist: visual/layout/responsive/browser.

### AV-L1 — layout
Scenario: pending→success→failure→recovery→no source and fast replacement, sibling marker, 120px flex parent; resize 1000→320, RTL and enlarged surrounding text.
Expected: unchanged root x/y/size and neighbor relationship during source-only changes, within0.5px. Image must not escape root clipping in visible poses; no new document horizontal scroll when parent can fit40px. Explicit content/parent layout changes can legitimately relocate the root.
Source: derived from fixed-size identity purpose and stacked-image contract. Protects surrounding reading/tapping positions.
Verification: recordMotion actual paired root/image/neighbor rectangles, before/after precision geometry; constraints utility; screenshots normal/reduced and constrained resize. Checklist: layout/motion/responsive/integration/RTL.

### AV-M1 — motion spatial contract
Scenario: every source transition in AV-L1 under real-clock normal/reduced motion; image state changes.
Expected envelope: root square remains at pre-action coordinates; neighbor offsets unchanged; visible image x/y/width/height equal root within0.5px and fully contained. Fallback/image occupy the same box; no spatial travel, edge separation or overshoot justified for this passive content swap. Consumer repositioning excluded. Instant swap allowed; no artificial requirement for animated intermediate poses.
Source: derived, Base UI stacking + public fixed box. Not a universal ban on overshoot.
Verification: shared recorder armed before actual click; analyzeSpatialConstraints on actual bounds; native captures/video review. Require complete paired samples and≤100ms rAF gap; source state snapshots bridge hidden image samples. No animation interpolation claim absent geometric animation. Checklist: motion/layout/behavior.

### AV-V1 — visual
Scenario: light/dark/nested scopes, circular/square/rounded, asymmetric source photo, forced colors, common1–2 initials.
Expected: same root token roles primaryContainer/onPrimaryContainer and titleMedium typography, ordinary initials≥4.5:1, source fills/clips shape without stretching; usable foreground/background and visible system-color boundary in forced colors. No exact screenshot parity threshold or Figma claim.
Exceptions: explicit styles/custom theme contrast responsibility, photos, arbitrary long children clipped. Source: explicit local design doc + official pinned List roles + derived readable initials.
Verification: computed CSS/theme vars and contrast calculation, actual screenshots viewed; forced colors Chromium and appearance controls. Checklist: visual/theme/accessibility/browser.

### AV-S1 — state
Scenario: absent source, trimmed alt, Unicode astral codepoint, no name, children supplied, failed/loading source.
Expected: provided children take fallback priority; else first Unicode code point of trimmed alt; else silhouette. Visible fallback while pending/error, visible image after success without broken-image icon. Code point rather than grapheme permitted.
Source: explicit public contract. Protects reliable identity on failure.
Verification: DOM text/state/visibility and screenshots for absent, held request,404,success; inspect image/fallback paint, not just DOM presence. Checklist: functional/visual/behavior.

### AV-S2 — state (interaction)
Scenario: held request released success/error; recovery, rapid slow-old→fast-new replacement; srcSet only, imgProps sizes/loading/ref/onLoad/onError.
Expected: image tracks latest supplied source, old completion cannot replace latest picture; native callbacks fire once per actual post-hydration native load/error of real img (no duplicate replay promise), ref targets img; native srcSet selection works. Lazy request starts when browser viewport approaches offscreen image.
Source: explicit src/srcSet/imgProps contract + Base UI keepMounted guidance. Exceptions: browser request caching/native lazy heuristics, prehydration events not replayed.
Verification: controlled local route responses, exact callback logs/currentSrc/naturalWidth/refs, wait source-specific milestones and real scrolling; browser comparisons. Checklist: functional/behavior/responsive/browser.

### AV-A1 — interaction/accessibility state
Scenario: alt standalone, aria-label override, aria-labelledby, decorative empty name, explicit aria-hidden, lifecycle.
Expected: one root role img with expected name through loading/error/success; inner img/fallback do not duplicate name; empty default decorative absent from accessibility tree; explicit aria-hidden respected. Explicit aria-hidden=false without a name is an open edge case, no invented label required.
Source: explicit doc and WCAG non-text alternative rationale. Exceptions: consumer explicit ARIA overrides determine naming/suppression.
Verification: role/name locator, ARIA snapshots, scoped axe and DOM semantics on states. Physical assistive technology is unexecuted→UNVERIFIED, not inferred from axe. Checklist: accessibility/functional/browser.

### AV-I1 — interaction
Scenario: passive avatar between before/after buttons, pointer and emulated touch, native span handler/ref/data attrs/tabIndex.
Expected: default skipped by Tab, no focus theft on load/resize/click; explicit click fires once per click/tap and outer ref span; explicit tabIndex=0 permits focus, Enter/Space need not synthesize span button semantics.
Source: native span public props + derived passive component purpose. No activation target-size threshold for passive Avatar.
Verification: actual keyboard/mouse/touch and focus/event log; corresponding bare span control. Checklist: keyboard/touch/behavior/accessibility.

### AV-N1 — integration/native semantics
Scenario: ordinary native hidden outer Avatar versus bare span hidden, imgProps.hidden versus bare img hidden; title/data/dir/refs forwarded.
Expected: accepted native hidden suppresses same default rendering as bare native element absent deliberate consumer display override; image-native hidden may leave fallback visible or empty according to loaded status, but hidden real image must not paint. Root/data/ref/native handler props reach intended element.
Source: explicit native span/img contract + HTML hidden standard. This is ordinary wrapper semantics, not a stateful-widget visibility override. Hidden-until-found is separate and UNVERIFIED unless executed.
Verification: computed display, dimensions, actual screenshot/hit testing and equivalent bare controls; class/style/root/img ref comparisons. Checklist: functional/behavior/accessibility/integration/browser.

### AV-X1 — integration
Scenario: default40px List slot, constrained/RTL parent, inside Dialog→Popover composition if available; server Next /selection-controls with/without JS, passive module import.
Expected: avatar keeps names/colors/size and source changes in owner context without focus or layout side effects. Server HTML contains initials and image src before hydration; wrapper/initials import remains server-compatible, image alone client boundary; hydration no warnings. Cross-engine behavior must satisfy same contract.
Source: explicit docs/architecture/product contract. Other components are integration hosts, not recursively audited here.
Verification: built Storybook real browser; immutable built-public-package harness; production Next no-JS/context hydration + built module directives/HTTP. No global build/test. RSC framework internals only scoped to actual Next/exports evidence. Checklist: integration/SSR/RSC/browser/theme/RTL.

## Planned finite scenarios / environments

1. Built Storybook Components/Avatar default/all examples, inspect actual controls/images.
2. Immutable harness v1: size/shape/fallback/name matrix, light and dark, root/img props, native controls.
3. Held network success→error→recovery→empty, callbacks/ref, rapid old/new source; record normal/reduced actual rectangles.
4. Boundary: srcSet-only, Unicode codepoint, long children, asymmetrical source, constrained120px parent,320px viewport, enlarged surrounding text, RTL.
5. Boundary: root hidden + imgProps.hidden versus bare equivalents, data/title/ref, default Tab skip and explicit handler pointer/touch.
6. Nested overlay host with meaningful Avatar; source lifecycle while focused host controls; no recursive host audit.
7. Lazy offscreen image via actual scroll; production SSR noJS/hydration/source HTML and module boundary evidence.
8. Chromium/Firefox/WebKit desktop1000×900, default normal/reduced; Chromium forced colors and390×844 touch with viewport meta asserted. View meaningful matrix/lifecycle/native/RTL images and native frames. Axe scoped to usable harness content and Next Avatar region.

Open gaps: full Figma parity is outside task; no standalone Material Avatar variants; physical AT/touch and untested engines/OS remain UNVERIFIED. No performance benchmark claim from diagnostic Vite. Geometry-state captures rather than invented animation interpolation for a static passive component. Existing tests will be inspected only after this inventory is saved and independent run begins.

Inventory amendments: none at save time; append after observation only in report.md with timing and reason.
