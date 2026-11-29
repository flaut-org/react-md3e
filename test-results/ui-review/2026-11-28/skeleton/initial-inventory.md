# Skeleton — initial UI invariant inventory (immutable v1)

Saved: 2026-11-28 21:25 UTC, before any Skeleton UI observation or existing Skeleton test results.
Reviewer: independent component agent `/root/qa_skeleton`.
Task: comprehensive independent audit/backlog only, Skeleton ownership only; original request in
`../orchestration/original-user-request.md`, execution contract in `../orchestration/agent-brief.md`.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Observed uncommitted metadata: another agent's `.github/ISSUE_TEMPLATE/`; no product changes made here.
Read AGENTS.md, README.md, architecture, QA workflow/report template, UI QA config, public Skeleton
types/design contract, shared motion/spatial utilities. No source implementation, Skeleton tests,
screenshots, traces or outcomes read. Independence limitation: shared `docs/motion.md` includes
implementation verification claims; those were incidentally exposed while reading common motion
documentation. They do not establish Skeleton correctness. Public Skeleton documentation includes
implementation descriptions; only the stated API/behavior is treated as an explicit contract.

## Six discovery bases / actual references

| Basis | Sources/access and expected constraints |
| --- | --- |
| Official specification | `https://m3.material.io/components` accessed 2026-11-28: JavaScript-only text unavailable. No official standalone MD3 Skeleton is identified by local design contract. No Figma inspected; no parity claim. HTML Living Standard `https://html.spec.whatwg.org/multipage/interaction.html#the-inert-attribute` (updated 2026-11-27), WAI-ARIA 1.2 `https://www.w3.org/TR/wai-aria-1.2/#aria-hidden` (2023-06-06), and Media Queries 5 `https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion` (2026-02-19 WD) accessed by web tooling. Web standards define native hidden/inert/decorative semantics and motion preference; no AndroidX Skeleton prescription available. |
| Component purpose | Decorative stand-in while app content loads: reserve predictable space without leaking dummy content, taking focus or falsely announcing completion/status. Derived rationale. |
| Public contract | `docs/components/skeleton.md`, `packages/react-md3e/src/components/skeleton/skeleton.types.ts`, current HEAD: text default / rectangular / rounded / circular; pulse default / wave / false; CSS-native width and height; native span attrs/ref; children hidden while sizing; aria-hidden and inert; reduced motion stops animation; forced colors preserves boundary; root and subpath imports; server compatible. |
| Spatial relationships | Stand-in stays in its parent flow, optionally occupies 100% available inline size; adjacent content stays fixed during pulse/wave. Paint may sweep inside its silhouette but must not spill across neighbor controls. Known-size replacement should leave reference sibling aligned; consumer-owned size mismatch may legitimately shift layout. |
| Expected user interactions | Decorative element has no interaction owner. Keyboard traversal, click/tap and programmatic focus must not activate hidden children; app region owns loading/status and load/retry controls. Resize and repeated loading/content replacement remain consumer actions. |
| General UI quality | Decorative placeholders need coherent shapes across light/dark/forced colors, no unintended text or interaction; 320px viewport, RTL and larger surrounding text must not break size-respecting flow. Decorative contrast has no invented 3:1 requirement. Native semantics use equivalent bare HTML controls as a discriminator, including `hidden`. |

## Anatomy / state / input map

One passive span-like paint surface; optional hidden children provide intrinsic size. CSS owns
pulse/wave presentation. Props choose variant, sizing, animation, native attributes/ref; consumer
owns loading/completed/error state and replacement lifecycle. Inputs: no Skeleton action; keyboard,
mouse/touch, focus APIs and resize are robustness probes. Surrounding status, before/after buttons,+fixed card region and sibling marker provide integration observations.

Core journeys: initial loading -> content; return to loading/retry; animation preference changes;
intrinsic child placeholder; narrow responsive parent; larger text/RTL/forced colors. Error messaging
and status announcement remain app responsibilities. No modal/nested overlay lifecycle exists here;
a static placeholder inside a constrained/popover-like region is sufficient integration scope.

