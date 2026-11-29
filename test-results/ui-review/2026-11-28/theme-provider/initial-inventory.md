# ThemeProvider — independent UI Invariant Discovery v1

Saved: 2026-11-28 20:52 UTC, before first UI check. Reviewer: `/root/qa_theme_provider`.
Worktree: `/Users/abriginets/react-md3e`, `main`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Scope: ThemeProvider only; audit/backlog, no implementation, tests, thresholds or baseline edits.
Other agents own their components. Known uncommitted `.github/ISSUE_TEMPLATE/` belongs to orchestration.
Original requirements: `../orchestration/original-user-request.md`; execution brief: `../orchestration/agent-brief.md`.
No existing tests/results/images/traces or ThemeProvider implementation have been examined. Contract documentation contains implementation descriptions, which are promises to verify, not evidence of correctness.

## UI Invariant Discovery — sources and six bases

All repository sources refer to the HEAD above and were read 2026-11-28. Official sources accessed through web tooling on that date.

| Basis | Sources actually consulted / expectations / limits |
| --- | --- |
| Official specification | `https://developer.android.com/develop/ui/compose/designsystems/material3#material-theming` accessible: Material themes carry color, typography and shape and affect descendants. Android adaptation only, no required web DOM. `https://m3.material.io/styles/color/roles` returned JavaScript-required shell; unavailable normative detail. W3C CSS Variables CR 2022-06-16 `https://www.w3.org/TR/css-variables-1/#defining-variables`: unregistered custom properties inherit; declarations follow cascade. CSS Color Adjustment `https://www.w3.org/TR/css-color-adjust-1/#color-scheme-prop`: color-scheme inherits, permits independent subsections; used mode negotiates user preference. React `https://react.dev/reference/rsc/server-components` accessible, v19.3: server components render before client bundling. No Figma queried or parity claimed. |
| Component purpose | Allow independently themed descendant subtrees using server-rendered/static CSS; child controls must remain usable and unrelated scopes isolated. It is neither a page viewport nor an overlay. |
| Public contract | `AGENTS.md`, README Usage, `docs/architecture.md` Theme and runtime behavior, `docs/theming.md`, `docs/css-loading.md`, `docs/breakpoints.md`, `docs/motion.md` CSS tokens, `src/theme/README.md`, `src/theme/theme-provider/theme-provider.types.ts`: ordinary div native props/ref; optional precomputed Theme; light/dark/system default system; no-theme compiled defaults; nested resets including motion/breakpoints; custom stylesheet scope; no hooks/context/rules/client boundary; auto CSS public imports. Generator stays server/build. |
| Spatial relationships | Scope occupies ordinary div flow; no intrinsic fixed/min viewport dimensions, clipping, forced centering or focus layer. Native style/class can intentionally alter layout. Descendant token changes may legitimately alter size; color-only mode changes must preserve geometry. Portals mounted within scope inherit it; explicit external containers inherit that container. |
| Expected interactions | Scope owns no interactive state/focus/gesture. Native div props/ref/events must pass through. Tab/mouse/emulated-touch child activation, repetition and pointer hit tests must survive scope nesting and live scheme/theme changes. Changing system preference needs no listener in provider. |
| General UI quality | WCAG 2.2 Understanding `https://www.w3.org/WAI/WCAG22/Understanding/reflow.html`: 320 CSS px reflow, exempt inherently 2-D content. `https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html`: 4.5:1 normal text, 3:1 large. Native wrapping text in scope must stay readable at 320px and 200% text; custom arbitrary contrast overrides are consumer responsibility per docs. Forced-colors should remain browser-controlled. No numeric global performance budget invented. |

## Anatomy / state / input map

