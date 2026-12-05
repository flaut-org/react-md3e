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
tokens and stable semantic classes. Import the readonly `listClasses` / `listTokens` maps and
`ListClassKey` / `ListTokenKey` types from `/list` or the package root. Every class below attaches
to the actual list root, including native, forwarding and registered replacements; no wrapper is added.

| Key / condition                                             | Stable class                                                                              | Target and purpose                                                                       |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `root`                                                      | `md3e-List-root`                                                                          | Static list or selectable Base UI ToggleGroup/listbox native root.                       |
| `standard`, `segmented`                                     | `md3e-List-standard`, `md3e-List-segmented`                                               | Exactly one resolved visual variant.                                                     |
| `disablePadding`                                            | `md3e-List-disablePadding`                                                                | `disablePadding=true`; defaults become zero without suppressing supplied padding tokens. |
| `selectionNone`, `selectionSingle`, `selectionMultiple`     | `md3e-List-selectionNone`, `md3e-List-selectionSingle`, `md3e-List-selectionMultiple`     | Exactly one resolved selection configuration, not current selected values.               |
| `disabled`, `readOnly`                                      | `md3e-List-disabled`, `md3e-List-readOnly`                                                | Corresponding true selectable-list prop; never emitted by a static list.                 |
| `controlStart`, `controlEnd`                                | `md3e-List-controlStart`, `md3e-List-controlEnd`                                          | Resolved selectable indicator position; neither is emitted by a static list.             |
| `indicatorRadio`, `indicatorCheckbox`, `indicatorCheckmark` | `md3e-List-indicatorRadio`, `md3e-List-indicatorCheckbox`, `md3e-List-indicatorCheckmark` | Resolved selectable indicator, including the mode's default; absent in static mode.      |

| Token key                             | CSS custom property                                                  | Existing fallback and scope                                                                                                                                                                                     |
| ------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                                 | `--md-comp-list-gap`                                                 | Root item gap: segmented `2px`, standard `0px`.                                                                                                                                                                 |
| `paddingBlock`                        | `--md-comp-list-padding-block`                                       | Root block padding `8px`; `0px` with `disablePadding`.                                                                                                                                                          |
| `paddingInline`                       | `--md-comp-list-padding-inline`                                      | Root inline padding `0px`, including `disablePadding`.                                                                                                                                                          |
| `innerCornerRadius`                   | `--md-comp-list-inner-corner-radius`                                 | Segmented inner row corners use `--md-sys-shape-corner-extra-small` / `4px`; standard `0px`.                                                                                                                    |
| `outerCornerRadius`                   | `--md-comp-list-outer-corner-radius`                                 | Segmented first/last outer row corners use `--md-sys-shape-corner-large` / `16px`; standard `0px`.                                                                                                              |
| `expandedSegmentedItemContainerColor` | `--md-comp-list-expand-expanded-list-item-segmented-container-color` | Existing expanded segmented row surface role (`--md-sys-color-surface`); the legacy name remains supported. Explicit ListItem expanded/general container colors take precedence over this composition fallback. |

Tokens are consumed as CSS fallbacks, never declared as public defaults on children or inline.
They work on the root or any physical DOM ancestor; a nearer declaration overrides an inherited one.
General gap, padding and corner controls remain effective in both variants and with disabled padding.
Private inherited geometry channels coordinate ListItem's first/last corners, so root tokens are the
coupled geometry control. ListItem's own selected/expanded shapes and row skin retain their existing
precedence and are customized through ListItem; List does not own selection colors or native form controls.
The expanded segmented color targets a direct ListItem root using its semantic class and the existing
primitive-owned open attribute. Other structural rules likewise use exported class constants.
Compatibility data attributes, native/ARIA states and Base UI behavior remain unchanged.

For ordinary local CSS use `slotProps.root.className`; application-layer or unlayered rules override
the library layer before or after its assets load. None of these classes mirrors browser focus or
uncontrolled selected state. Static List stays server-compatible and has no new client boundary.
<!-- customization-contract:end -->
