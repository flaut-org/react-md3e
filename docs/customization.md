# CSS customization

Accepted contract, 2026-12-05. This document is the source of truth for the component-by-component
rollout. The rollout must implement and verify the contract before claiming release readiness.

## Three independent extension points

1. **Component tokens** change a component's design without depending on its DOM selectors. Each
   component exports a readonly `<component>Tokens` object of CSS custom-property names, for example
   `textFieldTokens.labelFontSize`. Names use `--md-comp-<component>-<property>` and preserve existing
   documented component tokens. Components consume tokens with their current system-token or literal
   defaults as CSS `var()` fallbacks; they never write public override defaults inline or redeclare
   them on every child. Private calculation variables keep the `--_` prefix and are not public API.
2. **Stable classes** target semantic parts and finite prop-derived states. Each public component
   exports a readonly `<component>Classes` object and a `<Component>ClassKey` type. Values follow
   `md3e-<Component>-<key>`, for example `md3e-TextField-inputLabel`. Import them from the component's
   public subpath or the package root. These exports are plain constants, not generated CSS hashes,
   React hooks, CSS imports, or runtime style registration. Keys and values are a versioned API.
3. **Slots** attach a local `className` or `style` or replace a semantic native element. Existing
   `slots`/`slotProps`, refs, event composition and component-owned ARIA relationships remain intact.
   Adding classes must not add wrappers or turn passive server components into client components.

Native structural parts carry both their stable class and the private Linaria class. Library-owned
structural selectors use the exported class constants, not private `data-md3-*` markers, tag names or
generated hashes. Existing data markers may remain for compatibility and diagnostics but are not the
customization API. Finite states already known during render may expose namespaced state classes.
For truly private shared anatomy with no public slot contract, reuse the native part's existing
extracted class constant rather than adding duplicate styling-only DOM labels. Those private classes
are not exported from public entry points and are not a consumer API; public-part selectors must
continue to use their documented semantic constants.
Browser-derived states stay in CSS (`:focus`, `:focus-visible`, `:has()`, autofill, etc.); do not add
React state, observers or effects just to manufacture a focused/floating class. Base UI-owned state
attributes and real native semantics remain valid internal inputs where the primitive owns the state.
Never remove ARIA/native attributes to replace them with a class.

## Cascade guarantee

Every library CSS asset puts its rules in the single named **`md3e`** layer. The build applies the
same wrapping to automatically imported private assets and all public compatibility/aggregate CSS
entries. Per-component splitting, canonical asset deduplication, source maps and client directives
must be preserved. There is no runtime rule generation, CSS registry or style insertion.

Declare application ordering before styles can stream or lazy-load:

```css
@layer reset, md3e, app;
```

Put broad application resets in `reset`, not outside layers. In particular, an unlayered
`button, input, textarea, select { font: inherit; }` outranks layered component typography. Put
intentional application overrides in `app` or leave them unlayered. For ordinary declarations, those
overrides outrank the library even when an internal state selector is more specific and regardless
of CSS chunk order. Layers do not override inline styles or reverse `!important` semantics; the
library must not use important declarations to defeat customization. Animation/transition origin
rules still apply: compare final settled state when testing a changed animated property.

The ordering prelude must precede every library stylesheet, including the automatic stylesheet of
`InitColorSchemeScript`. Import application globals before the bootstrap in a Next root layout;
declaring the order after `md3e` first appears cannot move an already established layer.

Internal selector priority must remain coherent. Use `:where()` for nonessential selector weight
when helpful, but do not mechanically lower state selectors below their own base styles. Do not
ask consumers to repeat a class, depend on generated hashes, or escalate `!important`.

Unavailable-state controls take precedence over ordinary variant/selection controls. A disabled
toggle consumes its disabled tokens even when selected/unselected tokens are also supplied. Lower
nonessential state-selector specificity instead of escalating consumer overrides.

## Example: TextField

```tsx
import { TextField, textFieldClasses, textFieldTokens } from '@flaut-travel/react-md3e/text-field';

<TextField
  label="Destination"
  slotProps={{ root: { className: 'flight-field' }, inputLabel: { className: 'flight-label' } }}
/>;
```

```css
@layer reset, md3e, app;

@layer app {
  .flight-field {
    --md-comp-text-field-label-font-size: 11px;
    --md-comp-text-field-label-line-height: 12px;
    --md-comp-text-field-label-font-weight: 500;
  }

  .flight-label {
    text-transform: uppercase;
  }

  .flight-field .md3e-TextField-inputLabel {
    letter-spacing: 0.08em;
  }
}
```

