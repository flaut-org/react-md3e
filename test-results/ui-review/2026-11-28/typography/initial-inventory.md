# Typography — initial independent UI invariant inventory

Saved 2026-11-28T21:07:00Z, revision TYP-I1, before any browser/UI observation, test result,
snapshot or trace. Reviewer: independent Typography QA agent `/root/qa_typography`.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Scope: audit/backlog only; own diagnostics only in this directory. Original request and execution
contract: `../orchestration/original-user-request.md`, `../orchestration/agent-brief.md`.
No product, test, baseline or implementation-document edits. No baseline signoff or Issues by this agent.

## Independence and accessible references

Read AGENTS.md, README.md, docs/architecture.md, docs/testing/ui-quality.md, report template,
.codex/agents/ui-qa.toml, docs/components/typography.md and public Typography/theme types.
The design document's final verification paragraph lists implementer coverage claims. This exposure
is recorded; those claims are not results or oracles and will be checked independently. No existing
UI results, screenshots, traces or component implementation have been opened.

| Discovery basis | Accessed source, expectations and limits |
| --- | --- |
| Official specification | MD3 applying-type and type-scale-tokens URLs below returned only a JavaScript-required shell through web access. Android Developer Typography API accessed 2026-11-28: names and distinct emphasized role properties. Pinned AndroidX TypeScaleTokens.kt and TypefaceTokens.kt revision `160825094a81825468a95b115bfb1b541e549856`, v0_103, accessed by direct HTTPS after web cache miss: numerical reference for sizes/line heights/emphasized tracking and weights. Android sp maps here to CSS px at 16px root, then rem per documented web adaptation. Figma not supplied/accessed; no parity claim. |
| Component purpose | Native readable text with reusable MD3 appearance, independent heading/label/link semantics. Protect meaningful text and rich inline content rather than adding widget state. |
| Public contract | Typography docs/API and typography.types.ts at HEAD: default span/bodyLarge; 15 roles + inherit; independent component; emphasized/color/align/noWrap; native/custom props/ref; margins reset; rem; inherited color/alignment; ordinary strong/em semantics; static server use without hydration. Theme types/docs: independent overrides, nested scopes, baseline/emphasized families. |
| Spatial relationships | Typography stays in native inline/block flow. A constrained block paragraph must reflow breakable text and grow its parent; noWrap explicitly permits clipping with ellipsis and full DOM text. Align start/end follows direction. Parent owns width, spacing and long unbreakable-word policy. |
| Expected user interactions | Passive span/p/headings introduce no tab stop or handler. Native anchor activation, label association, button disabled behavior, consumer handlers/ref and custom-component forwarding remain native. Selection/copy is browser owned. Events/state belong to consumer. |
| General UI quality | WCAG 2.2 reflow/resize-text accessible official pages: inspect 320 CSS px and 200% root text size without losing ordinary breakable text. Semantics and names manual + axe. onSurface text over matching surface must be readable across light/dark; arbitrary ColorRole/background pairing is application-owned. Forced-color UA adjustment retained. |

Exact official sources (accessed 2026-11-28):

- https://m3.material.io/styles/typography/applying-type (JS shell only)
- https://m3.material.io/styles/typography/type-scale-tokens (JS shell only)
- https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography (accessible HTML)
- https://raw.githubusercontent.com/androidx/androidx/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt (accessible direct HTTPS; GitHub/web cache miss preserved in report)
- same revision/path sibling TypefaceTokens.kt (accessible direct HTTPS)
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element (Living Standard updated 2026-11-27; native text/anchor semantics)

## Anatomy / state / input / journeys

One rendered native/custom element and ordinary children; no owned subparts, popup, selection,
loading, validation, disabled or open state. Consumer props select appearance; native component owns
native semantics. Theme/root/direction cascade supplies metrics and inherited values. Journey:
server-render heading/paragraph -> read/reflow/resize -> follow native link or focus labeled input ->
consumer updates props. Native disabled button does not activate. Passive content does not capture focus.
Boundary journeys: 320px breakable multilingual paragraph; 200% root; noWrap constrained block and
inline span; theme override independent baseline/emphasis; nested text with inherited metrics; long
content/RTL/scrolling/transformed/hidden parent; custom element/ref. At least two boundaries will run
beyond Storybook, using the built public package in the diagnostic Vite consumer.

Legitimate counterexamples challenged before accepting criteria:

- Display text can legitimately wrap and grow; typography does not promise fixed height.
- Inline noWrap cannot create a block/width; ellipsis is required only for a constrained block/inline-block.
- An unbreakable URL may overflow under native word-breaking rules; application owns break policy.
- component=strong retains chosen MD3 weight; nested ordinary strong remains native bold. Emphasis is
  not HTML em/italic. These are distinct cases.
