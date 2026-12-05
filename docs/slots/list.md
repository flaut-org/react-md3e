# List slots

Implemented 2026-12-03. List exposes its existing native list wrapper as `root` in both static and
selectable modes. There is no additional wrapper or subheader part.

| Slot | Default element | Native props target                                                                |
| ---- | --------------- | ---------------------------------------------------------------------------------- |
| root | `ul`            | The list itself; selectable modes retain Base UI ToggleGroup and `role="listbox"`. |

`slots.root` accepts a native tag or custom component. Custom components must forward native props,
children and ref to the actual list element. Registered library components use the shared native-slot
bridge. Static List stays a server-compatible wrapper; only selectable modes enter the existing
client implementation. Slots add no styles, runtime style insertion or extra client directive.

```tsx
<List
  selectionMode="single"
  value={language}
  onValueChange={setLanguage}
  slots={{ root: CustomListRoot }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Language',
      'id': 'languages',
      'className': state.variant === 'segmented' ? 'segmented-language-list' : undefined,
      'ref': listRef,
    }),
  }}
>
  <ListItem value="en" primary="English" />
  <ListItem value="fr" primary="Français" />
</List>
```

List own props are `variant`, `disablePadding`, `selectionMode`, `value`, `defaultValue`,
`onValueChange`, `disabled`, `readOnly`, `controlPosition`, `selectionIndicator`, `children`, `slots`
and `slotProps`, subject to the existing static/single/multiple union. Native attributes, raw ARIA,
generic DOM events, `className`, `style`, `id`, `dir` and `ref` belong in `slotProps.root`.
Selectable lists require a root object or callback return containing `aria-label` or
`aria-labelledby`; empty/whitespace-only names are rejected at runtime.

Root props accept a static object or owner-state callback. `ListOwnerState` supplies resolved
`variant`, `disablePadding`, `selectionMode`, `disabled`, `readOnly`, `controlPosition` and
`selectionIndicator`. Static mode reports disabled/readOnly `false`, controlPosition `end` and an
undefined indicator. Selectable indicators default to `radio` for single and `checkbox` for multiple.
This is configuration state; the primitive's uncontrolled selection is not exposed as owner state.
The callback resolves once per List render without exposing owner state to the DOM.

Consumer classes merge with compiled defaults; styles and handlers use the shared composition rules.
List's structural data selectors, listbox role, orientation and own disabled/readOnly/multiple ARIA
states remain protected. Consumer handlers run before the existing list handlers; preventing default
suppresses List's optional typeahead. Selection and roving focus still belong to Base UI. Root refs
compose with the existing selected-entry controller and retain React 19 cleanup. Static root refs
pass directly to the rendered node. Consumers replacing `ul` are responsible for valid child markup
and any native static-list semantics their chosen tag requires.

## MUI correspondence and limits

Sources accessed 2026-12-03:

- [Official MUI List API](https://mui.com/material-ui/api/list/).
- [MUI List implementation](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/List/List.js),
  master as read on the access date; no implementation source copied.
- [Base UI ToggleGroup](https://base-ui.com/react/components/toggle-group).
- [WAI-ARIA APG Listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).

MUI's root customization uses `component`; `root` is the matching anatomy name for this library's
shared slot API. MUI's `subheader` is supplied content and a root styling condition, while this List
has no existing subheader API or node. This change does not invent one. MUI dense context, `classes`,
`sx`, runtime theme overrides, native prop inheritance and `.MuiList-*` selectors are unsupported.
MD3 standard/segmented variants and List's selectable behavior remain library APIs. ListItem owns
its own composition and is migrated independently. No MD2 DOM compatibility or Figma parity is claimed.

## Focused verification

The dated invariant inventory and implementation-session report are under
`test-results/ui-review/all-slots-2026-12-02/list/`. Colocated tests cover root typing, server markup,
protected semantics, callback state, custom/registered roots, selection, focus, native events/ref
cleanup and narrow RTL layout. Browser checks use source implementations and existing extracted CSS
without rebuilding the package or starting a server. Aggregate distribution, production RSC/streaming
and independent QA are coordinated separately.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `listClasses` from the component's public entry or the package root.

| Key    | Stable class     | Target and purpose                                                               |
| ------ | ---------------- | -------------------------------------------------------------------------------- |
| `root` | `md3e-List-root` | The list itself; selectable modes retain Base UI ToggleGroup and role="listbox". |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