The class and token exports let CSS-in-JS consumers interpolate stable identifiers instead of
duplicating the strings. A Linaria consumer can use `${textFieldTokens.labelFontSize}: 11px` and
`.${textFieldClasses.inputLabel}` in its own extracted styles. Plain CSS needs no compiler at all.
The library does not expose a runtime `sx` resolver or require consumers to install Linaria.

General label tokens apply to both resting and floating states. A documented floating-specific
token takes precedence over its general token, then falls back to the existing MD3 system role.
Outlined label and notch text must consume the same effective floating typography (family, size,
line height, weight, tracking and transform), including geometry derived from line height. Prefer
root tokens for this coupled change: arbitrary slot-only CSS cannot automatically style a sibling
legend without reading computed styles, which the library deliberately does not do.

Native slot `style` also accepts CSS custom properties directly, including computed keys from a
token map, without a type assertion. The public `ComponentStyle` type combines React CSS properties
with `--*` properties for reusable style objects while still rejecting misspelled ordinary properties.
Custom-property values are strings or numbers; dimensions need explicit CSS units.

Tokens follow **physical DOM inheritance**. A portaled popup does not inherit from an unrelated
trigger/field root. Put popup tokens on a shared theme/container ancestor or the documented popup
slot's style/class. Component guides identify the relevant boundary. The library does not read or
copy computed styles to pretend portals are DOM descendants.

Composed components use private contextual defaults, never public child-token declarations that
shadow an application's ancestor overrides. Precedence is public specific token, public general
token, private contextual specific/general default, then the original system/literal default.
The build-time-only `componentValue()` helper forms that fallback chain; private context names use
`--_md3e-context-<component>-<property>` and are not a new public customization API.

## Component author checklist

Before editing component CSS, document its semantic classes, their targets and any state conditions
in its component/slot guide. Follow [the implementation guide](customization-implementation.md).

Slot guides may group related state keys by their prop/condition; the generated component guides and
complete reference enumerate every literal identifier. This avoids hand-maintaining duplicate
classnames while retaining both the exact API and its semantic target/condition documentation.

- Keep `*.classes.ts` and `*.tokens.ts` next to their owner; export them from its existing barrel.
- Use explicit readonly literal objects, not runtime factories or class-name generators. Expose
  `<Component>TokenKey` alongside the token map. Do not re-export private implementation helpers.
- Attach each class to the actual intended native slot, including primitive `render` composition,
  replacement components, portals, loading/empty branches and polymorphic roots. Merge consumer
  classes instead of replacing them. A class is not permission to change semantic slot ownership.
- Expose meaningful component design controls with existing defaults. Do not create a token for
  every private animation sample or state-machine detail, or replace existing system tokens globally.
- Keep CSS-only state detection and all keyboard, pointer, disabled, forced-color, RTL and motion
  behavior. New public state classes must be namespaced and documented where emitted.
- Preserve all existing compatibility markers while migrating library structural selectors. A
  primitive-owned attribute or a browser pseudo-class is not a public structural styling hook.
- Update component docs with exact exported keys, their DOM targets and token fallback behavior.
- Add focused coverage for class forwarding, ordinary-class overrides and token consumption. The
  parent performs built-package RSC, CSS layer/order, browser and tree-shaking integration checks.

## Verification contract

Default presentation and interactions remain unchanged. Verify single-class overrides both before
and after the library stylesheet, across resting/floating/focused/error/disabled/autofill states.
Verify tokens in nested scopes, portals and outlined geometry; default behavior under reduced motion,
forced colors and RTL; and unchanged RSC boundaries and native-Node imports. Document pre-test UI
invariants independently under the [UI quality workflow](testing/ui-quality.md). Never approve new
visual baselines automatically. Missing execution evidence stays UNVERIFIED.

## References and provenance

- [Plasma TextField token contract](https://github.com/salute-developers/plasma/blob/064c6916ea299db8e9c41b69d20a3cc622083d6b/packages/plasma-new-hope/src/components/TextField/TextField.tokens.ts)
  and its [label-state consumption](https://github.com/salute-developers/plasma/blob/064c6916ea299db8e9c41b69d20a3cc622083d6b/packages/plasma-new-hope/src/components/TextField/variations/_label-placement/base.ts)
  informed the public component-token pattern. No Plasma implementation is copied.
- [MUI CSS classes](https://mui.com/material-ui/customization/how-to-customize/#overriding-nested-component-styles)
  informed familiar class-map exports, not MD2 aliases or a styling-engine dependency.
- [CSS cascade layer ordering](https://www.w3.org/TR/css-cascade-5/#layer-order) defines the priority
  guarantee; it is independent of Linaria's extraction and generated hash names.
- [Styling contract](styling-contract.md), [CSS loading](css-loading.md),
  [architecture](architecture.md), and [slots](slots/README.md) retain their separate responsibilities.
