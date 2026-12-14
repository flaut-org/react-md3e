# Third-party notices

Circular ProgressIndicator's fixed indeterminate choreography adapts matraic/m3e,
Copyright (c) 2025–2026 matraic, MIT License (licenses/m3e.txt).
Source revision: 10b8db2fcd0686e2b9c6753616194275fa50bdc8.
https://github.com/matraic/m3e/blob/10b8db2fcd0686e2b9c6753616194275fa50bdc8/packages/web/src/progress-indicator/CircularProgressIndicatorElement.ts
Timing, fixed easing and angular stages are adapted into build-time CSS. Flat uses one normalized
dashed SVG path instead of clipped half-arcs; wavy uses native CSS interpolation instead of its
JavaScript animation loop. No Lit or m3e runtime is included.

Toolbar's measurements and color-role mappings reference Google's Material 3 specifications,
Android Material Components token sets v34.0.0 (revision ca5b9e4ca22b23adc8f50e178f267793ac741ca4)
and AndroidX FloatingToolbar defaults (revision 1b7fa70578d3045e52d699228a6c9e4d6490cb87),
Copyright 2024–2026 The Android Open Source Project, Apache License 2.0. The React controllers
and CSS layout are independent implementations; no Android runtime source was copied. Exact source
links, differing reference defaults and web adaptations are recorded in docs/components/toolbar.md.

List's expansion indicator adapts Google's Material Icons keyboard_arrow_down SVG, licensed
under Apache License 2.0. The license is included in licenses/material-icons.txt.
Source revision: d3d4aca5a7cf50bc68bbd401cefa708e364194e8.
https://github.com/google/material-design-icons/blob/d3d4aca5a7cf50bc68bbd401cefa708e364194e8/src/hardware/keyboard_arrow_down/materialicons/24px.svg
The path is normalized to relative coordinates, its empty viewport path is omitted, and the
20px List glyph size, color, round backdrop and rotation come from our extracted List styles.

The separate `dist/theme.js` build includes Material Color Utilities 0.4.0 by Google LLC, licensed
under Apache License 2.0. The original license is included in
`licenses/material-color-utilities.txt`; source license comments are retained in the bundle. Source:
https://github.com/material-foundation/material-color-utilities

Button size, type-scale, and motion measurements reference AndroidX Material3 tokens, Copyright 2024
The Android Open Source Project, Apache License 2.0. Source revision and CSS adaptations are
documented in the repository's `docs/components/button.md`.

Linear ProgressIndicator's indeterminate animation parameters adapt MUI LinearProgress,
Copyright (c) 2014 Call-Em-All, MIT License. The original license is included in
licenses/mui-material.txt. The source revision is 5eb2eeeb399f5b4edfee73a77deabdbe8ebef275:
https://github.com/mui/material-ui/blob/5eb2eeeb399f5b4edfee73a77deabdbe8ebef275/packages/mui-material/src/LinearProgress/LinearProgress.js
Only the keyframe positions, easing and cycle timing are adapted. The React/SVG implementation,
typed CSS variables and track masking are independent; MUI and Emotion are not dependencies.

The 35 static Shape masks in dist/styles.css derive from AndroidX MaterialShapes, Copyright 2024
The Android Open Source Project, at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e, using
androidx.graphics:graphics-shapes-desktop:1.0.1 (Apache License 2.0). The license is included in
licenses/androidx-material-shapes.txt. The offline export adapter and provenance live in
scripts/shapes in the repository. No AndroidX geometry implementation runs in the browser.
Source: https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt

Motion spring sampling and ripple geometry/presentation adapt matraic/m3e,
Copyright (c) 2025–2026 matraic, MIT License. The full license is included in licenses/m3e.txt.
Source revision: 7520f333699ceeaaf9eb7704a54fe28e14cf08af.
https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/theme/SpringEasing.ts
https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/core/shared/primitives/RippleElement.ts
The spring sampler runs only in the separate server/build theme entry. Ripple uses precompiled CSS
and our React interaction controller; Lit, m3e elements and runtime stylesheet generation are not
package dependencies. Adaptations and verification are documented in the repository's docs/motion.md.
