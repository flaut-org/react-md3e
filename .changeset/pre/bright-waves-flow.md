---
'@flaut-travel/react-md3e': patch
---

Fix linear ProgressIndicator painting in WebKit. Wavy fills retain their moving crests and both
indeterminate passes leave transparent gaps in the track, without a client-side rendering workaround.