- Root: regular div with compiled default theme token declarations and mode attribute/style, caller class/style/native props/ref.
- Descendants: semantic-role swatch/text probes and one built Button; inherited scopes; nested provider forms a new default or custom boundary.
- Outer siblings: theme must not leak to them. Independent external portal host is a separate theme boundary.
- Inputs/state owners: consumer chooses theme and `colorScheme`; browser chooses system preference. Caller React state updates the props. Provider has no selectable/disabled/loading/open state.
- Journeys: render default; opt into dark/light; change system preference; apply precomputed inline theme; use custom CSS theme; nest default/custom scopes; update/remove theme; use themed child and portal; server render before JS and hydrate elsewhere.
- Boundaries: zero-child scope, long text, 320px constrained/overflow parent, 200% text, RTL, custom typography/shape/breakpoints/motion, outside portal container, JavaScript disabled production page.

Legitimate counterexamples: caller styles can impose padding/width/overflow; typography/shape theme changes can intentionally resize descendants; custom role overrides can create inaccessible color pairs; explicit external portal container must use its own theme; arbitrary unregistered consumer custom vars may inherit even when library tokens reset; system may negotiate either supported mode; reduced motion is owned by animated descendants rather than a provider animation.

## Invariants

All numeric geometry comparisons use **0.5 CSS px** absolute tolerance for subpixel layout/serialization uncertainty; logical containment allows 0.5px. Reflow has no page x-overflow beyond 0.5px in the purpose-built wrapping fixture. Colors are normalized by browser to sRGB and compared to exact supplied role values (allowing 1/255 channel rounding if serialization uses fractions); no screenshot pixel equality. Contrast uses WCAG ratios above, only unmodified default semantic role pairs. Event counts and DOM attributes exact. rAF recording requires nontruncated monotonic samples, each paired spatial relationship at least 2 samples, max gap <=100ms chosen for an instantaneous color-only switch rather than finite interpolation. Inadequate cadence leaves temporal claim UNVERIFIED. Native frames actually viewed. Root itself must have no running CSS/Web Animation: this does not prohibit child motion.

### TP-01 — state (visual/integration): scheme selection and independence

- Scenario: default no-theme roots and explicit light/dark/system roots under both emulated OS modes; nested opposite schemes.
- Expected: light uses light roles regardless ordinary preference, dark uses dark; system follows both preference changes; nested explicit choice does not change parent/sibling. `color-scheme` agrees with supported selection. Default public value equals system.
- Exceptions: overriding browser forced-color/user preference may intentionally supersede author colors; forced-colors tested separately, not exact hex. No named theme role assumed from current output.
- Source: explicit docs/theming mode contract, CSS Color Adjustment; user can read correct scheme without JS listeners.
- Method: supplied theme schemes as independent expected values, browser computed color/background + role probes; actual emulateMedia changes and screenshot review in 3 engines. Default follows preference with changed observable color; exact default roles checked against separately generated server Theme input, not snapshot.
- Rows: functional, visual, theme, integration, browser.

### TP-02 — integration (state/visual): custom theme completeness and nested reset

- Scenario: server-generated custom inline theme with custom color/shape/type/motion/breakpoint tokens; nested no-theme provider and sibling; nested second theme; remove/update theme prop.
- Expected: inline theme values reach descendants; nested no-theme scope uses compiled default library tokens rather than outer overridden library tokens, including color/typography/shape/motion/breakpoints; second custom scope has its own values; updates/removal select current values with no stale token leakage; outer and sibling remain independent.
- Exceptions: arbitrary application vars and named custom color identities absent from default library are ordinary CSS and may inherit; no promise to erase them. Consumer styles can deliberately override CSS variables.
- Source: explicit docs/theming, docs/breakpoints, docs/motion reset and React-style update promises; CSS Variables inheritance.
- Method: compare representative tokens from each subsystem to precomputed server theme data and fresh default peer; inspect updated DOM style and computed consumer probes. 3 engines. Data exports and computed output retained.
- Rows: functional, theme, integration, browser.

### TP-03 — geometry (layout): passive div layout / color switch stability

