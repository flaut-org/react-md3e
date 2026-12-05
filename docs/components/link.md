# Link

Link renders a native anchor with Material 3 theme colors and typography. It composes Typography
without adding a wrapper, hooks, context or a client boundary. Native anchors supply navigation,
keyboard activation, context menus, link copying and browser history. Base UI is unnecessary for
this native behavior.

```tsx
import { Link, Typography } from '@flaut-travel/react-md3e';

<Typography component="p" variant="bodyLarge">
  Read the <Link slotProps={{ root: { href: '/travel-guide' } }}>travel guide</Link>.
</Typography>;
```

Import Link and its public types from the root or `/link`. Precompiled CSS loads automatically,
including Typography's styles. `/link/styles.css` remains available for explicit CSS consumers.

## API and Material UI compatibility

| Prop                 | Default          | Meaning                                                                    |
| -------------------- | ---------------- | -------------------------------------------------------------------------- |
| `component`          | `a`              | Native tag or forwarding React component; independent of appearance        |
| `underline`          | `always`         | `always`, `hover`, or `none`; hover also underlines on keyboard focus      |
| `variant`            | `inherit`        | Inherited font metrics, or one of Typography's 15 MD3 roles                |
| `color`              | `primary`        | Any MD3 color role, or `inherit` for surrounding text color                |
| `emphasized`         | false            | Select the chosen MD3 role's emphasized typography                         |
| `align`, `noWrap`    | `inherit`, false | Typography's logical alignment and truncation behavior                     |
| `children`           | —                | Accessible text or rich inline content                                     |
| `slots`, `slotProps` | —                | Root replacement and native root props; see [Link slots](../slots/link.md) |

The familiar `component`, `underline`, `color` and `variant` conventions follow Material UI Link.
Its primary color, inherited typography and always-underlined defaults are retained. An inherited
variant does not force a body font onto surrounding text. `color="inherit"` also inherits text color.

Native `href`, `target`, `rel`, `download`, ARIA attributes, events, `className`, `style` and `ref`
belong in `slotProps.root`, consistent with every component in this package. This is an intentional
difference from MUI's top-level native props. `component` selects their types, including custom
required props. Native props do not cross the component's top level.

MD3 role names replace MUI's MD2 `body1`, `body2`, `h1` and related visual aliases. `color` uses named
MD3 roles rather than MUI palette aliases such as `textPrimary` or arbitrary CSS color strings.
Emotion `sx`, `classes`, `TypographyClasses`, `.MuiLink-*` selectors and theme-context overrides
are not provided. Use a compiled consumer class through the root slot for additional styling.

```tsx
<Link
  underline="hover"
  variant="labelLarge"
  color="tertiary"
  slotProps={{
    root: { href: '/destinations', target: '_blank', rel: 'noreferrer' },
  }}
>
  Explore destinations (opens in a new tab)
</Link>
```

For an action without a navigation destination, choose `component="button"` and put its native
event/disabled props in the root slot. A native button root defaults to `type="button"`; an explicit
slot type can opt into native form submission. A custom routing/root component must forward props,
children, className and ref to a semantic native element and supply any button type it needs.
Link does not invent disabled-anchor semantics; an anchor without href retains native non-link behavior.

## Appearance, focus and layout

The default primary color resolves from the nearest CSS theme scope, including nested light/dark
themes and exported theme CSS. No browser theme observation or color calculation runs in Link.
The underline follows currentColor and skips glyph descenders where the browser supports it.
Keyboard focus adds the shared secondary-color 3px outline with a 3px offset; forced colors uses
native LinkText/ButtonText, GrayText for disabled buttons and Highlight for focus. Pointer hover
alone does not create that outline. Links do not add ripple, a state-layer
surface, padding, a minimum button footprint or component motion.

