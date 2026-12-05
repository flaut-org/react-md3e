# ThemeProvider slots

Reviewed 2026-12-03 against the official [MUI ThemeProvider API](https://mui.com/material-ui/customization/theming/#themeprovider),
[MUI structural slot guidance](https://mui.com/material-ui/customization/overriding-component-structure/)
and [MUI v9.6.0 ThemeProvider implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/styles/ThemeProvider.tsx).
No MUI implementation source was copied.

MUI ThemeProvider distributes a theme through React context and has no native root slot. This
library's ThemeProvider is a CSS scope that renders a native element, so `root` is an explicit
architecture adaptation of MUI's general slot pattern. It stays compatible with RSC and does not
add hooks, context, a client directive, CSS rule insertion or runtime token generation.

| Slot   | Default | Purpose                                                                                 |
| ------ | ------- | --------------------------------------------------------------------------------------- |
| `root` | `div`   | CSS scope, generated token variables, native attributes, styles, event handlers and ref |

The complete own-prop list is `children`, `theme`, `colorScheme`, `slots` and `slotProps`.
Move native attributes, `id`, `dir`, ARIA/data attributes, `className`, `style`, generic DOM events
and `ref` into `slotProps.root`. Native top-level props are not accepted or forwarded.

`ThemeProviderSlotProps.root` accepts a static object or a callback receiving
`ThemeProviderOwnerState`: `{ theme: Theme | undefined, colorScheme: 'light' | 'dark' | 'system' | 'inherit' }`.
The callback receives the supplied theme object unchanged; an omitted theme is `undefined` because
the compiled default scope supplies its values through CSS. An omitted color scheme resolves to
`system`. Explicit `inherit` follows the nearest ancestor scheme instead of resetting to the OS.
The callback resolves once per render and its state never becomes a DOM attribute.

**Source-breaking alpha migration:** callbacks previously assigning this value to
`ColorSchemePreference` must use `ColorSchemeScope` or explicitly exclude `inherit` before persisting
a preference. This applies even when the particular provider never supplies `inherit`, because the
owner-state type is shared. See [callback scheme migration](../theming.md#alpha-migration-callback-scheme-types).

```tsx
<ThemeProvider
  theme={theme}
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ colorScheme }) => ({ 'id': 'app-theme', 'data-preference': colorScheme }),
  }}
>
  {children}
</ThemeProvider>
```

`slots.root` accepts broad React `ElementType` replacements like MUI's slot pattern. Slot props
retain the default div's types. Replacement-specific required props and polymorphic ref types are
not inferred or supplied: configure extra required props in a consumer adapter and forward native
props, children and ref to the actual scope element. Registered own-prop-only library components
receive native decorations through their registered native root slot.

The compiled scope class merges with the consumer class; generated theme variables merge with
consumer styles, whose values win. ThemeProvider owns `data-md3-theme`, `data-color-scheme` and
children. Root slot types exclude children and raw HTML. The default remains one div without an
additional wrapper. Registration also lets a parent primitive compose native relationships,
handlers and refs into ThemeProvider's root without expanding its public own-prop API.

Static props work in RSC. Owner-state callbacks execute during rendering without hooks; consumer
functions cannot cross an RSC-to-client serialization boundary. Native event handlers and callback
refs belong in consumer client code. Theme generation remains in the separate `/theme` entry.

MUI theme functions, context merging, `sx`, storage-based scheme controls and MUI internals are
outside this API. Existing scope CSS, nested CSS inheritance and descendant motion retain their
existing contract; this slot change does not claim Figma or DOM parity with MUI.

Focused verification is recorded in
`test-results/ui-review/all-slots-2026-12-02/theme-provider/`. Type and source runtime checks cover
callbacks, forwarding, SSR and composition. Browser visual, hydration, automatic CSS extraction,
independent QA and aggregate build checks require parent integration evidence and remain
UNVERIFIED in this component task.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `themeProviderClasses`, `ThemeProviderClassKey`,
`themeProviderTokens` and `ThemeProviderTokenKey` from the component's public entry or the package root.

| Key       | Stable class                 | Native target and condition                                                     |
| --------- | ---------------------------- | ------------------------------------------------------------------------------- |
| `root`    | `md3e-ThemeProvider-root`    | The one CSS scope element, including native and forwarding replacements         |
| `light`   | `md3e-ThemeProvider-light`   | Root when `colorScheme="light"`; selects the light scheme                       |
| `dark`    | `md3e-ThemeProvider-dark`    | Root when `colorScheme="dark"`; selects the dark scheme                         |
| `system`  | `md3e-ThemeProvider-system`  | Root when `colorScheme="system"` or omitted; follows the OS preference          |
| `inherit` | `md3e-ThemeProvider-inherit` | Root when `colorScheme="inherit"`; follows the nearest ancestor/document scheme |

Exactly one scheme class accompanies `root`; consumer classes merge with both semantic classes and
the private extracted class. Only the explicit `system` rule sets `color-scheme: light dark`.
A nested light/dark scope fixes that subtree's scheme; a nested system scope follows the OS even
inside an explicitly light/dark ancestor. Scope styling uses these classes, while the protected
`data-md3-theme` and `data-color-scheme` markers remain for existing integrations and diagnostics.

| Token key         | CSS custom property                         | Consumed property  | Exact default                             |
| ----------------- | ------------------------------------------- | ------------------ | ----------------------------------------- |
| `color`           | `--md-comp-theme-provider-color`            | `color`            | `var(--md-sys-color-on-surface)`          |
| `backgroundColor` | `--md-comp-theme-provider-background-color` | `background-color` | `var(--md-sys-color-surface)`             |
| `fontFamily`      | `--md-comp-theme-provider-font-family`      | `font-family`      | `var(--md-sys-typescale-body-large-font)` |

These controls customize the scope's own foreground, background and default text family, not every
descendant component's independent design role. They are consumed through `var()` fallbacks, never
declared as library defaults, so values on an ancestor remain effective in nested scopes. A root
override affects that subtree only; unrelated siblings retain their own defaults. Generated theme
variables still supply the same system-role defaults and merge before consumer slot styles.
`slotProps.root.style` accepts these computed token keys or other `--*` properties without a cast
(the shared `ComponentStyle` contract), while checking ordinary CSS properties and native refs/events.

```tsx
<ThemeProvider
  colorScheme="dark"
  slotProps={{
    root: {
      className: 'booking-theme',
      style: { [themeProviderTokens.fontFamily]: 'Georgia, serif' },
    },
  }}
>
  {children}
</ThemeProvider>
```

An ordinary application class can override scope declarations, including `color-scheme`, before or
after library CSS because the library lives in `md3e`. Use `@layer reset, md3e, app` and put intentional
overrides in `app` or leave them unlayered; no repeated selector or `!important` is needed. Tokens follow
physical DOM inheritance: a portal outside this native scope needs its own scope/ancestor styles.
No hooks, context, client boundary, wrappers or runtime CSS are introduced by this customization API.
<!-- customization-contract:end -->
