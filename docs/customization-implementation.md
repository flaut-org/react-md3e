# Add or change CSS customization

Before editing CSS, read the [customization contract](customization.md), the component design guide,
and the corresponding [slot guide](slots/README.md). Update the slot guide first.
Describe each class target and condition, each token's scope, and the fallback when no override is set.
Document only real parts and supported controls.

## Declare the public API

Colocate the maps with the component in `*.classes.ts` and `*.tokens.ts`.
Export the readonly objects and key types through the component's public entry and package root.
For example, these are subsets of the [TextField classes](../packages/react-md3e/src/components/text-field/text-field.classes.ts)
and [tokens](../packages/react-md3e/src/components/text-field/text-field.tokens.ts):

```ts
export const textFieldClasses = {
  root: 'md3e-TextField-root',
  inputLabel: 'md3e-TextField-inputLabel',
} as const;

export type TextFieldClassKey = keyof typeof textFieldClasses;

export const textFieldTokens = {
  labelFontSize: '--md-comp-text-field-label-font-size',
} as const;

export type TextFieldTokenKey = keyof typeof textFieldTokens;
```

Use explicit `as const` objects. The [reference generator](../scripts/generate-customization-reference.mjs)
reads literal keys and values. Use `md3e-<Component>-<key>` for classes and `--md-comp-<component>-<property>` for tokens.
Keep token names unique across maps. For example, Calendar's hypothetical `dayIndicatorSize` and CalendarDay's
`indicatorSize` would both map to `--md-comp-calendar-day-indicator-size`.
Use a distinct parent role such as `cellIndicatorSize`.

A part that delegates all visual styling can export an empty readonly token map with a `never` key type.
Name the visual owner in the guide. Do not invent unused tokens or add wrappers to populate the map.

## Attach classes

1. Use the semantic slot name for each native part. Document any styling-only parts, such as an outline notch.
2. Attach stable classes alongside the extracted classes. Merge consumer classes in every render branch,
   including replacements, portals, loading states, empty states, and polymorphic roots.
3. Preserve native and ARIA attributes, compatibility markers, Base UI behavior, and [slot composition](slots/implementation-guide.md).
   Do not add wrappers, runtime registries, React context, or client directives for styling.
4. Import structural selector constants directly from `*.classes`. Importing the component barrel can create evaluation cycles.
   For shared private parts without a documented public class, reuse the native part's extracted class constant.
   Do not expose generated hashes or depend on diagnostic data attributes for structural styling.

Keep browser states such as focus, value, and autofill in CSS. Use Base UI state attributes for state that Base UI owns.
If you expose a state class, select its constant in the existing `className` or render callback.
Do not derive checked, open, or selected classes from controlled props alone. Uncontrolled changes would leave them stale.

Keep disabled states above ordinary variant and selection rules. Use `:where()` to reduce unnecessary specificity,
but keep state selectors strong enough to override the base rules. Do not use `!important` to block application overrides.

## Consume tokens

Use `var(${tokens.someProperty}, existingFallback)` where the style reads the value.
Keep the original units and preserve unitless numbers during serialization.
Share typography and geometry tokens between parts that must align, such as the TextField label and legend.
Do not expose private animation samples as tokens.

Keep public tokens inherited. Do not assign public defaults inline, on descendants, or in a parent component's styles.
Use [`componentValue(names, fallback, contextualNames)`](../packages/react-md3e/src/styles/component-value.ts)
at build time for composition defaults. Order `names` from specific to general.
The helper checks all public names before the corresponding private `--_md3e-context-*` properties.
By default, `contextualNames` includes every supplied name. Pass an explicit subset when a composition sets only
some of those defaults. Unused fallback chains increase the size of extracted CSS.

Keep the `md3e` layer across automatic, compatibility, and aggregate assets.
Preserve [CSS splitting, deduplication, source maps, and client directives](css-loading.md).
Avoid runtime rule generation or style insertion.

## Verify the change

1. Before testing or reading implementation results, record independent invariants under the
   [UI quality workflow](testing/ui-quality.md). Snapshots and current code do not define correct behavior.
2. Add colocated coverage for class forwarding, inherited token values, and ordinary application overrides.
   Check both stylesheet orders and both controlled and uncontrolled interaction.
   Include nested scopes, portals, outlined geometry, browser states, reduced motion, forced colors, and RTL where applicable.
3. Run `npm run docs:customization` to regenerate the grouped guides and [complete reference](customization-classes.md).
   Run `npm run check:customization` to check for drift without writing files.
4. Build the package before linting. Run `npm run check` for package, server import, CSS, browser, and bundler checks.
   Verify layer order and tree shaking against the built package.
5. Follow the UI workflow for real browser inspection and independent review. Never approve image baselines automatically.
   Mark unexecuted checks UNVERIFIED.

## Coordinate parallel changes

Assign each public component, its slot guide, its tests, and any private children explicitly.
A public child needs its own assignment. Agree on ownership before editing shared styles and types.
Leave root exports, package metadata, shared helpers, grouped guides, generation, and changesets to the coordinator.
The coordinator runs the global builds, browser integration, and independent QA.

Work only on your assigned files. Avoid shared build output, global fixes, and commits to a shared branch.
Report the files and contracts you changed, the checks you ran, and any remaining gaps.
Use scoped commands while others edit the workspace. For example:

```sh
npm exec -- eslint packages/react-md3e/src/components/text-field --fix
npm exec -- prettier docs/slots/text-field.md --write
```

Do not pass a path to `npm run lint:fix` to limit its scope. The script also passes `.` to ESLint.
