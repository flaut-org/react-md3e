# ButtonSegment slots

ButtonSegment declares `value`, `children`, `icon`, `disabled`, `disableRipple`, `slots` and
`slotProps`. The required nonempty string value identifies its option within SegmentedButton.
Selection, readOnly, form naming, indicator visibility and selected-icon content remain group-owned.
Native button attributes, generic click/keyboard handlers, id, dir, className, style, ARIA/data and
ref belong in `slotProps.root`. An icon-only segment needs a nonempty aria-label or aria-labelledby
there; text content otherwise names the option. The group has its own independently required name.

| Slot          | Default | Actual target / presence                                                                     |
| ------------- | ------- | -------------------------------------------------------------------------------------------- |
| root          | button  | Actual Base UI Toggle button, with radio/checkbox semantics.                                 |
| container     | span    | Existing 40px visual surface inside the 48px interaction target.                             |
| ripple        | span    | Existing decorative press-feedback surface, sibling of content.                              |
| content       | span    | Existing layout wrapper for icon container and label/icon.                                   |
| iconContainer | span    | Existing decorative selection/leading-icon stack, when the indicator or leading icon exists. |
| selectedIcon  | span    | Existing group-selectedIcon/checkmark wrapper, unless hideSelectionIndicator.                |
| icon          | span    | Existing leading-icon wrapper, or icon-only identifying wrapper.                             |
| label         | span    | Existing text-content wrapper, when children are supplied.                                   |
| input         | input   | Existing hidden successful form value, only when group name is supplied.                     |

`ButtonSegmentSlots`, `ButtonSegmentSlotProps` and `ButtonSegmentOwnerState` describe the API.
Each slot accepts a static native prop object or an owner-state callback. Callbacks resolve once
per actual Toggle render for each present part. Owner state includes actual selected/disabled from
Base UI, value, children/icon, normalized disableRipple, group readOnly/selectionMode/indicator
configuration, iconOnly/leadingIcon and group name/form. No duplicate selection state, effect or
observer is introduced to calculate slot styling.

```tsx
<SegmentedButton name="view" defaultValue="week" slotProps={{ root: { 'aria-label': 'Calendar view' } }}>
  <ButtonSegment
    value="week"
    icon={<WeekIcon />}
    slots={{ label: 'strong' }}
    slotProps={{
      root: ({ selected }) => ({ 'id': 'week-view', 'data-selected-copy': selected }),
      container: { className: 'view-option-surface' },
      label: { title: 'Week view' },
      input: { 'data-form-option': 'week' },
    }}
  >
    Week
  </ButtonSegment>
</SegmentedButton>
```

Classes/styles merge with extracted defaults, native handlers compose consumer-first and refs
compose with the actual primitive/ripple refs, including React19 cleanup functions. Preventing
the native click default retains the existing selection cancellation contract. The actual Base UI
Toggle/ToggleGroup still own roving navigation and selection. Root type=button, native disabled,
roving tabindex, role, checked/readOnly state and required MD3 markers remain protected. Native
root name/form/value/defaultValue are suppressed; the group-owned hidden input carries those values.
Its type=hidden, group name/form, own value and selected/enabled successful-state rule are protected.
Root slot disabled cannot override the semantic own disabled/group state. Native decorations never
change group selection merely by overriding an attribute.

Interior wrappers remain noninteractive; an explicitly requested interior tabindex is normalized
to -1. Decorative hosts retain their hidden semantics. Content/raw HTML cannot replace owned
children through native slot props. Custom components must forward native props, children and ref
to semantically compatible elements; root replacements must render native buttons, hidden-input
replacements native hidden inputs. Registered own-prop-only library roots receive native decorations
through the shared bridge. Default slot prop types do not infer arbitrary replacement-specific
required props or polymorphic refs. Replacing an identifying icon's actual content still uses icon;
selected-icon content remains the group's selectedIcon prop.

The baseline outlined appearance, existing CSS selectors, shared divider, equal-width layout,
press ripple, focus and normal/reduced-motion choreography are unchanged. The component retains
its existing interactive client boundary and SSR markup; no styling runtime/provider is added.
Callbacks, event handlers and custom component references follow normal React serialization rules.