Legitimate counterexamples: fixed width larger than parent is a consumer-selected overflow, not an
automatic defect; non-square circular sizing may create an ellipse; text shape can visually compress
without proving wrong reserved line height; consumer changes to dimensions may shift layout; no
required spring/overshoot for continuous decorative effects; no built-in live region required.

## Invariants (v1)

All CSS-pixel geometry tolerances are **0.5px**, chosen for fractional layout/rounding, not measured
implementation. Motion recorder: real clock, >=30 paired samples per 1200ms observation (>=60 over
2400ms), no truncation, max rAF gap <=100ms for a sampled-motion PASS. Native frames/screenshots
must show actual intermediate paint/opacity for normal motion; adequate callbacks alone cannot.
Larger gaps trigger native video review and limited claims. Browser variation is allowed within
these independent geometric bounds; raster comparisons are explanatory, not new baselines.

| ID / category | Scenario / expected outcome | Exceptions / source class | Method and decision criteria |
| --- | --- | --- | --- |
| SK-01 geometry (layout) | Non-text variants with width=160 height=40 reserve/paint 160x40 CSS px (±0.5); CSS `100%` and `calc(...)` resolve against a known parent; zero dimensions do not create positive minimum content space. | Text paint may compress; deliberate consumer CSS overrides excluded. Explicit sizing API; derived predictable placeholders. | Real bounding rects/reference parent and bare span size controls in Chromium/Firefox/WebKit; computed props and viewed images support only tested cases. |
| SK-02 visual (state/layout) | Optional element AND plain-text children remain visually hidden but supply intrinsic size when no size is supplied. No readable dummy label, input, link, or button should be painted. | Child intrinsic dimensions can legitimately differ from desired final content; docs explicit, independent decorative-purpose rationale. | Visible screenshot closeups + child/ancestor visibility and geometry. Plain text plus button, multiline long text, comparable bare content. Any legible child is FAIL; inability to judge remains UNVERIFIED. |
| SK-03 interaction (state/accessibility) | Skeleton and its children are excluded from tab sequence and programmatic focus; mouse/emulated touch cannot activate hidden child. `aria-hidden=true`, inert, no built-in loading role; surrounding status remains accessible. | Consumer explicitly defeating decorative attributes is not a default guarantee. HTML inert + ARIA + docs explicit. | Real Tab/Shift+Tab, click/tap coordinate, focus attempt, event log, ariaSnapshot/axe. Zero hidden-child activations and no hidden focus; physical AT outside scope. |
| SK-04 motion (geometry/layout) | Default pulse/wave normally produces an intermediate visual effect, while actual root rectangle and adjacent marker remain fixed ±0.5px for full observation; wave is clipped to skeleton silhouette. | Continuous paint not finite spring motion; texture may enter/exit silhouette internally. No overshoot outside parent surface is justified. Explicit animation API, derived spatial purpose. | Shared recordMotion + analyzeSpatialConstraints/expectSpatialConstraints actual paired rects; >=2400ms normal recording to see cycle; native video frames/opacity series. Check nontruncation/cadence. No transform-only PASS. |
| SK-05 motion (state/visual) | animation=false has no ongoing CSS animation; reduced-motion suppresses both pulse and wave and keeps decorative surface visible/stationary. | No finite transition expected from static span; custom consumer animation excluded. Docs explicit; MQ5 preference. | Animate/false/preference switch; sample animation state and opacity/rects with actual viewed normal/reduced frames. |
| SK-06 visual (integration) | Rectangular has unrounded geometry; rounded uses perceptible corners; circular square input has symmetric rounded silhouette; text suggests line placeholder. Light/dark and nested themes preserve a perceivable decorative shape; forced colors retains boundary. | No exact official Skeleton tint/radius/pixel oracle, no decorative contrast minimum; token-level MD3 parity UNVERIFIED. Docs shape/tint/forced-colors explicit + derived usefulness. | Viewed variant/theme/forced-colors contact evidence, computed radius/color/outline as supporting measurements. No exact pixel matching to unavailable design. |
| SK-07 state (integration/native) | Accepted ordinary native `hidden` hides the span and removes its layout box like bare `<span hidden>` absent consumer display override. ref points to mounted span; id/data attr forward. | `hidden=until-found` separately native behavior, not promised specific styling; deliberate consumer CSS overrides excluded. Public native-span attrs + HTML hidden standard explicit. | Compare bare span controls and Skeleton for hidden false/true; actual boxes, screenshots and marker shift, not attribute alone. |
| SK-08 layout (integration) | Width=100% stays within 180px/320px constrained parent (±0.5) and tracks responsive parent changes; matched-size rectangular replacement keeps sibling marker coordinates fixed ±0.5 during 10 rapid toggles. No new horizontal page overflow at 320px/RTL/larger text. | Consumer-sized >parent may overflow; intrinsic long-content wrapping may grow height rather than truncate. Derived reservation rationale + native sizing contract. | Resize, 200% surrounding font, RTL; shared paired geometry recording, events/focus, viewed narrow image. Fixed-size matching loaded control tests only library contribution. |
| SK-09 integration | Built root/subpath consumers work with extracted styling. Production `/essentials` server HTML contains Skeleton before client hydration and no Skeleton-owned client boundary; no hydration error. | CSR harness alone cannot prove RSC/tree-shaking; broader bundle optimization is out of scope. Docs/AGENTS explicit server contract. | Built Storybook real browser; source/HTTP production fixture route if present; compare no-JS HTML and hydrated page, package artifact graph review. Unavailable route/boundary evidence stays UNVERIFIED. |
| SK-10 integration (state) | Across bounded render/resize/loading loops and Chrome/Firefox/WebKit, no component-attributable console errors, leaked focus/child events or broken final variant/animation state. | App/Vite/global unrelated diagnostics retained separately. Derived integration usability. | Browser console/pageerror logs, 10 toggles + animation/variant updates, keyboard/mouse/touch and final DOM evidence; one finite matrix, no arbitrary perf budget. |

