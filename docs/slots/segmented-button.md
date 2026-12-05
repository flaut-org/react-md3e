# SegmentedButton slots

Reviewed 2026-12-03 against Material UI v9.6.0 and Base UI 1.9.0.

| Slot   | Default | Contract                                                                                       |
| ------ | ------- | ---------------------------------------------------------------------------------------------- |
| `root` | `div`   | Actual Base UI ToggleGroup root; native attributes, handlers, class, style, direction and ref. |

`slots.root` replaces the root element through Base UI's render callback, keeping its selection,
roving focus and keyboard behavior. A custom component must forward native props and ref to that
element. Registered own-only library components receive those decorations through their native slot.
No extra wrapper is introduced. Existing direction and disabled form anchors remain hidden children.

The group's own props are `children`, `selectionMode`, `value`, `defaultValue`, `onChange`, `disabled`,
`readOnly`, `allowEmpty`, `fullWidth`, `hideSelectionIndicator`, `selectedIcon`, `name`, `form`,
`slots` and `slotProps`. Native div props are accepted only under `slotProps.root`:

```tsx
<SegmentedButton
  name="view"
  defaultValue="week"
  slots={{ root: 'section' }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Calendar view',
      'className': 'calendar-view',
      'data-view': typeof state.value === 'string' ? state.value : undefined,
    }),
  }}
>
  <ButtonSegment value="day">Day</ButtonSegment>
  <ButtonSegment value="week">Week</ButtonSegment>
</SegmentedButton>
```

`slotProps.root` is required and must provide a nonempty `aria-label` or `aria-labelledby`, either
statically or from an owner-state callback. The callback receives explicit group configuration and
the current accepted value: string/null for single selection or an array for multiple selection.
The existing reset-capable selection state supplies that value; no slot-only state mirror is added.
Classes/styles merge with defaults and Base UI composes native handlers/ref. Selection roles,
read-only/disabled semantics, orientation and internal state markers remain component-owned.

Single/multiple values, null/empty behavior, vetoable `onChange`, enabled successful hidden values,
external forms and uncontrolled native reset retain their existing documented contracts. Both public
family components remain interactive client entries. CSS customization preserves their existing
presentation fallbacks and motion; it adds no selection-state mirror or runtime style engine.

## MUI compatibility and adaptations

- [ToggleButtonGroup API](https://mui.com/material-ui/api/toggle-button-group/) supplies the nearest
  MUI convention for grouped selection and a root. Its `grouped`, `firstButton`, `middleButton` and
  `lastButton` entries describe CSS classes on child controls, not additional host elements.
- [Versioned v9.6.0 source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ToggleButtonGroup/ToggleButtonGroup.js)
  confirms one styled div root with child context. It does not implement a `useSlot`-based
  `slots`/`slotProps` API. Our functional `root` follows MUI's shared
  [component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/),
  including owner-state callbacks and merged classes/styles. No MUI source was copied.
- [Base UI ToggleGroup](https://base-ui.com/react/components/toggle-group) remains the interaction
  primitive. Its render API customizes the actual root; its current state exposes disabled,
  multiple and orientation. Our already-owned selection state additionally supports native reset.

Intentional differences: native props are nested as explicitly requested; baseline MD3 outlined
SegmentedButton uses `selectionMode`/`allowEmpty` instead of MUI `exclusive`, string values instead
of arbitrary reference-equal values, radio/checkbox checked semantics, and a named horizontal row.
MUI `sx`, theme classes, vertical layout, color/size variants and synthetic grouped slots are absent.
ButtonSegment owns its actual content slots in the separately documented child API. Existing MD3,
AndroidX and inaccessible-Figma provenance is retained in
[the component design document](../components/segmented-button.md).

## Verification scope

Initial independent requirement inventory:
`test-results/ui-review/all-slots-2026-12-02/segmented-button/initial-invariants-2026-12-03.md`.
Focused local-source type and SSR/native adapter tests cover the new parent API, actual initial
selection/form markup, semantic protection, root composition and cancellation shapes. Browser geometry,
real ref attachment, form reset, hydration, intermediate normal/reduced motion, distributed CSS,
RSC/consumer checks and independent QA remain UNVERIFIED until aggregate integration verification.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. These classes attach to the actual native root without wrappers.
Import `segmentedButtonClasses` / `SegmentedButtonClassKey` and
`segmentedButtonTokens` / `SegmentedButtonTokenKey` from the component's public entry or package root.

| Key         | Stable class                     | Target and purpose                                                                              |
| ----------- | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `root`      | `md3e-SegmentedButton-root`      | Actual Base UI ToggleGroup root; native attributes, handlers, class, style, direction and ref.  |
| `fullWidth` | `md3e-SegmentedButton-fullWidth` | Same root when `fullWidth` is true; fills the containing pane with equal-width segment columns. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
The stable root classes are merged with consumer classes on default, native-replacement and
registered own-only roots. Hidden direction/form anchors remain children, not public visual slots.

### Component tokens

| Key                    | Custom property                                      | Existing fallback and scope                                                                                                                                               |
| ---------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `segmentMinInlineSize` | `--md-comp-segmented-button-segment-min-inline-size` | `48px`; shared equal-column minimum and each segment's minimum inline size.                                                                                               |
| `containerShape`       | `--md-comp-segmented-button-container-shape`         | `--md-sys-shape-corner-full`, then `9999px`; logical outside corners on the first and last segment. Interior corners stay square.                                         |
| `outlineWidth`         | `--md-comp-segmented-button-outline-width`           | `1px`; each visual outline, the first shared start edge and its state-layer inset consume the same effective width.                                                       |
| `outlineColor`         | `--md-comp-segmented-button-outline-color`           | `--md-sys-color-outline`; all outlines, including the enabled divider beside a disabled segment.                                                                          |
| `disabledOutlineColor` | `--md-comp-segmented-button-disabled-outline-color`  | General `outlineColor`, then 12% `--md-sys-color-on-surface` mixed with transparency; disabled outlines only. The enabled-neighbor divider still consumes `outlineColor`. |

Declare these tokens on the group root or an ancestor: they follow physical DOM inheritance into
direct ButtonSegment children. No public defaults are declared on the group or its descendants.
The group's geometry and outline controls coordinate the whole row; ButtonSegment owns its local
surface, label, icon and unavailable-state skin controls. Its more specific controls may override
the corresponding group control. General outline overrides remain effective in disabled states,
unless the disabled-specific control is supplied. Forced colors retain system border colors.
Use a CSS length for `segmentMinInlineSize` / `outlineWidth` and a radius value for `containerShape`.
Local slot classes may style the native root independently; ordinary application rules in `app` or
unlayered CSS override the library without `!important`, regardless of CSS arrival order.
<!-- customization-contract:end -->
