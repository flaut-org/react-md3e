# Avatar slots

Implemented 2026-12-03. Avatar exposes MUI's `root`, `img` and `fallback` names while retaining
the MD3/List adaptation and server/image split documented in [Avatar](../components/avatar.md).
No MUI code was copied.

| Slot       | Default                  | Native props target and behavior                                                                                                                                                                                                                           |
| ---------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`     | `span`                   | Whole avatar: id, dir, raw ARIA, className, style, native events and root ref. Own `alt` supplies its accessible name unless root ARIA supplies one.                                                                                                       |
| `img`      | `img`                    | Actual Base UI image, mounted in server HTML when own `src` or `srcSet` is present. Accepts loading, sizes, decoding, native load/error callbacks and image ref.                                                                                           |
| `fallback` | `span` for image avatars | Base UI fallback containing children, the first Unicode code point of trimmed alt or the existing person icon. Without an image, default content remains directly inside the root; explicitly configuring this slot adds its requested fallback container. |

```tsx
<Avatar
  src="/alex.jpg"
  alt="Alex Morgan"
  slots={{ root: 'div' }}
  slotProps={{
    root: (state) => ({ id: 'alex', className: `avatar-${state.size}` }),
    img: { loading: 'lazy', sizes: '40px', decoding: 'async' },
    fallback: { className: 'initials' },
  }}
>
  AM
</Avatar>
```

Avatar's own props are `src`, `srcSet`, `alt`, `size`, `variant`, legacy `imgProps`, `children`,
`slots` and `slotProps`. Native HTML props are accepted through the corresponding slot only.
All native root attributes, including raw ARIA, move to `slotProps.root`. Generic top-level
native props are not inherited or forwarded. `AvatarOwnerState`, `AvatarSlots`, `AvatarSlotProps`,
`AvatarImgSlotProps` and `AvatarFallbackSlotProps` are intentional public types alongside the
existing Avatar props/size/variant types.

Every callback is resolved once during the public Avatar render, with one shared configuration
object: `{ src, srcSet, alt, size, variant, hasImage }`. Size/variant/alt have their resolved defaults;
`hasImage` means own src or srcSet is nonempty. This is a configuration snapshot, not a live
image-loading subscription. In particular, callbacks never receive MUI's `colorDefault` or Base UI's
`imageLoadingStatus`. Native load/error handlers observe actual posthydration image events, while
Base UI alone owns loading/error/success state and source replacement.

The public wrapper stays free of hooks and a client directive. It resolves slot callbacks before
passing ordinary props to the existing private AvatarImage client boundary. Thus an RSC callback
can compute serializable decorations without itself crossing that boundary. Intrinsic replacement
names and serializable resolved props work from server callers. Event callbacks, callback refs and
ordinary function replacements used by the image client boundary require a consumer client component
or another valid React client reference. The image client boundary receives no unresolved slot
callbacks. Image load state does not rerender the server wrapper or rerun those callbacks.

Legacy `imgProps` remains supported. For ordinary values, `slotProps.img` wins; classes concatenate,
styles merge with new slot values winning, and new slot event handlers run before legacy handlers.
Both image refs receive the same actual DOM node and retain React 19 callback cleanup. Sources stay
owned by `src`/`srcSet`; the inner image's alt remains empty and image/fallback remain aria-hidden,
because the root owns the accessible name. Root naming role and required size/variant selectors,
component-owned children/raw HTML and image lifecycle data attributes cannot be replaced through
slot props. Explicit root aria-hidden continues to be respected. No style generation is added.

Custom slots must forward native props, children where applicable and ref to the actual node. The
Base UI root, image and fallback primitives remain responsible for image behavior; replacement DOM
uses their render composition API. Registered own-prop-only library components receive those native
props through their registered native slot, including when Avatar itself is used as a replacement.
Default refs remain typed to span/img/span; this API does not infer a polymorphic native ref from a
replacement or support replacement-specific required props.

## Compatibility and sources

Official MUI sources accessed 2026-12-03:

- [Avatar API](https://mui.com/material-ui/api/avatar/) reports root/img/fallback, with a div root
  and Person-icon fallback. The names are compatible; this library retains its native span root,
  entire-fallback-content customization and MD3 styles instead of promising MUI's internal DOM.
- [MUI v9.6.0 Avatar source](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Avatar/Avatar.js)
  provides the versioned reference for its slots and client loading model. This implementation
  deliberately keeps server configuration separate from Base UI image state.
- [Base UI Avatar](https://base-ui.com/react/components/avatar), with installed 1.9.0 source,
  supplies the actual keepMounted lifecycle, fallback stacking, prehydration HTML and cached-image
  behavior. Completed prehydration requests do not replay native load/error events.
- [Material List specifications](https://m3.material.io/components/lists/specs) is the recorded
  provenance for the default 40px avatar; its JavaScript content was not readable in this audit.
  The existing size/shape conveniences remain documented adaptations. Figma was not accessed.

MUI `component`, `classes`, `sx`, native top-level inheritance, live client ownerState and arbitrary
variant strings are not implemented. `sizes` stays a native image-slot prop. All actual Avatar
anatomy is replaceable; no additional MUI-only feature or runtime styling dependency was added.

Focused source type/SSR/event/ref verification is recorded under
`test-results/ui-review/all-slots-2026-12-02/avatar/`. Browser image lifecycle, image inspection,
cross-browser, full distribution/RSC checks and independent QA are coordinated by the parent and
remain UNVERIFIED until executed. No visual baseline has been updated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `avatarClasses` from the component's public entry or the package root.

| Key        | Stable class           | Target and purpose                                                                                                                                                                                                                                         |
| ---------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`     | `md3e-Avatar-root`     | Whole avatar: id, dir, raw ARIA, className, style, native events and root ref. Own alt supplies its accessible name unless root ARIA supplies one.                                                                                                         |
| `img`      | `md3e-Avatar-img`      | Actual Base UI image, mounted in server HTML when own src or srcSet is present. Accepts loading, sizes, decoding, native load/error callbacks and image ref.                                                                                               |
| `fallback` | `md3e-Avatar-fallback` | Base UI fallback containing children, the first Unicode code point of trimmed alt or the existing person icon. Without an image, default content remains directly inside the root; explicitly configuring this slot adds its requested fallback container. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
