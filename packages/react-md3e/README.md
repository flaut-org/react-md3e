# @flaut-travel/react-md3e

Material 3 Expressive components for React 19 and React DOM 19. The package includes TypeScript declarations
and precompiled CSS. It uses Base UI for interaction and does not require a client theme provider.

## Install the beta

```sh
npm install @flaut-travel/react-md3e@beta
```

The API can change before the stable release. Check the
[changelog](https://github.com/flaut-org/react-md3e/blob/main/packages/react-md3e/CHANGELOG.md) before upgrading.

## Render a component

```tsx
import { Button, ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({ sourceColor: '#386a20' });

export default function Page() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="filled" href="/account">
        View account
      </Button>
    </ThemeProvider>
  );
}
```

Run `createTheme` on the server or in a build script. Omit `theme` to use the compiled defaults.
`ThemeProvider` renders a CSS scope without React context. `Button` renders an anchor for `href`
and hydrates for interaction. Define browser event handlers in a Client Component.

Use the [component catalog](https://github.com/flaut-org/react-md3e#component-support) to find a component,
its composition parts, and differences from Material UI. For example, buttons use `filled` rather than
`contained`. Calendars and date pickers need `Temporal.PlainDate` and compatible `Intl` support.
If either runtime lacks support, install a compatible global polyfill there before rendering.

## Load styles

CSS-aware bundlers load styles with each component. No manual CSS import or library compiler is required.
The styles use modern CSS, including `light-dark()`, `color-mix()`, and `linear()`.

With Next.js Webpack, add `'@flaut-travel/react-md3e'` to `experimental.optimizePackageImports` to keep
unrelated styles out of root imports. Alternatively, replace all root imports with subpaths:

```tsx
import { Button } from '@flaut-travel/react-md3e/button';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
```

Vite and Turbopack support both forms without extra configuration. Native Node.js imports omit CSS.
For HTML-only rendering, supply styles through your asset pipeline.
See [CSS loading and server rendering](https://github.com/flaut-org/react-md3e/blob/main/docs/css-loading.md).

## Customize a component

Pass native attributes to the appropriate [slot](https://github.com/flaut-org/react-md3e/blob/main/docs/slots/README.md).
For example, `slotProps.root` targets the button itself:

```tsx
<Button slotProps={{ root: { type: 'submit', className: 'save' } }}>Save</Button>
```

Declare `@layer reset, md3e, app;` before loading library CSS. Put resets in `reset` and overrides in `app`.
Use the [class and token reference](https://github.com/flaut-org/react-md3e/blob/main/docs/customization-classes.md)
for nested parts and design values. For example, `textFieldClasses.inputLabel` targets the label,
and `textFieldTokens.labelFontSize` names its font size variable. Do not target generated class names.

## Configure the theme

- [Generate a theme or export static CSS](https://github.com/flaut-org/react-md3e/blob/main/docs/theming.md).
  The default color scheme follows the operating system.
- [Restore a saved preference before paint](https://github.com/flaut-org/react-md3e/blob/main/docs/theming.md#restore-a-saved-preference-before-first-paint)
  with `InitColorSchemeScript` and `<ThemeProvider colorScheme="inherit">`.
- [Load fonts in your app](https://github.com/flaut-org/react-md3e/blob/main/docs/fonts.md).
  The default font stack does not download Roboto.
- [Choose a motion scheme](https://github.com/flaut-org/react-md3e/blob/main/docs/motion.md).
  `motionScheme` defaults to `expressive` independently of the palette. Both schemes respect reduced motion.

## License

Original code is MIT licensed. The package includes `LICENSE`, `THIRD_PARTY_NOTICES.md`, and the
[third-party licenses](https://github.com/flaut-org/react-md3e/tree/main/packages/react-md3e/licenses).
