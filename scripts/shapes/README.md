# Regenerate Material shape paths

Normal package builds use the [checked-in contours](../../packages/react-md3e/src/tokens/shape-paths.generated.ts).
You need Java and Kotlin only to update the contours after a source change.

## Source and output

[ExportShapes.kt](ExportShapes.kt) adapts AndroidX
[MaterialShapes.kt at `89d9aa6`](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt)
under Apache 2.0. See the [third-party notices](../../packages/react-md3e/THIRD_PARTY_NOTICES.md).

The exporter removes Compose UI functions, substitutes local 2D operations for `Offset` and `Matrix`,
and uses `map` instead of `fastMap`. It retains the coordinates, corner rounding, repetitions, reflections,
and rotations. Google's graphics-shapes JVM library rounds and normalizes the cubic contours.
The exporter writes coordinates to six decimal places.

`<Shape morph={false} />` uses the static SVG masks. For CSS transitions, the
[build-time sampler](../../packages/react-md3e/src/styles/shape-morph.ts) derives compatible 256-point polygons
with consistent winding, starting points, and sharp corners. No geometry library runs in the browser.

## Prepare the tools

The reference export used Zulu OpenJDK 21.0.6, JetBrains' Kotlin compiler 2.1.20, and two artifacts from Google's Maven repository:
`androidx.graphics:graphics-shapes-desktop:1.0.1` and `androidx.collection:collection-jvm:1.5.0`.
You can use a temporary installation without changing asdf or system settings.

Check the downloaded artifacts against these SHA-256 values:

| Artifact                          | SHA-256                                                          |
| --------------------------------- | ---------------------------------------------------------------- |
| Kotlin compiler 2.1.20 ZIP        | a118197b0de55ffab2bc8d5cd03a5e39033cfb53383d6931bc761dec0784891a |
| graphics-shapes-desktop 1.0.1 JAR | f305c1e1ac3eb7d20e54550f48e07b56a96951473dd3fe7bb8913ed0cd3a5e91 |
| collection-jvm 1.5.0 JAR          | 70b35924e4babcdffa37d0e575ee039c56a2d97123342624c48b603233704341 |

## Run the exporter

1. Set `JAVA_HOME` to the JDK directory and `KOTLIN_HOME` to the extracted compiler directory containing `lib/kotlin-stdlib.jar`.
   Set `JAR_DIR` to the directory that contains both JAR files.
2. From the repository root, run:

   ```sh
   asdf exec node scripts/shapes/generate.mjs \
     "$JAVA_HOME/bin/java" \
     "$KOTLIN_HOME" \
     "$JAR_DIR/graphics-shapes-desktop-1.0.1.jar" \
     "$JAR_DIR/collection-jvm-1.5.0.jar"
   ```

3. Check that [the public shape names](../../packages/react-md3e/src/tokens/shape-variants.ts) match the Kotlin export list.
   The [generator](generate.mjs) expects 35 contours. It formats the output and writes only changed content.
4. Follow the [UI quality workflow](../../docs/testing/ui-quality.md) to inspect the rendered gallery.
   Run `npm run check`.
