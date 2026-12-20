# Source imports and ESM output

Omit JavaScript and TypeScript extensions in source imports and re-exports, including type-only imports.
For example, in [Button](../packages/react-md3e/src/components/button/button.component.tsx):

```ts
import { useRipple } from '../../internal/hooks/use-ripple.hook';
import type { ButtonProps } from './button.types';
```

Keep extensions on CSS and JSON assets. Use public entry names for package imports such as
`react`, `@base-ui/react/button`, and `@flaut-travel/react-md3e/theme`.
[ESLint](../eslint.config.mjs) enforces the convention with `import-x/extensions`.

## Build and consumers

Source checks use TypeScript's `Bundler` resolution. Vite resolves files and directory indexes and
writes explicit `.js` paths to emitted ESM. It preserves client directives. The `componentCss()`
plugin adds static CSS imports to the owning modules and emits a separate CSS-free `dist/node` graph.
See [CSS loading](css-loading.md#native-node-and-ssr-compatibility) for export conditions and SSR.

TypeScript retains source paths in emitted declarations. The
[declaration finalizer](../scripts/finalize-declarations.mjs) parses each `.d.ts` file with TypeScript
and resolves relative code paths against the declaration tree. It writes `/index.js` for directory
imports and fails the build if a code import cannot resolve. The pass covers imports, exports,
import types, module references, and augmentations. It leaves package names and asset paths intact.

For example, a declaration refers to `./button.types.js` and TypeScript resolves it to `button.types.d.ts`.
Consumers need no resolver plugin. Native Node.js does not search for missing ESM extensions.
Use `node:` built-ins and public package imports in directly executed scripts.

## Verification

Run `npm run build` before standalone checks.

- `npm run typecheck` checks [NodeNext and Bundler consumers](../packages/react-md3e/tests/types-consumer/)
  with `skipLibCheck: false`. The consumer tests also reject invalid Material 2 button variants.
- `npm run check:package` imports distributed JavaScript in Node.js and inspects the UI import graph.
- `npm run check` includes these steps, both Next.js bundlers, Vite, and Storybook.
  Next.js tests the React Server Component boundary. The other consumers also check automatic CSS loading.

See [TypeScript's library bundling guidance](https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html#considerations-for-bundling-libraries)
and [compiler API](https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API).
