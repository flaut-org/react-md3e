# Contract amendments retained before follow-up controls

2026-11-28T21:32:20Z; after v1 observation, before focused controls/native-video review.

1. Source access update: web extraction returned cache misses for AndroidX commit `89d9aa6...` but direct read-only HTTPS curl succeeded at 21:30Z, preserving `MaterialShapes-89d9aa6.kt`. The source states normalized RoundedPolygons and exposes the expected catalog. This improves catalog/provenance reference access, without establishing an independent raster match or changing any threshold.

2. SH-I2 clarification triggered by WebKit: after keyboard Enter on programmatically focused external native button, focus remains `change`; after Tab and mouse click, focus may be body. Competing explanations are Shape focus interference versus platform-native control policy. HTML 6.6.2 explicitly allows user agents/user preferences to determine sequential and click focusability (https://html.spec.whatwg.org/multipage/interaction.html#focus). Therefore `external control retains focus` applies when the native equivalent is focusable under that input/platform; Shape must not itself steal focus. Original observation is preserved in `raw/webkit.json`. A bare-button baseline and a fully qualified Alt+Tab control will discriminate; no Shape behavior is approved before that control.

3. Scope limit: nested overlay final-focus differences are owned by Dialog/Popover and are routed to the parent for cross-owner triage. Shape integration signoff covers visible/contained/named imagery, theme inheritance and lack of Shape-owned focus movement, not independent parent focus restoration.
