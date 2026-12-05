# Search slots

Accessed 2026-12-03:

- [MUI InputBase API](https://mui.com/material-ui/api/input-base/) (`root` and native `input`).
- [MUI TextField API](https://mui.com/material-ui/api/text-field/) distinguishes the field component
  from its native `htmlInput`. Search uses InputBase's native `input` name because it has no label or
  outlined/filled field component between its bar and input.
- [MUI Dialog API](https://mui.com/material-ui/api/dialog/) supplies `paper` and `backdrop` names for
  the expanded modal anatomy. Its React transition/container slots do not exist in Search's CSS
  choreography. Search has a persistent outer root and calls the actual portal `portal`.
- [Base UI Dialog](https://base-ui.com/react/components/dialog) and
  [Input](https://base-ui.com/react/components/input) remain the interaction primitives.
- [Material Search accessibility](https://m3.material.io/components/search/accessibility) was requested
  but returned only a JavaScript shell in the web reader. Existing MD3/web adaptations remain documented
  in [Search](../components/search.md); no new Figma or Google visual-parity claim is made.

There is no direct Material UI Search counterpart. These are names for this library's contained
Search anatomy, with MUI's replacement/owner-state prop convention. No MUI source was copied.

| Slot                          | Default  | Target                                                                   |
| ----------------------------- | -------- | ------------------------------------------------------------------------ |
| `root`                        | `div`    | Persistent enclosing Search layout and generated root id                 |
| `anchor`                      | `div`    | Outer-margin wrapper that hides during expanded-view handoff             |
| `bar`                         | `div`    | Persistent SearchBar's native surface                                    |
| `input`                       | `input`  | Persistent Base UI Input's actual searchbox                              |
| `leading`, `trailing`         | `span`   | Persistent adornment wrappers, when their content is present             |
| `clearButton`                 | `button` | Persistent clear IconButton's native root, when clearable                |
| `portal`                      | `div`    | Actual Base UI Dialog portal root                                        |
| `backdrop`                    | `div`    | Actual Base UI Dialog backdrop                                           |
| `paper`                       | `div`    | Actual Base UI Dialog popup, including header/results/status             |
| `header`                      | `div`    | Expanded header containing its live bar and private inert source picture |
| `viewBar`                     | `div`    | Expanded SearchBar's native surface                                      |
| `viewInput`                   | `input`  | Expanded Base UI Input's actual searchbox                                |
| `viewLeading`, `viewTrailing` | `span`   | Expanded bar's adornment wrappers                                        |
| `viewClearButton`             | `button` | Expanded clear IconButton's native root, when clearable                  |
| `backButton`                  | `button` | IconButton root composed with the actual Base UI Dialog Close            |
| `viewActions`                 | `span`   | Inner measured/fading wrapper for `viewTrailing` content                 |
| `results`                     | `div`    | Rounded results surface and its owned busy state                         |
| `resultsContent`              | `div`    | Named, focusable, scrolling results region and arrow-key delegation      |
| `loadingIndicator`            | `div`    | Progressbar rendered while loading                                       |
| `empty`                       | `div`    | Fallback when children are absent and loading/empty text is present      |
| `status`                      | `p`      | Polite, atomic live status                                               |

`slots` replaces native parts while retaining SearchBar, Base UI Input/Dialog/Close and IconButton
behavior. Custom parts must forward native props and refs to equivalent native elements; input slots
must yield an `HTMLInputElement`. Registered library components such as Surface and Button receive
injected DOM props through their own nested native slots. Replacements add no wrapper DOM. The
hidden theme anchor, single named form-value input and inert copied adornment picture are private.
There is no `transition` slot: native CSS coordinates the shared geometry/text/adornment lifecycle.

`slotProps` accepts native props or `(ownerState) => nativeProps` for each part. Callbacks resolve
once per Search render, including currently unmounted parts, and see the shared current query as
`value`, accepted open state, resolved layout/loading/disabled/readOnly/fullWidth/clearable booleans
and explicitly declared own props. Owner state and slot configuration are never DOM attributes.

Top-level own props are `label`, `placeholder`, `value`, `defaultValue`, `onChange`, `onSearch`,
`name`, `form`, `disabled`, `readOnly`, `fullWidth`, `leading`, `trailing`, `disableClearable`,
`clearText`, `inputRef`, `inputProps`, `children`, `open`, `defaultOpen`, `onOpenChange`, `onClose`,
`layout`, `keepMounted`, `disableEscapeKeyDown`, `backText`, `resultsLabel`, `loading`, `loadingText`,
`statusText`, `emptyText`, `viewTrailing`, `viewProps`, `viewInputRef`, `container`, `slots`, `slotProps`.
Generic `id`, `dir`, `className`, `style`, `ref`, DOM events and raw ARIA belong to the relevant slot.
The default native target for existing generic Search attributes is `slotProps.root`.

```tsx
<Search
  label="Search destinations"
  slots={{ root: 'section', header: 'header' }}
  slotProps={{
    root: { id: 'destination-search', className: 'destination-search' },
    input: { 'autoComplete': 'off', 'aria-describedby': 'destination-help' },
    paper: (state) => ({ 'id': 'destination-view', 'data-query': state.value }),
    resultsContent: { 'aria-describedby': 'destination-help' },
  }}
>
  <button type="button">Paris</button>
</Search>
```

Legacy `inputProps` still supplies both inputs. Each input's slot props win conflicting ordinary
attributes and merge classes/styles/events. `viewProps` remains the legacy `paper` target; its refs
and handlers compose with `slotProps.paper`, whose ordinary attributes win. `inputRef` and
`viewInputRef` remain intentional native-input aliases alongside their slot refs. The persistent bar,
expanded bar, region and popup refs retain internal registration and React 19 cleanup.

Search owns required structure/state markers, shared form value, input type/role/value/disabled state,
persistent dialog associations, expanded query id, popup dialog role/name/modal state, results region
role/tab index, loading progress semantics and live-status semantics. Paper ids can be customized;
the persistent input controls that exact resolved id. Consumer handlers run before internal optional
actions and can cancel them with `preventDefault`; Base UI keeps its modal registration and lifecycle.
Consumer classes/styles merge with extracted classes. Measured anchor geometry remains component-owned.

The migration preserves default DOM, compiled styles, motion tokens and the private inert picture.
Focused source-import type cases and browser cases live in Search's `tests` directory. Its isolated
browser bundle consumes source behavior with existing extracted style modules and writes no library
build output. Type/browser verification across the delegated SearchBar migration and independent
normal/reduced-motion/image review are required before claiming the complete family verified.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `searchClasses` from the component's public entry or the package root.

| Key                | Stable class                   | Target and purpose                                                       |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------ |
| `root`             | `md3e-Search-root`             | Persistent enclosing Search layout and generated root id                 |
| `anchor`           | `md3e-Search-anchor`           | Outer-margin wrapper that hides during expanded-view handoff             |
| `bar`              | `md3e-Search-bar`              | Persistent SearchBar's native surface                                    |
| `input`            | `md3e-Search-input`            | Persistent Base UI Input's actual searchbox                              |
| `clearButton`      | `md3e-Search-clearButton`      | Persistent clear IconButton's native root, when clearable                |
| `portal`           | `md3e-Search-portal`           | Actual Base UI Dialog portal root                                        |
| `backdrop`         | `md3e-Search-backdrop`         | Actual Base UI Dialog backdrop                                           |
| `paper`            | `md3e-Search-paper`            | Actual Base UI Dialog popup, including header/results/status             |
| `header`           | `md3e-Search-header`           | Expanded header containing its live bar and private inert source picture |
| `viewBar`          | `md3e-Search-viewBar`          | Expanded SearchBar's native surface                                      |
| `viewInput`        | `md3e-Search-viewInput`        | Expanded Base UI Input's actual searchbox                                |
| `viewClearButton`  | `md3e-Search-viewClearButton`  | Expanded clear IconButton's native root, when clearable                  |
| `backButton`       | `md3e-Search-backButton`       | IconButton root composed with the actual Base UI Dialog Close            |
| `viewActions`      | `md3e-Search-viewActions`      | Inner measured/fading wrapper for viewTrailing content                   |
| `results`          | `md3e-Search-results`          | Rounded results surface and its owned busy state                         |
| `resultsContent`   | `md3e-Search-resultsContent`   | Named, focusable, scrolling results region and arrow-key delegation      |
| `loadingIndicator` | `md3e-Search-loadingIndicator` | Progressbar rendered while loading                                       |
| `empty`            | `md3e-Search-empty`            | Fallback when children are absent and loading/empty text is present      |
| `status`           | `md3e-Search-status`           | Polite, atomic live status                                               |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