## Material UI comparison and sources

Reviewed 2026-12-03 against:

- [MUI ToggleButton API](https://mui.com/material-ui/api/toggle-button/), current page v9.6.0:
  required value, content, disabled/selected conventions and root. Its selected/disabled/size/color
  entries name CSS states, not independently rendered interior slots. The page exposes ButtonBase
  inheritance rather than this complete slots map.
- [MUI component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  native slot props, owner-state callbacks, replacements and default-element semantics. Our interior
  names extend this pattern for existing MD3 anatomy; they are not a claim of an identical current
  MUI ToggleButton slot API.
- API-linked [v9.6.0 ToggleButton source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ToggleButton/ToggleButton.js):
  both GitHub and raw source fetches were inaccessible through the web tool. Implementation inspection
  is therefore UNVERIFIED; no MUI source was copied.
- [Base UI Toggle](https://base-ui.com/react/components/toggle), installed1.9.0 render/state,
  native-button and group-value contract; [W3C APG radio semantics](https://www.w3.org/WAI/ARIA/apg/patterns/radio/).
  The repository retains documented focus-only arrows/Enter or Space activation for segmented buttons,
  rather than claiming all outside-toolbar APG radio interactions.

Intentional differences: own-only top-level props follow the user's explicit requirement; string
values, group-owned selection/form semantics, baseline MD3 outlined appearance and native Event
cancellation remain existing contracts. MUI independent selected/onChange, MD2 sizes/colors,
classes/sx/theme runtime and fake CSS-state slots are not introduced. Exact MD3/Figma visual parity
was not established. Original AndroidX/MD3 provenance and web adaptations remain in
[the segmented-button design document](../components/segmented-button.md).

## Verification boundaries

Initial dated invariants and scoped source verification are recorded under
`test-results/ui-review/all-slots-2026-12-02/button-segment/`. Strict local-source type checking uses
skipLibCheck:false. Five child SSR/native-adapter probes cover all parts, once-only callbacks, actual
initial single/null/multiple/disabled state, optional content/name validation, hidden form ownership,
handler/ref cleanup transport, primitive cancellation and registered/native replacements. Five parent
source probes were rerun against the new child for group context, state, direction and submission.
The source harness creates class stubs and requires no preexisting ignored artifact or package build;
it does not verify CSS extraction. Manual ref/handler calls verify transport, not DOM attachment/input.
Browser keyboard/focus, hydration/reset, responsive/RTL bounds, viewed images, intermediate normal and
reduced motion, actual extracted CSS, production declarations/consumers/RSC and independent QA remain
UNVERIFIED pending parent integration. No visual baseline was generated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `buttonSegmentClasses` from the component's public entry or the package root.

| Key             | Stable class                       | Target and purpose                                                                           |
| --------------- | ---------------------------------- | -------------------------------------------------------------------------------------------- |
| `root`          | `md3e-ButtonSegment-root`          | Actual Base UI Toggle button, with radio/checkbox semantics.                                 |
| `container`     | `md3e-ButtonSegment-container`     | Existing 40px visual surface inside the 48px interaction target.                             |
| `ripple`        | `md3e-ButtonSegment-ripple`        | Existing decorative press-feedback surface, sibling of content.                              |
| `content`       | `md3e-ButtonSegment-content`       | Existing layout wrapper for icon container and label/icon.                                   |
| `iconContainer` | `md3e-ButtonSegment-iconContainer` | Existing decorative selection/leading-icon stack, when the indicator or leading icon exists. |
| `selectedIcon`  | `md3e-ButtonSegment-selectedIcon`  | Existing group-selectedIcon/checkmark wrapper, unless hideSelectionIndicator.                |
| `icon`          | `md3e-ButtonSegment-icon`          | Existing leading-icon wrapper, or icon-only identifying wrapper.                             |
| `label`         | `md3e-ButtonSegment-label`         | Existing text-content wrapper, when children are supplied.                                   |
| `input`         | `md3e-ButtonSegment-input`         | Existing hidden successful form value, only when group name is supplied.                     |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