- Arbitrary palette colors over arbitrary backgrounds are not guaranteed contrast pairs.
- Consumer style/className may intentionally override metrics or margins; do not diagnose those as failures.
- Prop changes/resize can instantly reflow; no finite interpolation is promised for this static primitive.
- Parent overlays may animate; Typography need only remain attached to its normal layout, without an
  independent exhaustive Dialog/Popover audit.

## Predeclared measurement and decision rules

Computed font size/line-height/tracking tolerance: 0.02 CSS px (CSS serialization/fraction rounding).
Weight and DOM/event/attribute outcomes: exact. Geometry relationships: 0.5 CSS px (fractional layout
and device-pixel rounding), except scrollWidth/clientWidth integer overflow detection permits 1px.
No numeric bound derives from observed implementation. Static sampling: real clock, >=20 paired
samples over ~500ms, max rAF gap <=100ms, not truncated. Gaps retain native video review and limit
sampling claims. Same unchanged input has no permitted autonomous text translation/scale/opacity
animation; fixed block text stays within parent and adjacent sibling keeps ordered non-overlapping flow.
Resize/content/root-size changes may reflow immediately; no interpolation or zero-CLS promise applies.
No expressive overshoot prohibition is imported from another component: this primitive has no owned
motion transition. All unsupported/unexecuted claims remain UNVERIFIED.

## Invariant catalog

Each entry's source classification and exceptions are explicit; criteria apply only without consumer
overrides conflicting with them. Checklist abbreviations are ordinary row names in the final report.

### TYP-01 — state / semantics

- Scenario: defaults, every visual role/emphasis, native h1/p/span/strong/em/label/anchor/button, custom forwarder.
- Expected: default is span/bodyLarge; variant does not alter requested tag or add roles/tabindex.
  Emphasis toggles visual token set and does not invent semantic emphasis. Native attrs/ref/class/style/children preserved.
- Exceptions: custom components must forward their own attributes/ref; invalid HTML nesting is consumer-owned.
- Source: explicit public docs/types at HEAD; native HTML semantics official source. Protect reading hierarchy and integration.
- Verify: DOM attributes, accessibility snapshot/roles, actual ref target, custom forwarding, all 30 props,
  native content. Exact outcomes; adequate browser DOM and native events required.
- Checklist: Functional, Behavioral, Accessibility, Integration.

### TYP-02 — visual / token metrics

- Scenario: all 30 roles, root 16px, local Roboto normal weights 400/500/700, no metric overrides.
- Expected: baseline/emphasized size/line height (px) display L57/64 M45/52 S36/44;
  headline L32/40 M28/36 S24/32; title L22/28 M16/24 S14/20;
  body L16/24 M14/20 S12/16; label L14/20 M12/16 S11/16.
  Baseline weights regular400 except title M/S and labels500. Emphasized weights500 except
  title M/S and labels700. Emphasized tracking display/headline/titleL=0, titleM=.15 titleS=.1,
  bodyL=.15 bodyM=.25 bodyS=.4, labelL=.1 labelM/S=.5.
- Exceptions: default baseline tracking is explicitly retained from an older library measurement set
  by the design doc; exact numerical baseline-vs-pinned tracking conformance remains an OPEN HYPOTHESIS
  until a specific promised baseline source is available. Compare/log differences, do not fail or pass exact parity.
- Source: explicit pinned AndroidX v0_103 values and documented web adaptation. API roles independently supported by Android docs.
- Verify: computed metrics, font loaded, viewed all-role sheet in three engines; tolerances above. Font glyph raster parity not claimed.
- Checklist: Functional, Visual, Browser compatibility, Theme.

### TYP-03 — visual / inheritance

- Scenario: variant=inherit with emphasized false/true inside 21px/31px/600/1.1px Georgia parent;
  default color and alignment; ordinary nested strong/em; component=strong/em with selected body role.
- Expected: inherit copies five metrics even when emphasized, inherits color/alignment; nested strong
  gains native weight, em remains italic; component=strong retains role weight and component=em stays italic.
- Exceptions: consumer overriding children/parent styles.
- Source: explicit public docs; HTML semantics. Protect rich-text meaning without surprising visual roles.
- Verify computed metrics/style plus DOM and viewed rich text; exact style states and metric tolerances.
- Checklist: Functional, Visual, Theme, Integration.

### TYP-04 — layout / ordinary flow and readability

- Scenario: constrained block paragraphs 240px and 320px viewport, multilingual breakable content,
  root 16/32px, horizontal resize; inline sentence composition; scrolling/transformed parent.
