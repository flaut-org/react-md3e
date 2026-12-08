# Accordion presentation feedback — 2026-12-08

The later14:19 controlled-switch report exposed a separate temporal seam issue. Its correction
and fresh discovery/results are in [accordion-switch-verification.md](accordion-switch-verification.md);
the earlier static/lifecycle results below are retained as historical scope.

Scope: the user's adjacent-panel outlines/grey-band report, expanded-header hover behavior and
correct inheritance of the library's animations. This follow-up supersedes the earlier broad
visual result for these specific relationships; the original report/inventory remains preserved.

## Sources and criteria

The two supplied screenshots and the 5.986667s, 1418×962 screen recording were inspected through
native decoded frames. The live M3E reference was inspected again. The dated discovery amendment
in [accordion-invariants.md](accordion-invariants.md) precedes the new implementation UI checks;
independent QA derives its own criteria under `test-results/ui-review/accordion-feedback-independent/`.
The existing [motion contract](../motion.md) supplies scheme, override and ripple expectations.

- Contiguous closed panels share outside corner ownership; an expanded panel is fully rounded.
- Native closed surfaces have no artificial separator or overlapping shadow/outline band.
- Expanded header hover adds no tint; collapsed hover, keyboard focus and deliberate press remain.
- Default-spatial timing/easing reaches height, header, gutters and icon; fast-effects reaches the
  state layer. Standard/expressive, ancestor/system and component-tail overrides remain distinct.
- Shared ripple has a full-header surface and its reference carrier timing, without duplicate
  solid pressed feedback; reduced motion retains static feedback.

## Corrections and retained investigation

All three original presentation regressions failed before the first fix. New checks are ACC-014
through ACC-018 in the requirements registry. Before-fix images/traces remain under
`test-results/ui-review/accordion-feedback-2026-12-08/before/` and `ripple-before/`.

The first fix removed the broad overlap illusion but exposed fractional raster seams. Native
same-image sampling separated actual paint defects from color-space/capture explanations: an
initial one-pixel row differed by 13 channels, and an independent true-layout half-pixel control
later differed by 10. Neither failure was ignored or accepted through a relaxed threshold.

Only a transparent private shadow layer is now masked; native background/content/hitboxes are
unmasked. A one-CSS-pixel interior shadow guard avoids shared-edge raster coverage. Tests exercise
true layout phases 0, 0.25, 0.5 and 0.75px with the unchanged maximum one-channel difference.
Outlined surfaces remove shared horizontal borders; outside outline and corners remain intact.
The public `accordionTokens.boxShadow` controls ordinary and joined elevation paint.

Independent DPR 1/3 image review then caught tiny gaps in the outside elevation from a guard that
also cut the side strips. That remained a visual FAIL despite flat body pixels. The final concave
shadow masks guard only the interior shared edge and preserve complete outside-left/right strips.
An additional regression failed against the prior build (`outside-before/`) and now requires actual
outside elevation paint at both sides across all five near-seam rows in the default light fixture.
Body flatness and outside-contour continuity are verified together, not substituted for one another.

Settled eligibility follows actual hidden/absent Base UI panels, including lazy/unmounted content,
not a mirrored state or an ending marker that can arrive one frame later. Separate `:has()`
predicates preserve that contract without invalid nested `:has()` selectors.

The shared ripple regression failed with zero ink because Summary's private surface lacked its
zero-outline inset. It now occupies the whole header and uses the existing controller/class/timing;
no second solid pressed layer is stacked while ink exists. No shared hook or theme sampler changed.

Raw failures, native seam controls, source-video frames, motion JSON and viewed images remain in
the two review directories above. No baseline images were added or approved.

## Verification scope

Executed commands/results and independent checklist are recorded below. Browser
evidence is native Chromium on macOS arm64, not a claim of all-engine or Figma parity. Geometry
criteria retain 0.5 CSS px tolerance, complete paired recordings, <=100ms rAF gaps and actual
intermediate poses. Gutter maxima derive from 16px times the generated spring peak; monotonic
override easings use 16px. Positive permitted spring overshoot is not classified as a defect.

**UNVERIFIED:** other browser engines/OSes, physical touch and assistive technology, exact Figma/
official standalone MD3 Accordion parity, complete cross-component/bundler matrix and remote CI.

## Executed integration checks

All commands use the pinned Node.js 26.13.1 runtime through asdf.

