---
'@flaut-travel/react-md3e': patch
---

Fix circular indeterminate progress animation: synchronize flat arc endpoints with monotonic winding, hide its remaining track, and restore the separate slower wavy choreography. Preserve CSS-only animation, native slots, and static reduced-motion indicators.

Synchronize track visibility in slot owner state, the root data marker, and the trackHidden class while retaining the mounted track slot.
