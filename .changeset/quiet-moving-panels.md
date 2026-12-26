---
'@flaut-travel/react-md3e': patch
---

Reduce per-frame style work when sheets and navigation drawers slide and Slider value labels change size. Built-in springs keep their existing durations and motion bounds.

Calendar pages now slide without repositioning the grids on every frame. Menu and Autocomplete limit style updates to the rows that unfold. Search and pinned AppBar skip redundant work during scrolling.
