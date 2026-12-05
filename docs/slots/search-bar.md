# SearchBar slots

Accessed 2026-12-03:

- [MUI InputBase API](https://mui.com/material-ui/api/input-base/) and
  [current InputBase source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/InputBase/InputBase.js):
  root/native-input anatomy, adornment composition and ref handling.
- [MUI TextField API](https://mui.com/material-ui/api/text-field/) and
  [current TextField source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/TextField.js):
  the `input` field component differs from its `htmlInput` part. SearchBar has no intermediate field
  component, so its native input uses InputBase's `input` name.
- [Base UI Input](https://base-ui.com/react/components/input) remains the actual input primitive.
- [Material Search specifications](https://m3.material.io/components/search/specs) returned a JavaScript
  shell in the web reader. Existing MD3/web adaptations are recorded in [Search](../components/search.md).

Material UI has no direct SearchBar counterpart. This is a contained MD3 bar with MUI's slot
replacement/owner-state convention; it does not add MUI variants, a FormControl, select, multiline,
labels, helper text or outlined/filled input wrappers. No MUI source was copied. Figma was not accessed.

| Slot          | Default  | Native target                                                   |
| ------------- | -------- | --------------------------------------------------------------- |
| `root`        | `div`    | Rounded SearchBar surface and pointer-to-input focus delegation |
| `input`       | `input`  | Actual Base UI Input searchbox                                  |
| `leading`     | `span`   | Leading adornment wrapper; absent for `leading={null}`          |
| `trailing`    | `span`   | Trailing adornment wrapper when content is present              |
| `clearButton` | `button` | Actual clear IconButton native root when clearable              |

`slots` replaces these native parts without adding wrappers. Base UI Input and IconButton keep their
behavior; custom parts must forward native props/ref to equivalent native elements. Input replacements
must yield an `HTMLInputElement`. Registered own-prop library components such as Surface and Button
receive native decorations through their own slots. SearchBar itself is registered with native target
`root` for internal primitive render composition.

Styled replacements bring their own CSS. Preserve the root's flex layout when that CSS changes it;
for example, a Surface replacement also needs `slotProps.root.style.display = 'flex'`. Native decoration
forwarding does not remove the selected component's own styles or guarantee stylesheet precedence.

`slotProps` entries accept native props or `(ownerState) => nativeProps`. Each callback resolves once
per render, including parts currently absent. Owner state contains current query as `value`, explicitly
declared own props, and resolved `disabled`, `readOnly`, `fullWidth` and `disableClearable` booleans.
No owner state or slot configuration is emitted to DOM.

Top-level own props are `label`, `placeholder`, `value`, `defaultValue`, `onChange`, `onSearch`, `name`,
`form`, `disabled`, `readOnly`, `fullWidth`, `leading`, `trailing`, `disableClearable`, `clearText`,
`inputRef`, `inputProps`, `slots`, `slotProps`. SearchBar owns its children through these content props;
it does not accept arbitrary children. Native `id`, `dir`, `className`, `style`, `ref`, generic DOM events
and raw ARIA belong to their native slots. The default target for old generic SearchBar native props is
`slotProps.root`, including the old root `ref`. Native input attributes formerly in `inputProps` target
`slotProps.input`; `inputProps` remains a compatibility alias.

```tsx
<SearchBar
  label="Search destinations"
  name="destination"
  slots={{ root: 'section' }}
  slotProps={{
    root: { id: 'destination-bar', className: 'destination-bar' },
    input: { 'autoComplete': 'off', 'aria-describedby': 'destination-help' },
    clearButton: (state) => ({ 'data-query': state.value }),
  }}
/>
```

Input slot ordinary attributes override legacy `inputProps`; classes/styles merge and slot handlers
run before legacy handlers and optional internal actions. Input slot refs and `inputRef` both attach
to the actual field and retain React 19 cleanup. Native ids are customizable; absent an input id,
the field derives its id from the root id or a generated id. Root, leading and trailing native refs
target those exact elements. Canceling root click, clear click or Enter prevents the optional action.

SearchBar owns native input type/role, query/default ownership, name/form, placeholder, disabled/readOnly,
search input mode/enter hint and required state markers. Native slots cannot replace these semantics.
The input accessible name can be customized through native ARIA; `label` remains required and is the
default name/placeholder. The clear action remains a named non-submitting button and respects disabled
state. Controlled/uncontrolled value, native form/reset/submission and IME Enter behavior are preserved.

Search maps its persistent and expanded bar slots to this same API; Search keeps modal, shared form
value and focus/motion handoff ownership. SearchBar's extracted stylesheet and default anatomy are
unchanged. Focused source-import type and isolated source-behavior browser tests live under its `tests`
directory. The isolated browser harness uses existing extracted style output and writes no package
artifacts. Complete distribution/RSC and independent normal/reduced-motion verification remain part
of the coordinator's integration checks.

<!-- customization-contract:start -->

## CSS customization

Contract recorded before implementation, 2026-12-05. The [customization contract](../customization.md)
defines the `md3e` layer, public component tokens and stable semantic classes. Import the readonly
`searchBarClasses` / `SearchBarClassKey` and `searchBarTokens` / `SearchBarTokenKey` maps/types from
`@flaut-travel/react-md3e/search` or the package root. Classes attach to actual native targets, including
replacement slots; no wrappers are added. Consumer slot classes merge with these classes.

| Key           | Stable class                 | Target and purpose                                              |
| ------------- | ---------------------------- | --------------------------------------------------------------- |
| `root`        | `md3e-SearchBar-root`        | Rounded SearchBar surface and pointer-to-input focus delegation |
| `input`       | `md3e-SearchBar-input`       | Actual Base UI Input searchbox                                  |
| `leading`     | `md3e-SearchBar-leading`     | Leading adornment wrapper; absent for leading={null}            |
| `trailing`    | `md3e-SearchBar-trailing`    | Trailing adornment wrapper when content is present              |
| `clearButton` | `md3e-SearchBar-clearButton` | Actual clear IconButton native root when clearable              |
| `disabled`    | `md3e-SearchBar-disabled`    | Root while the `disabled` prop is true                          |
| `fullWidth`   | `md3e-SearchBar-fullWidth`   | Root while the `fullWidth` prop is true                         |

Focus and hover remain browser CSS states. Search's retained-focus attribute remains a private state
input for keyboard modal return; it uses the same focus controls as native `:focus-within`. Existing
diagnostic markers remain compatible, but structural customization uses the semantic classes.

### Component tokens

Set tokens on the native root or any physical DOM ancestor; no public defaults are written inline or
on descendants. All token names start with `--md-comp-search-bar-`. The exact current system-token or
literal value remains the CSS `var()` fallback. Root and input consume the same typography controls,
so an ancestor override is not shadowed by the native field's bodyLarge rule.

| Key                      | CSS custom property                              | Fallback / scope                                                                            |
| ------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `containerWidth`         | `--md-comp-search-bar-container-width`           | `360px`; `fullWidth` intentionally selects `100%`                                           |
| `containerMaxWidth`      | `--md-comp-search-bar-container-max-width`       | `min(100%, 720px)` on the root                                                              |
| `containerHeight`        | `--md-comp-search-bar-container-height`          | `56px`; shared with Search header geometry                                                  |
| `containerPadding`       | `--md-comp-search-bar-container-padding`         | `4px` root padding                                                                          |
| `contentGap`             | `--md-comp-search-bar-content-gap`               | `4px` between native parts                                                                  |
| `containerShape`         | `--md-comp-search-bar-container-shape`           | System `corner-full`, then `9999px`                                                         |
| `containerColor`         | `--md-comp-search-bar-container-color`           | Private composed Search/AppBar color, then system `surface-container-high`                  |
| `hoverContainerColor`    | `--md-comp-search-bar-hover-container-color`     | Existing 8% onSurface mix over the effective container color; enabled, unfocused hover only |
| `contentColor`           | `--md-comp-search-bar-content-color`             | System `on-surface`; inherited by the native input                                          |
| `focusColor`             | `--md-comp-search-bar-focus-color`               | System `secondary`; native and retained focus                                               |
| `focusWidth`             | `--md-comp-search-bar-focus-width`               | `2px` inset focus frame and forced-color outline                                            |
| `disabledOpacity`        | `--md-comp-search-bar-disabled-opacity`          | `0.38` on disabled roots                                                                    |
| `inputPaddingInline`     | `--md-comp-search-bar-input-padding-inline`      | `4px` native input inline padding                                                           |
| `inputEdgePaddingInline` | `--md-comp-search-bar-input-edge-padding-inline` | `12px` where the native input is the first/last child                                       |
| `placeholderColor`       | `--md-comp-search-bar-placeholder-color`         | System `on-surface-variant`                                                                 |
| `leadingWidth`           | `--md-comp-search-bar-leading-width`             | `48px` leading wrapper minimum inline size                                                  |
| `leadingHeight`          | `--md-comp-search-bar-leading-height`            | `48px` leading wrapper block size                                                           |
| `leadingColor`           | `--md-comp-search-bar-leading-color`             | Private composed leading color, then system `on-surface`                                    |
| `trailingColor`          | `--md-comp-search-bar-trailing-color`            | System `on-surface-variant` on the trailing wrapper                                         |
| `iconSize`               | `--md-comp-search-bar-icon-size`                 | `24px` for a direct leading SVG                                                             |
| `fontFamily`             | `--md-comp-search-bar-font-family`               | System bodyLarge font family                                                                |
| `fontSize`               | `--md-comp-search-bar-font-size`                 | System bodyLarge font size                                                                  |
| `lineHeight`             | `--md-comp-search-bar-line-height`               | System bodyLarge line height                                                                |
| `fontWeight`             | `--md-comp-search-bar-font-weight`               | System bodyLarge font weight                                                                |
| `letterSpacing`          | `--md-comp-search-bar-letter-spacing`            | System bodyLarge tracking                                                                   |

The stable semantic target for leading content is its wrapper. The existing direct-child SVG sizing
rule is a compatibility input for arbitrary consumer-provided glyphs, not another public native slot;
the library does not clone that content or add an icon wrapper.

The clear button delegates its independent skin, hit target, ripple and disabled/focus behavior to
IconButton; use its tokens or the native `clearButton` slot class for that skin. The optional leading
and trailing content can contain independently styled consumer components; their own skins are not
replaced by wrapper color tokens. Forced colors keep Canvas/CanvasText/Highlight system colors rather
than custom color overrides, and reduced motion disables the bar's finite transitions in both native
focus and Search's retained-focus state without removing the visible focus frame.

Search composes these same classes on both bars. Its expanded bar lives in a portal and cannot inherit
tokens from the persistent root alone: set shared bar tokens on the theme/container ancestor that
physically contains the portal, or set them on the relevant native bar slot. Search owns its view,
results and modal motion; this contract adds no style copying across the portal boundary.

```tsx
<SearchBar
  label="Search destinations"
  slotProps={{
    root: {
      className: 'destination-search',
      style: { [searchBarTokens.containerHeight]: '64px', [searchBarTokens.fontSize]: '18px' },
    },
    input: { className: 'destination-search-input' },
  }}
/>
```

An ordinary unlayered consumer class, or a class in a later `app` layer declared with
`@layer reset, md3e, app`, overrides library presentation regardless of stylesheet arrival order.
<!-- customization-contract:end -->
