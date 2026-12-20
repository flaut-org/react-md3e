# Accordion shared-edge transition, 2026-12-08

When panel 3 opened and panel 2 closed, the line between panels 1 and 2 disappeared abruptly after
a delay. The requirement was a smooth or imperceptible change. The reviewer inspected a 16-frame
contact sheet decoded from the 14:19:42 recording, which lasted 7.591667 s at 1346 × 260.
The [pre-test inventory](accordion-switch-invariants.md) and independent review defined timing
criteria separately from the [earlier static checks](accordion-feedback-verification.md).

## Independent timing checks

Seven independent groups of switch tests passed after a correction to the canvas readback hint.
No assertion changed and the reviewer did not filter application warnings. Both schemes started
the 150 ms effect as soon as the consumer accepted the close. At 190 ms and 280 ms, contact probes
were flat, before the 500 ms spatial transition ended. A linear 600 ms effect continued past the
120 ms content unmount and finished normally.

The reviewer inspected nine native frames about 16.67 ms apart. The contact contrast values were
16, 16, 15, 14, 14, 13, 13, 12, and 12. The browser hid the panel between the last 14 and the first 13.
The largest change between adjacent frames was 1. The review also covered reversal, initial closed
state, reduced motion, and the earlier visual and theme cases. The report, checklist, and list of
inspected images were recorded under `test-results/ui-review/accordion-switch-independent/`.

| Combined UI checklist  | Result        | Scope / limits                                                                        |
| ---------------------- | ------------- | ------------------------------------------------------------------------------------- |
| Functional correctness | PASS          | Accepted controlled switching and preserved original API/lifecycle checks             |
| Behavioral correctness | PASS          | Repeat/reversal, native hidden/unmount and unchanged focus/press semantics            |
| Visual correctness     | PASS          | Inspected before, after, contact, and handoff images. No delayed line disappearance.  |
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

The table combines integration checks with independent UI diagnostics. The independent reviewer
did not repeat every package, bundler, or server check. No unresolved component violation remained
in the tested transitions. The limits below remain UNVERIFIED.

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

| Check              | Result | Evidence                                                                            |
| ------------------ | ------ | ----------------------------------------------------------------------------------- |
| Package build      | PASS   | Static layered CSS, declarations and native/bundler graphs                          |
| Production Next    | PASS   | Both schemes and a controlled case with 120 ms spatial and 600 ms effects           |
| Storybook          | PASS   | Built Controlled consumer for source-like switching                                 |
| Type consumers     | PASS   | Library, Next, tooling, NodeNext/Bundler without skipLibCheck                       |
| ESLint             | PASS   | No new rule exceptions                                                              |
| Package validation | PASS   | 3075 packed files, no runtime styling/generator leakage                             |
| Full unit suite    | PASS   | 738 passed; no failures/skips                                                       |
| Scoped Chromium    | PASS   | 18 passed, no retries/skips; ACC-019/020 plus retained appearance/API/ripple checks |
| UI registry/policy | PASS   | Exact links, no focused/skipped/expected-failure tests                              |

ACC-019 used pointer input to switch from panel 2 to panel 3. It compared native contact pixels
before and after the fix at 230 ms in both schemes. The run retained images and paired rectangles.
ACC-020 checked the intermediate opacity of a 600 ms effect after the content unmounted at 120 ms.
It also checked the final state and immediate reduced-motion alternative. Existing fractional-edge,
contour, hover, ripple, state, server rendering, and overlay tests remained enabled. No baseline images
were created or approved.

The implementation reviewer inspected the contact sheet, original failure, corrected contact,
and fade after unmount. The recordings kept the 0.5 px tolerance, maximum 100 ms frame gap, and
source-supported gutter overshoot.

Raw implementation evidence: `test-results/ui-review/accordion-switch-2026-12-08/`.
Independent discovery/results/report: `test-results/ui-review/accordion-switch-independent/`.

**UNVERIFIED:** unexecuted browser engines/OSes, physical devices and assistive technology,
Figma/exact source-video playback parity, complete unfiltered browser/bundler matrix and remote CI.
No physical velocity-preserving spring retargeting is claimed.
