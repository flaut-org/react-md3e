# Accordion controlled-switch discovery — 2026-12-08 12:29 UTC

Scope: user video Screen Recording 2026-12-08 at 14.19.42.mov (7.591667s,1346×260) and request
to remove the delayed, abrupt seam disappearance when panel2 closes while panel3 opens.
Reviewer /root, current feat/accordion worktree. Saved before new implementation UI checks.
Prior endpoint QA and the user's regression description are known; no blind-history claim.

## Sources and six discovery bases

- Explicit current user requirement: disappearance must be smooth or imperceptible, not delayed
  until native panel hidden/unmount. Source recording is bug evidence, not a target animation curve.
- Existing APG accordion semantics and component purpose: independent/single-open controlled
  disclosure must keep keyboard/focus/state behavior; no new interaction API is needed.
- Public contract and docs/motion.md: default spatial for geometry, fast effects for color/elevation,
  both generated schemes and inherited overrides, reduced-motion removal of finite transitions.
- Spatial relationships: first/closing second/opening third remain in block flow; background/body/
  hitboxes never masked, outer side elevation continuous, no visible shared-edge stripe after join.
- Interactions: real2→3/3→2/2→1 input, repeated/early reversal, held press distinct from hover,
  controlled accept/reject and native hidden/unmounted/lazy lifecycle remain coherent.
- General quality: no late flicker, initial closed flash, contour notch, visible alias seam or
  disappearance of focus/body content. Native pixels/frames and actual timing are needed.

The prior requirement to keep the full shared-edge shadow while a closing body is still native
visible is explicitly superseded: this user requests an early continuous fade. Content itself
remains unmasked. Outside contour and settled seam criteria are retained, not relaxed.

## Pre-test invariants

| ID      | Category           | Expected behavior / method / exceptions                                                                                                                                                                                                                                                                                                                                                         |
| ------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ACC-019 | motion/visual      | On accepted2→3 switch, the first/second shared-edge shadow starts fading immediately using inherited fast effects, not at hidden/unmount. At default150ms effects, the contact region is settled/flat before the late500ms geometry endpoint. Native first-surface pixels at contact match settled background within1 channel; record intermediate frames and preserve failing-before evidence. |
| AS-02   | integration/state  | Different effects/spatial durations cannot cancel the edge fade at native hidden; a longer effect continues continuously after a shorter height transition. Initial closed SSR/hydration does not animate or flash shared-edge ink. Verify kept/unmounted/lazy and repeated/reversed controlled inputs.                                                                                         |
| AS-03   | geometry/layout    | Preserve actual per-frame heading/panel attachment, inline alignment, icon containment and non-occlusion. Shared spatial curves may overshoot gutters by their generated peak; no unsupported monotonic geometry constraint.0.5px numeric tolerance, <=100ms paired rAF gaps, nontruncated real-clock records with intermediate poses.                                                          |
| AS-04   | visual/interaction | Retain quarter/half-pixel body seams and continuous outside-left/right shadows at DPR1/3, positional/expanded/square/RTL corners, expanded hover0, collapsed hover and keyboard/press feedback. Existing native pixel criteria remain unchanged.                                                                                                                                                |
| AS-05   | motion/integration | Both schemes inherit default-spatial geometry and fast-effects fade; overrides apply to their intended roles. Reduced motion makes both immediate without a late lifecycle pop. No JS timers, style observers, mirrored state, runtime rule generation or new client boundary for styling.                                                                                                      |

Anatomy/state map: root/header/panel and existing private shadow paint. Expansion owner remains
Base UI; consumer state coordinates the three roots. Geometry and mask alpha are CSS concerns.
Allowed exceptions: deliberate native pressed/ripple state, source-supported spatial overshoot,
consumer-supplied timing/skin overrides and imperceptible<=1-channel raster rounding.

Plan: production controlled fixture plus built Storybook Controlled; expressive/standard,
normal/reduced, light/dark, differing timing overrides, real pointer/keyboard, reversal, kept and
unmounted content. Observe seam paint before, during, near contact and after native hidden, not
only final screenshots or computed transition names. Figma, physical devices/AT and unexecuted
engines stay UNVERIFIED. Independent QA saves a separate fresh inventory before fix observation.

## Verification record

The [controlled switch results](accordion-switch-verification.md) record the original failure,
the correction, and the limits of independent testing.