- Expected: no margin, wrapping stays within content box, parent grows with text, following sibling
  begins at or after paragraph bottom, no hidden glyphs or horizontal viewport scroll for the breakable case.
- Exceptions: explicit noWrap; deliberately unbreakable tokens; consumer fixed height/overflow; glyph ink
  can visually extend fractionally beyond line metrics without content clipping.
- Source: explicit margin/rem/native-flow docs; derived readability/ordering + WCAG reflow/resize-text.
- Verify actual boxes, Range rects and scroll sizes, viewed narrow/large-text screenshots; 0.5px/1px tolerances.
- Checklist: Layout stability, Responsive, Visual, Accessibility, Integration.

### TYP-05 — geometry / noWrap

- Scenario: constrained p/inline-block with long sentence and noWrap; inline span control.
- Expected: p/inline-block has nowrap, overflow hidden, text-overflow ellipsis, one line; measured
  overflow exists and displayed ellipsis is visible in image; DOM/accessibility text remains complete.
  Inline span preserves native display and does not acquire width/block semantics.
- Exceptions: ellipsis on unconstrained inline is not promised. noWrap intentionally hides visual text.
- Source: explicit noWrap docs/types. Protect opt-in truncation without changing semantics.
- Verify CSS/scroll geometry/full text + viewed image, DOM accessibility name where semantic element supports it.
- Checklist: Functional, Layout stability, Visual, Accessibility.

### TYP-06 — visual / colors and themes

- Scenario: outside provider; light/dark ThemeProvider; custom generated CSS token scope and nested provider.
- Expected: fallback role metrics available outside provider; named colors resolve to corresponding
  current scope, inherited colors remain inherited; independent baseline/emphasized custom metric
  overrides do not leak across siblings/nested theme. onSurface over surface contrast >=4.5 for body text.
- Exceptions: arbitrary ColorRole/background pairs and user overrides are not contrast guarantees.
- Source: explicit theme/public contract; derived readability using WCAG AA normal text contrast.
- Verify generated theme in server/tooling only, static CSS values, computed colors/metrics/contrast,
  viewed light/dark/custom; no generator imported by UI harness module.
- Checklist: Theme, Functional, Visual, Integration.

### TYP-07 — layout / RTL and alignment

- Scenario: start/end/left/right/center/justify/inherit in LTR/RTL; Arabic/Hebrew mixed numbers.
- Expected: requested text-align is preserved; start/end follow parent direction; right/left stay
  physical, text remains present and parent-bounded for breakable case. No implied reversal of semantic order.
- Exceptions: browser bidi glyph layout is native; no bespoke directional keyboard model.
- Source: explicit align docs and normal browser flow; derived readable localization.
- Verify line Range edges against parent for short lines, styles/direction and viewed RTL image.
- Checklist: RTL, Visual, Responsive, Layout.

### TYP-08 — interaction / native behavior

- Scenario: passive content Tab traversal, Typography anchor Enter/click, label click/input focus,
  Typography button keyboard/mouse/emulated touch, disabled button, consumer rerender and repeated clicks.
- Expected: passive text never gets tab stop; anchor remains native link; label focuses associated
  input; enabled activation invokes consumer handler once per activation, disabled invokes none;
  ref resolves actual native/custom-forwarded node, focus indicator remains browser-native visible.
- Exceptions: browser-specific Tab policy (e.g. WebKit link focus) documented; consumer preventDefault controls navigation.
- Source: explicit native props/ref contract + HTML Standard; derived no interference.
- Verify real keyboard/mouse/touch, focus/hit-test/event logs and viewed focused state. Physical devices not claimed.
- Checklist: Functional, Behavioral, Keyboard, Touch, Accessibility, Integration.

### TYP-09 — motion / static layout stability

- Scenario: unchanged fixed-width text and following sibling, real-clock idle/hover/focus in normal
  and reduced motion; 30 rapid consumer prop updates checked after final React commit.
- Expected: no Typography-owned animation, transform or translation; same input yields stable text
  and sibling bounds; no clipping/overlap after updates. Parent/container owns reflow movement.
- Exceptions: consumer animations/styles and parent overlay movement excluded from static range.
- Source: explicit static presentation purpose; derived avoiding spontaneous movement/readability loss.
- Verify shared recordMotion + analyzeSpatialConstraints on paired text/parent/sibling rectangles;
  containment and >=0 sibling gap, geometry stability vs prescribed fixture box, nontruncated/cadence;
  normal/reduced screenshots/native video checked. Native interpolation requirement NOT APPLICABLE:
  no transition exists; static equality does not establish any animated-component contract.
