# DialogTitle slots

Own props are `children`, `icon`, `slots` and `slotProps`. Native heading attributes, ARIA, DOM events,
`id`, `dir`, `className`, `style` and React 19 `ref` belong in `slotProps.root`.

| Slot | Default | Purpose                                                                            |
| ---- | ------- | ---------------------------------------------------------------------------------- |
| root | h2      | Actual Base UI Title heading; names its surrounding Dialog                         |
| icon | span    | Existing optional decorative icon wrapper above the heading content; MD3 extension |

Both slots accept native props or callbacks receiving `DialogTitleOwnerState`: the supplied
`children`, supplied `icon` and normalized `hasIcon` (a non-nullish icon was supplied). Root props
resolve before Base UI registers the heading. Therefore a callback-provided root ID is the same ID
used for the title relationship, rather than a late DOM-only override. The icon callback resolves
only when its part mounts. Owner state and slot configuration never become DOM attributes.

```tsx
<DialogTitle
  icon={<JourneyIcon />}
  slots={{ root: 'h3' }}
  slotProps={{
    root: ({ hasIcon }) => ({ 'id': 'journey-title', 'data-illustrated': hasIcon }),
    icon: { className: 'journey-title-icon' },
  }}
>
  Choose a journey
</DialogTitle>
```

The primitive remains mounted, retaining its dialog context and generated identity when no explicit
ID is supplied. Slot replacement uses its render composition. Forward native props, children and ref
to the actual heading; a custom root must preserve heading semantics. The icon remains `aria-hidden`
and must stay decorative. Compiled classes merge with consumer classes; consumer style values win.
The title owns its structural marker, icon-presence marker and children. Slot props exclude children
and raw HTML. Native handlers and callback-ref cleanup are preserved; neither part adds a default
tab stop or independent interaction state.

The existing client boundary remains necessary for Base UI context/registration. Styling stays
extracted CSS. RSC callers may compose this client part, but callback slot props, native handlers
and refs belong in consumer client code under React's serialization rules. Default markup, title
spacing, icon sizing and parent-controlled modal motion are unchanged. Custom replacements own
their styles/functionality and must preserve the expected structure.

## Material UI compatibility and sources

Read 2026-12-03:

- [MUI DialogTitle API](https://mui.com/material-ui/api/dialog-title/) reports Material UI v9.6.0,
  identifies the root and inherits Typography props. It has no dedicated slots table.
- [MUI v9.6.0 DialogTitle implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogTitle/DialogTitle.js)
  confirms the heading root and dialog title ID relationship. The source linked by the API was
  accessible and inspected. No source was copied.
- [MUI structural customization guide](https://mui.com/material-ui/customization/overriding-component-structure/)
  supplies the semantic root/replacement and object/callback conventions.
- [Base UI Dialog Title](https://base-ui.com/react/components/dialog) and installed 1.9.0 Title
  implementation supply the preserved heading registration/render behavior.
- [Library Dialog design](../components/dialog.md) retains MD3/AndroidX provenance and web adaptations.

Root follows MUI's anatomy name; icon describes the existing MD3-specific part. The library retains
its explicit content/icon API instead of inheriting MUI Typography/native props. No MUI variant,
component, classes, sx or theme-override API is added. To change the heading element use `slots.root`;
its native prop/ref typing remains the default heading type. Replacement-specific required props
need a consumer adapter. No MUI DOM/CSS-class or Figma parity is implied.

Focused types and five source SSR/composition checks are recorded with the dated pre-test inventory
under `test-results/ui-review/all-slots-2026-12-02/dialog-title/`. Source smoke substitutes class names,
so it proves neither emitted CSS nor visual layout. Live dialog naming/focus, native DOM ref lifecycle,
hydration, normal/reduced intermediate motion, actual images, built package checks and independent QA
remain UNVERIFIED until parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Stable classes attach to their actual native targets
without adding wrappers.
Import `dialogTitleClasses` from the component's public entry or the package root.

| Key       | Stable class               | Target and purpose                                                                      |
| --------- | -------------------------- | --------------------------------------------------------------------------------------- |
| `root`    | `md3e-DialogTitle-root`    | Actual Base UI Title heading; names its surrounding Dialog                              |
| `icon`    | `md3e-DialogTitle-icon`    | Existing optional decorative icon wrapper above the heading content; MD3 extension      |
| `hasIcon` | `md3e-DialogTitle-hasIcon` | Heading root when a non-nullish decorative icon is supplied; centers the basic headline |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
The icon's child SVG fills its decorative wrapper. Adjacent DialogActions spacing uses its stable
root class; neither that relationship nor fullscreen title styling requires diagnostic markers.

Import `dialogTitleTokens` and `DialogTitleTokenKey` from `/dialog` or the package root. Tokens may
be declared on `slotProps.root.style`, its class, or a physical ancestor of the heading. A portaled
Dialog does not inherit from an unrelated trigger; put inherited tokens on its themed portal host
or the popup/heading itself. No public defaults are written on the root or icon.

| Token key       | CSS custom property                     | Exact default / scope                                            |
| --------------- | --------------------------------------- | ---------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-dialog-title-font-family`    | `headlineSmall` family; `titleLarge` in fullscreen               |
| `fontSize`      | `--md-comp-dialog-title-font-size`      | `headlineSmall` size; `titleLarge` in fullscreen                 |
| `lineHeight`    | `--md-comp-dialog-title-line-height`    | `headlineSmall` line height; `titleLarge` in fullscreen          |
| `fontWeight`    | `--md-comp-dialog-title-font-weight`    | `headlineSmall` weight; `titleLarge` in fullscreen               |
| `letterSpacing` | `--md-comp-dialog-title-letter-spacing` | `headlineSmall` tracking; `titleLarge` in fullscreen             |
| `color`         | `--md-comp-dialog-title-color`          | `onSurface`; applies to the heading text                         |
| `minHeight`     | `--md-comp-dialog-title-min-height`     | `auto` in normal block layout; `56px` fullscreen title row       |
| `gap`           | `--md-comp-dialog-title-gap`            | `normal` in normal block layout; `8px` in fullscreen flex layout |
| `paddingBlock`  | `--md-comp-dialog-title-padding-block`  | `24px 16px`; `24px` when last child; `4px` fullscreen            |
| `paddingInline` | `--md-comp-dialog-title-padding-inline` | `24px` in both layouts                                           |
| `iconSize`      | `--md-comp-dialog-title-icon-size`      | `24px`, shared inline/block size of the decorative wrapper       |
| `iconColor`     | `--md-comp-dialog-title-icon-color`     | `secondary`; decorative icon only                                |
| `iconGap`       | `--md-comp-dialog-title-icon-gap`       | `16px`, icon wrapper's block-end margin                          |

General typography, minimum-height, gap and block-padding tokens remain effective in fullscreen.
Their precedence is the public token, the parent's private fullscreen context, then the exact
normal fallback above. Build-time-only effective aliases are private implementation details, not
public tokens. The icon gap is separate from the fullscreen inline flex gap; changing the latter
does not add a new layout or alter the basic icon-above-title arrangement. Ordinary consumer
classes override layered library declarations without specificity tricks; inline ordinary CSS
still has normal inline precedence.
<!-- customization-contract:end -->
