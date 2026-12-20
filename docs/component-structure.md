# Component ownership and test placement

Start in [packages/react-md3e/src/components](../packages/react-md3e/src/components/).
Use the [slot inventory](slots/components.json) to find a public component's implementation and guide.
For an overview of other source directories, see [architecture](architecture.md#ownership-and-boundaries).

## Choose the owner

- Nest a private component used by one parent in a named directory under that parent.
  For example, [ActionListControl](../packages/react-md3e/src/components/list/list-item/action-list-item/action-list-control/)
  belongs to the action row, not to every list item.
- Keep public composition parts under their semantic owner, even when callers supply them as children.
  [DialogContent](../packages/react-md3e/src/components/dialog/dialog-content/) owns `DialogContentText`.
  [Card](../packages/react-md3e/src/components/card/) owns its actions, content, media, and action area.
- When multiple implementations share a component, give it a top-level directory.
  [ListItemContent](../packages/react-md3e/src/components/list-item-content/) serves multiple row types and menu content.
  [MenuSurface](../packages/react-md3e/src/components/menu-surface/) serves Menu and Autocomplete.
  Do not move a component for hypothetical reuse.
- Keep shared family contracts at the nearest common owner. For example, [List](../packages/react-md3e/src/components/list/)
  owns the selection context used by the selectable list and its rows.
- Keep [ThemeProvider](../packages/react-md3e/src/theme/theme-provider/) with the theme feature.
  Its UI imports must stay independent of the generator.

Location does not determine visibility. Export only the intended API through an `index.ts`,
the [package root](../packages/react-md3e/src/index.ts), and the relevant
[package exports](../packages/react-md3e/package.json). Private children need no barrel.

## Name and place files

| File                                                       | Contents                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------- |
| `component-name.component.tsx`                             | React implementation                                           |
| `component-name.types.ts`                                  | Props, owner state, and slot types                             |
| `component-name.styles.ts`                                 | [Typed styles](styling-contract.md) extracted at build time    |
| `component-name.classes.ts` and `component-name.tokens.ts` | [Public class and token maps](customization-implementation.md) |
| `contexts/*.context.ts`                                    | Context shared by branches of the owning component             |
| `tests/`                                                   | Behavior and type checks for the owner                         |

Keep these files together. A private variant can reuse its parent's types and styles.
Place private React hooks in [internal/hooks](../packages/react-md3e/src/internal/hooks/README.md).
Use kebab-case filenames such as `use-ripple.hook.ts` and React names such as `useRipple`.
Do not add a client boundary for directory placement or styling.

For example, inspect the List family from the repository root:

```sh
git ls-files packages/react-md3e/src/components/list packages/react-md3e/src/components/list-item-content
```

Keep application examples out of the package. Apply the same ownership rules to extracted
[Storybook examples](../stories/) and [fixture components](../apps/next-fixture/app/).
Keep framework filenames such as `page.tsx` and `layout.tsx` and Storybook's metadata conventions.

## Tests and verification

Place a focused child test in the child's `tests` directory. Put integration checks for a family at
the family root under `tests`. Colocate hook, style, and theme tests with their respective modules.

| Scope                     | Discovery and command                                                                                                                                                                                 |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit tests                | [`npm run test:unit`](../scripts/run-unit-tests.mjs) matches `packages/react-md3e/src/**/tests/*.test.mjs` and `packages/react-md3e/tests/slots/*.test.mjs`.                                          |
| Browser behavior          | [`npm run test:browser`](../playwright.config.ts) matches `**/tests/**/*.browser.spec.ts`. It starts the built Next.js, Storybook, and Vite consumers.                                                |
| Component and style types | [`tsconfig.tooling.json`](../tsconfig.tooling.json) checks `*.types.tsx` and other TypeScript files in source test directories during `npm run typecheck`.                                            |
| Published declarations    | [Consumer profiles](../packages/react-md3e/tests/types-consumer/) check NodeNext and Bundler resolution with `skipLibCheck: false`.                                                                   |
| Fixture integration       | Keep route-specific tests [beside the route](../apps/next-fixture/app/components/tests/). [`npm run test:http`](../apps/next-fixture/tests/fixture.test.mjs) exercises the production Next.js server. |

Run `npm run build` before standalone unit or type checks. For browser tests, also build the consumers with
`npm run build:fixture`, `npm run build:vite-fixture`, and `npm run build:storybook`.
Follow [UI Invariant Discovery](testing/ui-quality.md) before testing UI behavior.

Production TypeScript projects exclude source test directories. The [declaration build](../packages/react-md3e/tsconfig.build.json)
also excludes test and spec files. [Package validation](../scripts/check-package.mjs) rejects test paths in packed files.