| Check                  | Result | Actual evidence                                                                 |
| ---------------------- | ------ | ------------------------------------------------------------------------------- |
| Package build          | PASS   | Build-time CSS and ESM/declaration/native graphs                                |
| Production Next build  | PASS   | Original acceptance route and focused `/accordions/appearance` consumer         |
| Storybook build        | PASS   | Built public-package stories used by independent QA                             |
| Type consumers         | PASS   | Library, Next, tooling, NodeNext and Bundler without skipLibCheck               |
| ESLint                 | PASS   | Final lint/fix run with no warnings; no rule exceptions added                   |
| Package validation     | PASS   | 3075 packed files, no tests/generator/style runtime leakage                     |
| Full unit suite        | PASS   | 738 passed, zero failures/skips                                                 |
| HTTP integration       | PASS   | 16 passed, including server/client/streaming boundaries                         |
| Scoped browser suite   | PASS   | 16 passed; `contour-verified/` retains native images, motion and trace evidence |
| Customization drift    | PASS   | 90-component generated reference checked                                        |
| UI contract validation | PASS   | Exact requirement links and no skipped/focused/expected-failure tests           |

Main browser evidence includes light/dark/outlined native seam pixels at all four true-layout
phases with unchanged one-channel tolerance; outside/expanded/square/custom RTL corners; pointer
hover and keyboard focus; standard/expressive and system/component-tail timing/easing inheritance;
paired geometry with permitted overshoot; reduced-motion/static press; native full-header ripple;
and all original state/lifecycle/SSR/overlay integration checks.

The implementation reviewer actually viewed the supplied-video reference frames 1/3, initial seam
failure, corrected closed/outlined groups, expanded-hover state, intermediate standard-motion frame
and final pressed-ripple image. Image existence alone is not counted as visual evidence. No visual
baselines were created, changed or approved.

## Independent re-verification

The independent reviewer retained the original failures and confirmed the final interior/contour
fix through native DPR 1/3 images and pixels. All 25 light/dark/outlined/square/20px-RTL × natural/
0/0.25/0.5/0.75-layout cases passed the unchanged one-channel body-seam limit. Outside side shadows
no longer have hard gaps; both sides retain actual paint on all sampled rows. Visible kept,
unmounted and lazy closing bodies preserve complete elevation, including the pre-ending-marker frame.

Both exact motion schemes, ancestor/system and component overrides, reduced motion, keyboard focus,
hover and public shadow overrides were independently exercised. Carrier/fade/geometry and explicit
disableRipple/reduced/disabled public-consumer checks passed. Scoped native animation names and
temporary touch `:active` state were investigated as diagnostic-oracle issues, not silently treated
as component failures or hover feedback. Source failures and justified amendments remain preserved.

The combined checklist credits both parent integration and independent UI evidence; independent
feedback QA did not repeat the full package/RSC graph audit.

| UI checklist           | Result        | Scope / limits                                                                          |
| ---------------------- | ------------- | --------------------------------------------------------------------------------------- |
| Functional correctness | PASS          | Original values/events/lifecycle and current paint/token behavior                       |
| Behavioral correctness | PASS          | Repetition, accepted/rejected state, closing lifecycle and press cancellation           |
| Visual correctness     | PASS          | Source/final/intermediate images actually viewed; interior and outside contours checked |
| Motion correctness     | PASS          | Both inherited schemes, overrides, native intermediate poses and shared ripple          |
| Layout stability       | PASS          | Paired native geometry, permitted overshoot, no separation/overlap and fractional paint |
| Accessibility          | PASS          | Native semantics, focus and zero axe violations; actual AT UNVERIFIED                   |
| Keyboard interaction   | PASS          | Summary activation, visible focus, hidden-content skip and existing nested restoration  |
| Touch interaction      | PASS          | Emulation only; native transient pressed feedback distinguished from settled hover      |
| Responsive behavior    | PASS          | Compact/large-text inherited coverage and actual fractional/DPR paint controls          |
| Integration            | PASS          | Production Next/Storybook, public overrides, nested controls and server streaming       |
| Theme compatibility    | PASS          | Light/dark, standard/expressive, overrides and forced-color shadow suppression          |
| RTL                    | PASS          | Existing compact interaction and custom-shape seam/contour cases                        |
| SSR and hydration      | PASS          | Production native/deferred IDs and console-clean interaction                            |
| RSC compatibility      | PASS (parent) | Native package/RSC checks; independent feedback re-audit remains UNVERIFIED             |
| Browser compatibility  | PASS          | Chromium 156.0.8078.4 on macOS arm64 only; other engines/platforms UNVERIFIED           |

No unresolved component defect remains in the independently executed feedback scope. Full raw
report/checklist and the exact viewed-image list are under
`test-results/ui-review/accordion-feedback-independent/`. Limits above remain UNVERIFIED, not
inferred from the passing scoped checks.
