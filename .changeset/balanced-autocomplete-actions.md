---
'@flaut-travel/react-md3e': patch
---

Balance Autocomplete clear and popup actions with 40px painted state layers inside separate 48px
interaction targets. Use the local onSurfaceVariant foreground for subtle hover feedback and align
the trailing inset with the vertical insets, including RTL layouts.

Deduplicate the existing TextField label spring timing in compiled CSS while preserving all
transition properties, theme inheritance and reduced-motion behavior.
