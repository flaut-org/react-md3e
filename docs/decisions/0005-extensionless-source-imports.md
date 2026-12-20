# 0005: Extensionless source imports

Accepted 2026-11-15. Supersedes the relative `.js` source paths in
[ADR 0004](0004-button-behavior-and-object-styles.md).

## Decisions

- Omit JavaScript and TypeScript extensions in source imports and re-exports, including type imports.
  Keep CSS and JSON extensions explicit.
- Retain ESM output and public package exports. Vite writes explicit `.js` paths to emitted JavaScript
  and preserves client boundaries.
- After `tsc`, use the TypeScript parser and resolver to normalize declaration paths.
  Appending `.js` alone would miss directory indexes. The
  [declaration finalizer](../../scripts/finalize-declarations.mjs) runs only at build time.
- Enforce source spelling with ESLint. Check published declarations under NodeNext and Bundler
  with `skipLibCheck: false`. Consumers need no custom runtime resolver or compiler plugin.

## Verification

Check native Node.js imports, consumer types, and production Next.js and Storybook builds.
An invalid Material 2 button variant must still fail type checking. See [module resolution](../module-resolution.md).