Links remain inline and wrap with prose. Inline text links use WCAG's inline target-size exception;
standalone application navigation still needs appropriate spacing and targets. `noWrap` keeps the
full accessible text and needs an application-constrained block or inline-block box, as Typography
documents. Multiline focus-outline fragments follow native inline formatting. Do not clip the focus
outline with a tight overflow-hidden ancestor. Theme colors must be paired with an appropriate
surface; arbitrary chosen roles are not a universal contrast guarantee.

Keep meaningful accessible names and valid destinations. Use descriptive visible text, and identify
new-window behavior to readers when applicable. Nested interactive elements inside a link are invalid
HTML and are not repaired by this component. Client handlers/ref callbacks require client ownership
in the consumer; styling and static native navigation remain usable from RSC without hydration.

## Sources and adaptation

Reviewed 2026-12-04:

- [MUI Link API](https://mui.com/material-ui/api/link/) and [Links guidance](https://mui.com/material-ui/react-link/),
  Material UI v9.6.0: public naming, defaults, polymorphic root and native keyboard behavior. No
  implementation code was copied.
- [Material3 theming](https://developer.android.com/develop/ui/compose/designsystems/material3),
  Material theming/color/typography sections: shared color roles and light/dark typography theming.
  Existing [Typography](typography.md) records exact AndroidX typography token provenance.
- [WAI APG Link](https://www.w3.org/WAI/ARIA/apg/patterns/link/): native anchor semantics and Enter activation.
- [WCAG target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and
  [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html): inline target-size
  exception and perceivable focus treatment.

Generic text Link is a web adaptation, not a separately specified MD3 component. The MD3 website's
[typography](https://m3.material.io/styles/typography/overview) and
[color roles](https://m3.material.io/styles/color/roles) pages required JavaScript in the available
reader. No Figma access or pixel parity is claimed. Keyboard underline and focus dimensions are
documented library choices consistent with its existing controls.

The pre-test inventory and actual evidence are retained under
`test-results/ui-review/link-2026-12-04`. Unexecuted browsers, physical devices, assistive technology
and Figma comparison remain UNVERIFIED. No visual baseline is created or approved by this change.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Link

Export: `linkClasses`. [Authoritative slot and class contract](../slots/link.md).

| Key               | Stable class                | Target, state or fallback                 |
| ----------------- | --------------------------- | ----------------------------------------- |
| `root`            | `md3e-Link-root`            | Always on the native root.                |
| `underlineAlways` | `md3e-Link-underlineAlways` | Root when `underline="always"` (default). |
| `underlineHover`  | `md3e-Link-underlineHover`  | Root when `underline="hover"`.            |
| `underlineNone`   | `md3e-Link-underlineNone`   | Root when `underline="none"`.             |

Export: `linkTokens`.

| Key                  | CSS custom property                   | Target, state or fallback                                                                    |
| -------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------- |
| `color`              | `--md-comp-link-color`                | Typography's `color` token, then the selected theme color role; `color="inherit"` inherits.  |
| `underlineColor`     | `--md-comp-link-underline-color`      | `currentColor`, including hover/focus activation.                                            |
| `underlineThickness` | `--md-comp-link-underline-thickness`  | `from-font`, including hover/focus activation.                                               |
| `underlineOffset`    | `--md-comp-link-underline-offset`     | `0.15em`, including hover/focus activation.                                                  |
| `focusOutlineColor`  | `--md-comp-link-focus-outline-color`  | Theme secondary color.                                                                       |
| `focusOutlineWidth`  | `--md-comp-link-focus-outline-width`  | `3px`; supply an explicit CSS length.                                                        |
| `focusOutlineOffset` | `--md-comp-link-focus-outline-offset` | `3px`; supply an explicit CSS length.                                                        |
| `disabledColor`      | `--md-comp-link-disabled-color`       | General Link `color` token, then theme on-surface color. Applies only to native `:disabled`. |
| `disabledOpacity`    | `--md-comp-link-disabled-opacity`     | `0.38`. Applies only to native `:disabled`.                                                  |

<!-- customization-contract:end -->
