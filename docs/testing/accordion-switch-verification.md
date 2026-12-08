# Accordion shared-edge transition — 2026-12-08

## Independent time-domain re-verification

Seven independent switch groups passed after a diagnostic canvas readback hint was corrected
(without filtering application warnings or changing assertions). Both schemes begin the 150ms
effect at accepted close; 190/280ms contact probes are exactly flat before the 500ms spatial endpoint.
Longer linear 600ms effects remain partial after 120ms content unmount and complete normally.

Native paint continuity around that unmount was inspected, not inferred from alpha alone:
nine actual screencast frames at approximately 16.67ms cadence had contact contrasts
16,16,15,14,14,13,13,12,12. Native hiding falls between the 14→13 frames; the largest adjacent change
is 1, not a lifecycle snap. Reversal, initial closed state, reduced motion and retained visual/theme
cases were also checked. Raw report/checklist and viewed-image inventory are under
`test-results/ui-review/accordion-switch-independent/`.

| Combined UI checklist  | Result        | Scope / limits                                                                        |
| ---------------------- | ------------- | ------------------------------------------------------------------------------------- |
| Functional correctness | PASS          | Accepted controlled switching and preserved original API/lifecycle checks             |
| Behavioral correctness | PASS          | Repeat/reversal, native hidden/unmount and unchanged focus/press semantics            |
| Visual correctness     | PASS          | Before/after/contact/native handoff images actually viewed; no late line pop          |
| Motion correctness     | PASS          | Both exact inherited schemes, effects/spatial independence, native intermediate poses |
| Layout stability       | PASS          | Paired rectangles, source-supported overshoot, retained interior/outer contours       |
| Accessibility          | PASS          | Native semantics/focus and retained axe checks; physical AT UNVERIFIED                |
| Keyboard interaction   | PASS          | Retained keyboard state/focus coverage and scoped controlled interactions             |
| Touch interaction      | PASS          | Existing emulated coverage; physical devices UNVERIFIED                               |
| Responsive behavior    | PASS          | Retained compact/RTL/fractional paint cases; no full device-matrix claim              |
| Integration            | PASS          | Production Next/Storybook, long effects through unmount and inherited overrides       |
| Theme compatibility    | PASS          | Standard/expressive and tested overrides/light/dark/reduced matrix                    |
| RTL                    | PASS          | Retained native custom-shape/compact/paint checks; no new RTL-specific runtime        |
| SSR and hydration      | PASS          | Parent production/streaming tests and initial scoped state checks                     |
| RSC compatibility      | PASS (parent) | Package/native graph checks; independent full RSC re-audit UNVERIFIED                 |
| Browser compatibility  | PASS (scoped) | Chromium 156.0.8078.4/macOS arm64; other engines/platforms UNVERIFIED                 |

The combined table credits parent integration separately from independent UI diagnostics; it is
not a claim that independent QA reran every package/bundler/server check. No unresolved component
violation remains in the executed transition scope; limitations at the end remain UNVERIFIED.

Original request: when controlled panel3 opens and panel2 closes, the panel1/panel2 seam remains
visible briefly and then disappears abruptly; make the disappearance smooth or imperceptible.

The supplied 14:19:42 recording (7.591667s,1346×260) was decoded and a 16-frame contact sheet was
actually viewed. The new [pre-test inventory](accordion-switch-invariants.md) and independent
discovery preserve the temporal requirements; earlier static-seam PASS is not reused for them.

## Cause and correction

Shared-edge paint previously depended on native panel hidden/unmount. Spatial springs can bring
surfaces into contact before that lifecycle endpoint, leaving a visible line until an abrupt
paint switch. The before-fix ACC-019 failed with a 6-channel contact difference against the
unchanged 1-channel bound; screenshots/video/trace remain in `accordion-switch-2026-12-08/before/`.

The corrected shadow layer is permanent. Two private CSS-registered numbers fade only the interior
shared edges, using inherited fast effects from the accepted open/closed state. An opaque outside
mask keeps the side silhouette continuous. Native backgrounds/content/hitboxes stay unmasked.
Default-spatial geometry, shared ripple and Base UI state/focus/hidden lifecycle remain unchanged.

The fade is not tied to hidden/unmount, so longer effects continue after shorter content motion.
Initial closed markup has no transition-triggering state change. Outlined borders preserve widths
and animate shared-edge color instead of changing geometry at the hidden boundary. Reduced motion
removes the finite fade. No JS animation timers, mirrored state, style observers or styling-only
client boundary were added; public props/tokens/classes are unchanged.

## Executed integration checks

Pinned Node.js 26.13.1 via asdf; native Chromium 156.0.8078.4/macOS arm64.

| Check              | Result | Evidence                                                                             |
| ------------------ | ------ | ------------------------------------------------------------------------------------ |
| Package build      | PASS   | Static layered CSS, declarations and native/bundler graphs                           |
| Production Next    | PASS   | New controlled single-open consumers for both schemes and120ms spatial/600ms effects |
| Storybook          | PASS   | Built Controlled consumer for source-like switching                                  |
| Type consumers     | PASS   | Library, Next, tooling, NodeNext/Bundler without skipLibCheck                        |
| ESLint             | PASS   | No new rule exceptions                                                               |
| Package validation | PASS   | 3075 packed files, no runtime styling/generator leakage                              |
| Full unit suite    | PASS   | 738 passed; no failures/skips                                                        |
| Scoped Chromium    | PASS   | 18 passed, no retries/skips; ACC-019/020 plus retained appearance/API/ripple checks  |
| UI registry/policy | PASS   | Exact links, no focused/skipped/expected-failure tests                               |

ACC-019 uses real 2→3 pointer input, native before/after contact pixels at a late230ms geometry
pose, both schemes, retained images and paired rectangle recordings. ACC-020 requires intermediate
fade alpha after a120ms content unmount with600ms effects, then checks the settled result and
immediate reduced-motion alternative. Original fractional seam/contour, hover, ripple and state/
SSR/overlay tests remain enabled. No baseline images were created or approved.

The implementation reviewer actually viewed the user contact sheet, failing-before image,
corrected late-contact image and fade-after-unmount image. The native body/spatial recordings
retain0.5px numeric tolerance, <=100ms rAF cadence and source-supported gutter overshoot.

Raw implementation evidence: `test-results/ui-review/accordion-switch-2026-12-08/`.
Independent discovery/results/report: `test-results/ui-review/accordion-switch-independent/`.

**UNVERIFIED:** unexecuted browser engines/OSes, physical devices and assistive technology,
Figma/exact source-video playback parity, complete unfiltered browser/bundler matrix and remote CI.
No physical velocity-preserving spring retargeting is claimed.
