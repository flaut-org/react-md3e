---
'@flaut-travel/react-md3e': major
---

Expose semantic slots and slotProps across the public component catalog, using shared server-safe
slot prop resolution and React 19 ref composition. Slot names follow Material UI where the Material
3 anatomy and Base UI behavior support them; component documentation records differences.

Replace inherited native HTML props at the top level with explicit component-owned APIs. Pass native
attributes, DOM events, className, style and ref through the corresponding slotProps entry. Preserve
component state callbacks, CSS extraction, module boundaries and the existing Material 3 appearances.

Fix reduced-motion radio indicator selector specificity and preserve callback-chosen checkbox menu
item IDs through native slot composition.

Preserve React element keys through registered native composition without reserved-prop warnings.

Resolve DateField clear-icon callbacks once per rendered part and honor positional range-field
labels, with explicit endpoint labels retaining precedence. Picker root slots now describe the
entry scope; calendarRoot identifies the embedded calendar root.

Preserve composed trigger identities, accessible names and disabled state, including FAB menus and
collapsible panels. Honor new SplitButton popup-slot precedence and the nearest sheet direction
when resolving logical anchors. Keep picker opening controls alongside custom input adornments.

Keep modal sheets attached to their anchoring edge during spring motion and retain IconButton
behavior and geometry when replacing their close roots. Preserve native hidden Surface composition
and decorative TabList indicator accessibility. Reserve space for Slider value feedback and keep
Calendar day targets at 48px within constrained layouts.

Adapt picker calendar sizing and compact input fallback to week-number columns and Dialog gutters,
preserving complete day targets and draft values across responsive layout changes.

Prevent crowded floating Toolbar actions from painting over and intercepting each other; retain
native scrolling, keyboard focus reveal and ToolbarOverflow measurement.

Keep passive SplitButton composition functional across RSC boundaries through a private native
trigger adapter, and remove unsupported aria-readonly from individual Radio roles while retaining
read-only group behavior.

Retain Autocomplete's owned indicator glyph when a compatible replacement introduces inner wrappers.
Keep fullscreen picker surfaces at viewport width when week-number calendars are enabled.
Retain horizontal docked range panels and popup collision gutters when applying week-number sizing.
Preserve readable selected Button and ButtonGroupButton labels with the user's forced-color palette.
Prevent autofocus from scrolling sheet positioning viewports and canceling their actual entry travel.