- Scenario: plain-text/native child scope in fixed-width caller parent, no caller layout overrides; constrained 320px and long wrapping text. Color-only light↔dark switches with identical theme typography.
- Expected: ordinary div fills parent content inline width within 0.5px; auto height encloses normal-flow descendants; no provider clipping/forced viewport dimensions. Root/paired child rect x/y/width/height remain within ±0.5px of pre-action geometry for color-only switches; no ancestor scroll compensation. Caller padding/width respected.
- Exceptions: caller CSS/native styles; margins and normal inline formatting; intentionally altered typography/shape may resize children and are excluded from color-only geometry claim.
- Source: explicit regular-div public contract and derived scope purpose; prevents wrappers breaking composition.
- Method: paired actual bounding rectangles using shared recordMotion/analyzeSpatialConstraints, screenshot before/after and temporal samples in normal/reduced preference; resize layout observations separate from stability. Require adequate cadence/truncation. No finite pose interpolation expected for discrete color-scheme.
- Rows: layout, motion (root non-animation only), responsive, integration.

### TP-04 — visual (layout): readable/reflowing default scope

- Scenario: default root normal text on inherited surface using body typography; unmodified primary/on-primary and surface/on-surface probes; light/dark; RTL; 320px + 200% text. Caller test fixture uses breakable prose.
- Expected: role pairs meet 4.5:1 for normal text, body content is visible/reflowing without scope-induced clipping or document x-overflow; RTL direction inherited or explicitly passed; no unexpected margin/radius/elevation on bare scope obscures content.
- Exceptions: generator explicit consumer scheme overrides carry consumer contrast responsibility; long unbreakable URLs and intrinsically 2-D descendants excluded. No official pixel parity claim.
- Source: WCAG contrast/reflow, public div purpose, theme role contract; derived user readability.
- Method: computed colors + WCAG contrast calculation, DOM scroll/Range bounds, viewed screenshots/RTL enlarged view; axe and manual semantics. No baseline comparison.
- Rows: visual, a11y, responsive, RTL, theme.

### TP-05 — interaction (state): native props/ref and transparent child input

- Scenario: native id/class/style/title/dir/lang/data-/aria-/role/ref props, onClick caller event; child button using mouse, Tab/Space and emulated touch; 10 repeated scheme updates.
- Expected: props/ref address actual div; custom style survives token merge; provider creates no spurious tab stop or inaccessible role; exactly one child action and one expected bubbled caller click per activation; focused child remains focused while only theme/mode props update; child is hit-testable.
- Exceptions: caller intentionally sets tabIndex/role/onClick; built Button owns press ripple/child semantics (not audited fully); no native div keyboard click promise.
- Source: explicit ComponentPropsWithRef<'div'> public type, server-scope purpose; derived preserving child interaction.
- Method: real browser events/focus/hit-test/event log plus aria snapshot/axe. Test child form semantics only as integration, not full Button audit.
- Rows: functional, behavioral, keyboard, touch, a11y, integration.

### TP-06 — integration (visual/state): automatic CSS and portal scope

- Scenario: harness importing only built public package, no manual library styles; custom host with built Popover default portal, nested Dialog→Popover, explicit external portal container.
- Expected: scope CSS/role probes work automatically; default portal mounts under nearest theme and inherits its representative color/type/shape/motion/breakpoint tokens; explicit external host inherits host theme. Native same-scope child and popup role probe agree, siblings unaffected.
- Exceptions: portal-owning component controls placement, focus and animation; those trajectories outside ThemeProvider audit. Explicit outside host intentionally changes theme.
- Source: explicit CSS-loading, architecture portal inheritance, breakpoint/motion documentation; CSS inheritance source.
- Method: inspect actual ancestors/computed variables and viewed open-overlay screenshot; interact one control then close, rapid reopen, resize; 3 engines representative portal paths. No full child motion signoff.
- Rows: integration, theme, visual, browser.

### TP-07 — integration: SSR / hydration / RSC boundary

