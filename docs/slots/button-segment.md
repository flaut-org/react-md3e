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
tokens and stable semantic classes. Import readonly `buttonSegmentClasses` / `ButtonSegmentClassKey`
and `buttonSegmentTokens` / `ButtonSegmentTokenKey` from `/segmented-button` or the package root.
Classes attach to existing native hosts, including native/custom/registered replacements; no wrapper
is added. Slot classes merge with extracted and consumer classes.

| Key                      | Stable class                                | Target and purpose                                                                           |
| ------------------------ | ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `root`                   | `md3e-ButtonSegment-root`                   | Actual Base UI Toggle button, with radio/checkbox semantics.                                 |
| `container`              | `md3e-ButtonSegment-container`              | Existing 40px visual surface inside the 48px interaction target.                             |
| `ripple`                 | `md3e-ButtonSegment-ripple`                 | Existing decorative press-feedback surface, sibling of content.                              |
| `content`                | `md3e-ButtonSegment-content`                | Existing layout wrapper for icon container and label/icon.                                   |
| `iconContainer`          | `md3e-ButtonSegment-iconContainer`          | Existing decorative selection/leading-icon stack, when the indicator or leading icon exists. |
| `selectedIcon`           | `md3e-ButtonSegment-selectedIcon`           | Existing group-selectedIcon/checkmark wrapper, unless hideSelectionIndicator.                |
| `icon`                   | `md3e-ButtonSegment-icon`                   | Existing leading-icon wrapper, or icon-only identifying wrapper.                             |
| `label`                  | `md3e-ButtonSegment-label`                  | Existing text-content wrapper, when children are supplied.                                   |
| `input`                  | `md3e-ButtonSegment-input`                  | Existing hidden successful form value, only when group name is supplied.                     |
| `selected`               | `md3e-ButtonSegment-selected`               | Actual native root when Base UI reports pressed/selected, including uncontrolled state.      |
| `disabled`               | `md3e-ButtonSegment-disabled`               | Actual native root when Base UI reports disabled, including group disabled.                  |
| `readOnly`               | `md3e-ButtonSegment-readOnly`               | Actual native root when the owning group is readOnly.                                        |
| `iconOnly`               | `md3e-ButtonSegment-iconOnly`               | Actual native root when children are absent.                                                 |
| `leadingIcon`            | `md3e-ButtonSegment-leadingIcon`            | Actual native root when a leading icon accompanies text.                                     |
| `hideSelectionIndicator` | `md3e-ButtonSegment-hideSelectionIndicator` | Actual native root when its group hides the checkmark.                                       |

Browser/primitive attributes remain internal state inputs, not consumer structural selectors.
Selected/disabled classes read the existing Toggle render state; no mirrored React state is added.
Structural CSS uses the exported slot constants; compatibility markers remain unchanged.

### Component tokens

Each key below is an inherited custom property named `--md-comp-button-segment-<kebab-case-key>`.
Set these controls on the native root or a physical ancestor. No public defaults are redeclared on
the leaf or its slots. Use root controls for coupled dimensions/typography; local slot-only CSS can
intentionally override a part but cannot automatically synchronize its siblings.

| Key                        | Consumed design control and fallback                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `minInlineSize`            | Leaf minimum inline size; group `segmentMinInlineSize`, then `48px`. The group grid still owns equal track widths. |
| `minBlockSize`             | Native interaction-target minimum height; `48px` (retains existing `4px` block padding).                           |
| `containerMinBlockSize`    | Visual surface minimum height; `40px`.                                                                             |
| `containerPaddingBlock`    | Surface block padding; `9px`.                                                                                      |
| `containerPaddingInline`   | Surface inline padding; `12px`.                                                                                    |
| `contentGap`               | Icon/label content gap; `8px`; coupled with `iconSize` for resting label centering.                                |
| `iconSize`                 | Selection stack, leading/identifying icon and checkmark width/height/font size; `18px`.                            |
| `labelFontFamily`          | Native root inherited label font; system `labelLarge` family.                                                      |
| `labelFontSize`            | Native root inherited label size; system `labelLarge` size.                                                        |
| `labelLineHeight`          | Native root inherited label line height; system `labelLarge` line height.                                          |
| `labelFontWeight`          | Native root inherited label weight; system `labelLarge` weight.                                                    |
| `labelLetterSpacing`       | Native root inherited tracking; system `labelLarge` tracking.                                                      |
| `outlineWidth`             | Effective shared-start/container outline and state-layer inset; group `outlineWidth`, then `1px`.                  |
| `outlineColor`             | General outline and enabled-neighbor divider; group `outlineColor`, then system `outline`.                         |
| `disabledOutlineColor`     | Disabled outline; group disabled token, then leaf general token, group general token, then 12% `onSurface`.        |
| `containerColor`           | General surface fill; `transparent`.                                                                               |
| `selectedContainerColor`   | Selected fill; general `containerColor`, then `secondaryContainer`. Disabled selected fill remains visible.        |
| `contentColor`             | General inherited icon/label color; system `onSurface`.                                                            |
| `selectedContentColor`     | Selected content; general `contentColor`, then `onSecondaryContainer`.                                             |
| `disabledContentColor`     | Disabled content, even when selected; general `contentColor`, then 38% `onSurface`.                                |
| `focusIndicatorColor`      | Focus-visible outline; system `secondary`.                                                                         |
| `focusIndicatorWidth`      | Focus-visible outline width; `3px`.                                                                                |
| `focusIndicatorOffset`     | Focus-visible outline offset; `3px`.                                                                               |
| `hoverStateLayerOpacity`   | Enabled hover state-layer opacity; `0.08`.                                                                         |
| `focusStateLayerOpacity`   | Enabled focus-visible state-layer opacity; `0.1`.                                                                  |
| `pressedStateLayerOpacity` | Enabled active state-layer opacity without ripple, excluding readOnly; `0.1`.                                      |

Leaf controls take precedence over corresponding shared group controls even when the leaf token is
inherited from an ancestor and the group token is local. Disabled-outline precedence is leaf-disabled,
group-disabled, leaf-general, group-general, then the original disabled fallback. An enabled neighbor
beside a disabled segment retains the effective general outline color. Group `containerShape` controls
only outside logical corners; this leaf does not round interior edges. No portal boundary exists.

Forced colors preserve system color overrides, and reduced motion preserves the existing disabled
transitions/ripple behavior. Ordinary consumer classes in an application layer or unlayered CSS
override settled library declarations before or after the library stylesheet, without `!important`.
<!-- customization-contract:end -->