| Invariant category | Coverage |
| --- | --- |
| geometry | SK-01, SK-04, SK-08 |
| layout | SK-01, SK-02, SK-04, SK-08 |
| motion | SK-04, SK-05; finite transitions/expressive overshoot NOT APPLICABLE because Skeleton only owns continuous paint effects |
| visual | SK-02, SK-05, SK-06 |
| state | SK-02, SK-03, SK-05, SK-07, SK-10; controlled/uncontrolled widget state NOT APPLICABLE |
| interaction | SK-03, SK-07; no intrinsic action/dismissal/selection contract |
| integration | SK-06 through SK-10 |

## Planned finite matrix / spatial contracts

1. Built Storybook Skeleton story in Chromium; establish actual rendered scope, normal-motion images.
2. Isolated public-built-package harness, all variants/defaults; numeric/CSS/zero sizing; intrinsic
   plain text, button and long multiline children; native hidden and bare span control (boundary).
3. Light/dark/nested theme, RTL, 320px viewport, constrained 180px parent, 200% text, resize (boundary).
4. Native keyboard/mouse/emulated-touch suppression and app controls; axe + manual semantic/focus.
5. Pulse/wave/false, normal and reduced motion, real-clock paired geometry and native video frames;
   preference switching plus rapid matched loading/content toggles. No clock fixture used initially.
6. Run focused equivalent harness checks in Firefox and WebKit; record versions. Firefox isolated
   CFFIXED_USER_HOME workaround is environment-only. No physical touch/AT claim.
7. Production server fixture `/essentials`, no-JS SSR then hydration and built artifact boundary review.

For normal pulse/wave, root and fixed parent stay coincident at same x/y/width/height; root remains
contained, sibling gap remains its initial consumer-authored value. Allowed painted effect travels
only inside silhouette; no root spatial overshoot. For replacement, root disappears immediately and
matched loaded box takes its place; first following marker stays at the original y ±0.5. No user
animation is added by the fixture. Reduced mode keeps same bounds with no moving paint.

Open/source limits: MD3 JS page inaccessible to text browser; no independent exact Skeleton MD3
token prescription/Figma target. No requirement registry Skeleton IDs found in quick name search;
local SK IDs used. RSC/hydration, actual browser capacities and paint cadence are pending evidence.
No baseline update/signoff; no implementation edits or existing tests run before this inventory.