- Scenario: production Next fixture existing server-created inline/style-sheet themes, streaming route if present; JS-disabled rendering; native Node and `--conditions=react-server` import `/theme-provider` built public entry.
- Expected: provider HTML/token scope and styled child content exist before browser JS; remains visually styled JS-disabled; hydration does not change scope or emit errors; exported provider import succeeds under react-server; emitted provider graph has no client directive, hooks, context, color generator, runtime CSS insertion dependency.
- Exceptions: interactive descendants can hydrate and portal mount after hydration; raw Node cannot emit CSS, paired bundler supplies it per docs. No global package tree-shaking budget claimed from dev Vite.
- Source: explicit AGENTS/architecture/CSS-loading/RSC contract, React Server Components docs.
- Method: production HTML HTTP + JS-disabled/normal real-browser comparison, console, native import/render and emitted static import-graph inspection; existing tests read only after discovery and audited for gaps. Existing success claims not oracle.
- Rows: SSR, RSC, integration.

### TP-08 — motion: static scope and media transparency

- Scenario: normal/reduced motion and live mode/theme changes, no child animations in isolated token probe.
- Expected: provider has no own finite or continuous animation or timed focus changes, root transforms remain none; color-only change is discrete with TP-03 stable geometry. CSS motion tokens inherit/reset independently; provider does not generate/insert style rules while changes occur.
- Exceptions: descendants may animate, caller adds class/style animation/transition, changed typography can reflow; expressive overshoot of children is not prohibited or independently approved here.
- Source: explicit context-free/static provider contract docs/motion; CSS color-scheme discrete animation type. Token values alone not animation correctness evidence.
- Method: root getAnimations, mutation observer style/rule count and shared actual-rectangle recording across real clicks in normal/reduced; static native sample screenshots viewed. No intermediate-pose claim because provider has no transition.
- Rows: motion, layout, behavioral, theme.

## Category coverage

| Category | IDs / applicability |
| --- | --- |
| geometry | TP-03 |
| layout | TP-03, TP-04 |
| motion | TP-08 static/no-own-motion; child trajectory QA NOT APPLICABLE to this owner |
| visual | TP-01, TP-02, TP-04, TP-06 |
| state | TP-01, TP-02 props/browser ownership; form validation/selection/disabled/loading NOT APPLICABLE to CSS div |
| interaction | TP-05; own roving focus/dismissal/gesture contracts NOT APPLICABLE |
| integration | TP-02, TP-06, TP-07 |

## Planned matrix and spatial envelopes

1. Built Storybook relevant theme/default story read from fresh index after discovery; light/dark screenshot and console.
2. Own immutable public-package harness: default, inline custom, class CSS custom, second nested custom, nested reset, sibling, token probes, caller native props/ref; all Chromium/Firefox/WebKit.
3. Boundary A: 320×640 actual CSS viewport, width-constrained parent, 200% text, long prose, RTL, resizing to 960×540, native mouse/keyboard/emulated touch and forced-colors (supported engine).
4. Boundary B: theme update/remove after 10 rapid changes; system live preference flips; normal/reduced motion geometry recordings; preserve focus and style-rule counts.
5. Portal integration: nearest custom theme, nested Dialog/Popover and explicit external container; sample tokens and ancestors, resize and reopen; child audit limited.
6. Production Next server/theme/style-sheet/streamed content: HTTP and JS-disabled + hydrated browser; native Node/react-server import and built graph inspect. No rebuild or test baseline update.

Spatial contract before observations: for color-only provider changes, root and plain child remain at their own starting x/y/width/height ±0.5px. Parent attachment remains ordinary normal flow (root x equals parent content x; width equals parent content width for bare no-border/padding scope). Child stays within root; no gap/overlap/overshoot is introduced. Portal entry trajectories belong to Popover/Dialog; verify settled usable surface/token inheritance only. Root no-animation means native interpolation required NOT APPLICABLE, not an unexecuted motion PASS. Resizing and changed font tokens legitimately alter flow; check reflow rather than fixed start bounds.

Open limits: no accessible MD3 web roles specification beyond shell; Figma parity excluded; arbitrary consumer CSS/theming and all possible token combinations cannot be exhaustively certified. Physical touch, assistive technology and canonical Linux baseline comparisons unexecuted. Standard/Expressive token transport is in scope; child spring behavior is not. No arbitrary performance threshold. Meaningful future feature proposals require independent user benefit, not checklist gaps alone.

## Inventory amendments

None. This initial file is immutable; discoveries/corrections append to report.md.