- Checklist: Motion (N/A transition contract), Layout stability, Behavioral.

### TYP-10 — integration / overlays and overflow ancestors

- Scenario: Typography heading/paragraph inside constrained scroller and one Dialog with nested
  Popover where supported; parent resized, text enlarged, long localized body.
- Expected: text remains in parent's content layout, theme inherited through supported library portal,
  rich content preserved, no typography-driven focus trap or scroll mutation. Do not independently sign off child widgets.
- Exceptions: parent overlay positioning/clipping defects belong to owner and will be routed to parent.
- Source: component native-flow/theme contract; derived composition use case.
- Verify actual text-parent boxes/style/focus and viewed integrated image; interaction only sufficient to expose text.
- Checklist: Integration, Layout, Theme, Accessibility.

### TYP-11 — integration / SSR-RSC and CSS loading

- Scenario: built public root/subpath consumer, production Next /typography with JS on/off, streamed
  route if it actually contains Typography, native Node react-server import/render.
- Expected: meaningful native text/metrics present without hydration, automatic compiled CSS; static
  Typography emitted module has no use-client directive, hooks or runtime style insertion; no hydration errors.
- Exceptions: consumer client event handlers legitimately hydrate; unrelated client components not audited here.
- Source: explicit product/public docs/architecture. Protect RSC and no-JS text.
- Verify production HTML/CSS, JS-disabled browser screenshot, hydration console, built module graph and
  isolated Node rendering; streaming only when route demonstrates it. Inadequate/no route remains UNVERIFIED.
- Checklist: SSR/hydration, RSC, Integration.

### TYP-12 — visual / forced colors and accessibility

- Scenario: onSurface text/headings/link/label/native button with forcedColors=active (supported
  engines), light/dark; selected ordinary semantics scanned with axe.
- Expected: forced-color-adjust auto; content visible with UA palette; actual heading/link/label
  semantics and names, no added misleading ARIA; no component-attributable axe violations.
- Exceptions: forced colors emulation isn't physical OS/high-contrast testing; supplied app heading hierarchy is fixture-owned.
- Source: explicit forced-color/public semantics docs; derived perceivability.
- Verify computed adjustment/colors, viewed forced-color screenshot, axe and manual roles; unsupported emulation UNVERIFIED.
- Checklist: Accessibility, Visual, Theme, Browser.

## Seven-category coverage

| Category | IDs / rationale |
| --- | --- |
| geometry | TYP-05, TYP-04/07/09 containment/alignment |
| layout | TYP-04/05/07, TYP-10 |
| motion | TYP-09 static sampling; no owned animation/transition, so transition envelopes/interpolation/retargeting N/A |
| visual | TYP-02/03/06/12 |
| state | TYP-01 consumer props; no owned selected/open/disabled/error state; native button disabled covered by TYP-08 |
| interaction | TYP-08; passive text has no interaction model; native semantics only |
| integration | TYP-10/11, theme scope TYP-06 |

## Planned finite environment/scenario matrix

1. Built Storybook Typography story discovery after inventory; view all-role and semantic story.
2. Unique Vite diagnostic consumer importing built public package, all 30 roles, semantics, inherited
   metrics/rich text, block/inline noWrap, all align values, custom ref/props, color scope.
3. Chromium/Firefox/WebKit desktop 1280x900: metrics, semantics, native activation, layout and axe;
   Firefox isolated CFFIXED_USER_HOME control per parent brief.
4. Boundary A: 320x700 viewport, 240px block, 32px root (200%), ordinary multilingual wrapping;
   resize 320 -> 768 -> 1280 and inspect post-resize boxes.
5. Boundary B: RTL Arabic/Hebrew/start/end + noWrap at 180px; inline noWrap and long-unbreakable
   native control protect against invalid universal overflow expectations.
6. Boundary C: nested custom metric/theme scope + no-provider fallback + 30 prop changes.
7. Normal/reduced static rAF paired geometry; no finite transition/native interpolation signoff applicable.
8. Mouse/keyboard + mobile emulated touch 390x844 with viewport meta and actual innerWidth assertion.
9. Dialog/nested Popover typography, constrained scroll/transformed/hidden content integration.
10. Production Next JS on/off and built react-server graph; record unavailable streaming separately.

Open criteria: exact baseline tracking parity lacks a numerical promise in docs and differs by source
version; record comparison as hypothesis. MD3 JS page/Figma pixel parity unavailable; numerical pinned
AndroidX comparison and public web adaptation proceed. Full application/assistive-tech/physical touch,
Linux baseline equality, font raster parity and unsupported browsers are outside executed scope.

## Inventory amendments

None. Preserve this initial file; append any justified post-observation corrections to report.md.
