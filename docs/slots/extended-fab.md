# ExtendedFab slots

Reviewed 2026-12-03 against the official [MUI Fab API](https://mui.com/material-ui/api/fab/)
(v9.6.0) and [structural slot guide](https://mui.com/material-ui/customization/overriding-component-structure/).
MUI represents extended buttons through Fab's variant and documents root customization, without a
formal interior-slot table. This library keeps its separate MD3 ExtendedFab API. `root` follows
MUI's structure convention; `icon` and `label` name existing MD3 parts. The API-linked
[v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Fab/Fab.js)
was inaccessible, so exact source inspection is UNVERIFIED. No MUI implementation was copied.

| Slot  | Default                   | Target                                                                                                          |
| ----- | ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| root  | button, or a for own href | Actual Button/Base UI interaction root; native attributes, style/class, handlers and ref                        |
| icon  | span                      | Existing leading Button icon wrapper, present only with startIcon; decorative and outside the tab sequence      |
| label | span                      | Existing ExtendedFab label/opacity-transition target; contains owned children and is aria-hidden when collapsed |

Own props are `children`, `startIcon`, `size`, `color`, `lowered`, `disabled`, `disableRipple`,
`extended`, `href`, `slots` and `slotProps`. Generic native attributes, ARIA/data, id, dir,
className/style, DOM events and ref move to `slotProps.root`. Native type/name/value/form also
belong there; anchor target/rel/download use the link branch. Own href chooses that branch and
remains the navigation destination. Use `slots.root` for custom forwarding roots; this component
has no separate component prop or MUI variant alias.

```tsx
<ExtendedFab
  startIcon={<ComposeIcon />}
  extended={expanded}
  slotProps={{
    root: { 'id': 'compose', 'aria-label': 'Compose message', 'onClick': openComposer },
    icon: { className: 'compose-icon' },
    label: ({ extended }) => ({ 'data-expanded-label': extended }),
  }}
>
  Compose
</ExtendedFab>
```

`ExtendedFabSlots`, `ExtendedFabSlotProps`, `ExtendedFabRootSlotProps` and `ExtendedFabOwnerState`
describe the public contract. `ExtendedFabLinkProps` and `ExtendedFabSlotProps<'a'>` accept native
anchor attributes/ref; the ordinary branch uses button attributes/ref. Custom replacement-specific
required props and ref inference are not automatic. Replacements must forward native props,
children and ref to a matching button/anchor or inline part and preserve valid HTML.

Each configured slot callback resolves once when its part exists, receiving the same configuration
object: children/startIcon, supplied href, normalized size (small), color (primaryContainer),
extended (true), lowered/disabled/disableRipple (false). Icon callbacks are not called without
startIcon. This state does not mirror focus, hover, DOM measurement or animation progress and never
becomes a DOM attribute.

The default label markup, icon wrapper and extracted styles remain unchanged. Label replacement
preserves the actual label marker used by the existing transition. Root classes/styles merge with
Button/FAB/ExtendedFab presentation; native handlers compose consumer-first and refs preserve both
React 19 cleanups. Component-owned size/color/lowered/extended/disabled identities and button/link
semantics remain protected. Icon content and label children/raw HTML cannot be replaced through
slot props. Icon is always hidden; label is hidden only when collapsed; requested independent tab
stops on these parts are removed. Native aria-pressed does not enable toggle selection.

Collapsed mode still requires startIcon and an accessible root name. Plain string children supply
the fallback name in both modes. For a complex collapsed label, provide aria-label or aria-labelledby
through the root slot; labelledby has native naming precedence. Disabled links remove href and block
primary/auxiliary activation. Native buttons retain safe default type=button and explicit form props.

MD3 size/color/lowered/extended behavior follows [the family design contract](../components/fab.md).
MUI palette aliases, variant, sx/classes, focus-ripple configuration and absent loading parts are not
introduced. The existing Button label/ripple stay private to the shared family implementation.

ExtendedFab and private FabButton remain passive server-compatible wrappers around Button's
existing interactive client boundary. No hooks, CSS generation, provider or styling-driven client
directive are added. Static slot objects work across RSC boundaries; events, refs, callbacks and
custom component references must follow React's serialization rules. Use consumer client forwarding
adapters when required by that boundary.

The dated pre-test inventory and source evidence are under
`test-results/ui-review/all-slots-2026-12-02/extended-fab/`. Focused source types and SSR/composition
checks use CSS class stubs, so visual geometry, actual focus/form/ref lifecycle, normal/reduced-motion
intermediate frames, CSS extraction, production hydration/RSC, independent QA, Figma parity and
unexecuted browsers remain UNVERIFIED until parent integration evidence is available.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This contract was extended before CSS implementation on
2026-12-05. Import `extendedFabClasses` / `ExtendedFabClassKey` and `extendedFabTokens` /
`ExtendedFabTokenKey` from the component's public entry or the package root.

| Key                                                                                                                                             | Stable class                | Target and purpose                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `root`                                                                                                                                          | `md3e-ExtendedFab-root`     | Actual Button/Base UI button or link, including native, forwarding and registered root replacements; consumer classes merge.             |
| `icon`                                                                                                                                          | `md3e-ExtendedFab-icon`     | Existing leading Button icon wrapper, only with startIcon; decorative, including replacements, without a new wrapper.                    |
| `label`                                                                                                                                         | `md3e-ExtendedFab-label`    | Existing ExtendedFab label/opacity-transition target, including replacements; contains owned children and is aria-hidden when collapsed. |
| `sizeSmall`, `sizeMedium`, `sizeLarge`                                                                                                          | `md3e-ExtendedFab-<key>`    | Root; exactly one class for normalized own size. Small maps to shared FAB regular geometry, not the legacy 40px size.                    |
| `colorPrimaryContainer`, `colorSecondaryContainer`, `colorTertiaryContainer`, `colorPrimary`, `colorSecondary`, `colorTertiary`, `colorSurface` | `md3e-ExtendedFab-<key>`    | Root; exactly one class for normalized own color.                                                                                        |
| `expanded`, `collapsed`                                                                                                                         | `md3e-ExtendedFab-<key>`    | Root; exactly one class matching own extended (true/false), not animation progress.                                                      |
| `lowered`                                                                                                                                       | `md3e-ExtendedFab-lowered`  | Root when own lowered is true.                                                                                                           |
| `disabled`                                                                                                                                      | `md3e-ExtendedFab-disabled` | Root when own disabled is true; native/ARIA semantics remain authoritative.                                                              |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors. Focus,
hover, press, forced colors and reduced motion stay CSS-driven. Existing compatibility data markers
remain available for diagnostics, but library structural selectors use semantic class constants.

### ExtendedFab tokens

Set these on the root or a physical DOM ancestor; label controls may also be set on the label.
Values are consumed through CSS fallbacks, never declared as public defaults by the library.
For specific/general pairs, all public tokens precede private contextual specific/general defaults,
then the exact original fallback. Private `--_md3e-context-*` names are implementation details.

| Key                      | CSS custom property                               | Target, state or fallback                                                                                                           |
| ------------------------ | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `minWidth`               | `--md-comp-extended-fab-min-width`                | Root minimum inline size in both modes; shared effective container height (56/80/96px by size).                                     |
| `paddingInline`          | `--md-comp-extended-fab-padding-inline`           | General root inline padding in every size/mode. Expanded defaults are shared size-specific insets 16/26/28px.                       |
| `contentGap`             | `--md-comp-extended-fab-content-gap`              | General root icon/content gap in every size/mode. Expanded defaults are shared size-specific gaps 8/12/16px.                        |
| `collapsedPaddingInline` | `--md-comp-extended-fab-collapsed-padding-inline` | Collapsed padding before paddingInline; original `(effective container height - effective icon size) / 2`, preserving equal insets. |
| `collapsedContentGap`    | `--md-comp-extended-fab-collapsed-content-gap`    | Collapsed gap before contentGap; original 0px.                                                                                      |
| `labelFontFamily`        | `--md-comp-extended-fab-label-font-family`        | Owned label font family; original inherited titleMedium/titleLarge/headlineSmall family by size.                                    |
| `labelFontSize`          | `--md-comp-extended-fab-label-font-size`          | Owned label font size; original inherited size-specific role (1/1.375/1.5rem).                                                      |
| `labelLineHeight`        | `--md-comp-extended-fab-label-line-height`        | Owned label line height; original inherited size-specific role (1.5/1.75/2rem).                                                     |
| `labelFontWeight`        | `--md-comp-extended-fab-label-font-weight`        | Owned label weight; original inherited size-specific role (500/400/400).                                                            |
| `labelLetterSpacing`     | `--md-comp-extended-fab-label-letter-spacing`     | Owned label tracking; original inherited size-specific role (0.0125/0/0rem).                                                        |

Label token fallbacks are `inherit`, preserving the existing shared root typography and its system
token overrides in every size and mode. Label visibility/opacity still follows expanded state, and
its finite transition remains the existing shared effects motion. Token overrides intentionally
change design: changing collapsed spacing/minimum width can change the matching-square presentation.

### Delegated shared FAB skin

Use [`fabTokens`](fab.md#css-customization) for the actual shared root/icon skin rather than duplicate
ExtendedFab controls: containerSize (height and collapsed width), iconSize, containerShape,
containerColor, color, elevation, hoverElevation, loweredElevation, loweredHoverElevation,
disabledContainerColor, disabledColor and disabledElevation. Those controls retain their documented
specific-to-general state fallback precedence and exact shared defaults; public application values
precede private composition defaults. The existing Button client primitive still owns native
activation, focus, ripple and its private label wrapper. ExtendedFab does not emit public Fab classes
or promise that shared private Button/FabButton parts are additional ExtendedFab slots.

An ordinary application class on root/icon/label can override the layered library CSS without hash
knowledge, selector repetition or important declarations. No wrappers, inline defaults, state,
runtime styling or new client boundary are introduced. Current focused source checks do not prove
built CSS, browser geometry, normal/reduced-motion trajectories or independent QA; those remain
UNVERIFIED until the parent integration run.
<!-- customization-contract:end -->
