# Avatar

See the [slot API and Material UI compatibility notes](../slots/avatar.md). Native props,
className, style and ref belong in `slotProps.root`; image props use `slotProps.img`.

Avatar owns the image/initials presentation previously embedded in the List leading slot. It is
available from the package root and /avatar. List can allocate its avatar slot without owning the
avatar's colors, shape, typography or image loading.

```tsx
import { Avatar, List, ListItem } from '@flaut-travel/react-md3e';

export function Travelers() {
  return (
    <List>
      <ListItem
        primary="Alex Morgan"
        secondary="Trip organizer"
        leading={<Avatar src="/alex.jpg">AM</Avatar>}
        leadingKind="avatar"
      />
    </List>
  );
}
```

This image is decorative because the adjacent list text names the person. For a standalone meaningful
avatar, set alt="Alex Morgan". The visible avatar root owns one role=img accessible name throughout
loading, failure and success; the inner img/fallback do not create duplicate names. Empty alt defaults
to decorative aria-hidden=true. Explicit aria-hidden is respected; aria-label or aria-labelledby can supply the root name as well.

| Prop                                              | Contract                                                                                      |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| children                                          | Fallback initials or icon, visible when src is absent or fails/loading                        |
| src / srcSet                                      | Image sources; Base UI Avatar manages their lifecycle                                         |
| alt                                               | Root accessible name; empty means decorative                                                  |
| size                                              | small=32px, medium=40px (default), large=56px                                                 |
| variant                                           | circular (default), rounded (theme small corner), square                                      |
| imgProps                                          | Native img props except src/srcSet/alt/children; supports loading, sizes, ref, onLoad/onError |
| slotProps.root native span props, class/style/ref | Apply to the outer HTMLSpanElement                                                            |

Without children, the first Unicode code point of trimmed alt is the fallback; with no name, a
simple person silhouette is used. Small/large sizes and rounded/square variants are library
conveniences with familiar API names, not additional official Material avatar variants. The circular
40px default comes from the Material List avatar slot. Colors use primaryContainer/onPrimaryContainer
and titleMedium typography from the nearest theme. Forced colors retain a visible boundary.

Avatar's wrapper and initials-only path stay server-compatible without hooks or hydration. Image
loading uses a nested private AvatarImage client boundary based on Base UI Avatar. keepMounted puts
the real img in the server HTML, so loading begins before hydration and native lazy/srcSet behavior
works. Native img onLoad/onError callbacks observe events after hydration; already-completed server
image requests are resolved by Base UI without replaying native callbacks. Fallback remains visible until hydration determines load status. Loading/error images use
visibility:hidden, preserving lazy-load intersection and the avatar's dimensions. No style rules
are generated or inserted at runtime.

Components/Avatar stories cover initials, image, failure, automatic initial, sizes, shapes and List
composition. /selection-controls exercises actual load/error/source replacement and server-created
themes. Colocated tests cover pre-JavaScript HTML, streaming, stable loading dimensions, lazy image
callbacks, failure/recovery, decorative/meaningful names, dark themes, system colors and accessibility.

## References

- [Material List specifications](https://m3.material.io/components/lists/specs) and the List token
  research documented in [List](list.md), for the default 40px leading avatar. Material does not have
  a separate avatar component specification in this library's recorded component references.
- [Base UI Avatar](https://base-ui.com/react/components/avatar), including its keepMounted, stacking,
  server-rendering and loading/error guidance; documentation and installed 1.9.0 source inspected on
  2026-11-15. The CSS and fallback silhouette are independently authored. Figma parity is not claimed.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Avatar

Export: `avatarClasses`. [Authoritative slot and class contract](../slots/avatar.md).

| Key          | Stable class             | Target, state or fallback                                                                                                                                                                                                                                  |
| ------------ | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`       | `md3e-Avatar-root`       | Whole avatar: id, dir, raw ARIA, className, style, native events and root ref. Own alt supplies its accessible name unless root ARIA supplies one.                                                                                                         |
| `img`        | `md3e-Avatar-img`        | Actual Base UI image, mounted in server HTML when own src or srcSet is present. Accepts loading, sizes, decoding, native load/error callbacks and image ref.                                                                                               |
| `fallback`   | `md3e-Avatar-fallback`   | Base UI fallback containing children, the first Unicode code point of trimmed alt or the existing person icon. Without an image, default content remains directly inside the root; explicitly configuring this slot adds its requested fallback container. |
| `icon`       | `md3e-Avatar-icon`       | Existing native SVG person silhouette, only when children and a usable alt initial are absent; not its internal circle/path or arbitrary consumer icons.                                                                                                   |
| `sizeSmall`  | `md3e-Avatar-sizeSmall`  | Root with `size="small"`.                                                                                                                                                                                                                                  |
| `sizeMedium` | `md3e-Avatar-sizeMedium` | Root with `size="medium"`, including the default.                                                                                                                                                                                                          |
| `sizeLarge`  | `md3e-Avatar-sizeLarge`  | Root with `size="large"`.                                                                                                                                                                                                                                  |
| `circular`   | `md3e-Avatar-circular`   | Root with `variant="circular"`, including the default.                                                                                                                                                                                                     |
| `rounded`    | `md3e-Avatar-rounded`    | Root with `variant="rounded"`.                                                                                                                                                                                                                             |
| `square`     | `md3e-Avatar-square`     | Root with `variant="square"`.                                                                                                                                                                                                                              |
| `hasImage`   | `md3e-Avatar-hasImage`   | Root when own `src` or `srcSet` is nonempty; this is source configuration, not load success.                                                                                                                                                               |

Export: `avatarTokens`.

| Key              | CSS custom property                 | Target, state or fallback                                                                                                            |
| ---------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `containerSize`  | `--md-comp-avatar-container-size`   | Root inline and block size: `40px` medium, `32px` small, `56px` large; one override remains effective in every size.                 |
| `containerShape` | `--md-comp-avatar-container-shape`  | Root border radius: system `corner-full`, then `9999px` for circular; system `corner-small`, then `8px` for rounded; `0` for square. |
| `containerColor` | `--md-comp-avatar-container-color`  | System `primary-container` on the root, with the existing generated light/dark fallback.                                             |
| `contentColor`   | `--md-comp-avatar-content-color`    | System `on-primary-container` on the root, inherited by text and default icon.                                                       |
| `fontFamily`     | `--md-comp-avatar-font-family`      | System `title-medium-font`, then the generated default font family.                                                                  |
| `fontSize`       | `--md-comp-avatar-font-size`        | System `title-medium-size`, then `1rem`.                                                                                             |
| `lineHeight`     | `--md-comp-avatar-line-height`      | System `title-medium-line-height`, then `1.5rem`.                                                                                    |
| `fontWeight`     | `--md-comp-avatar-font-weight`      | System `title-medium-weight`, then `500`.                                                                                            |
| `letterSpacing`  | `--md-comp-avatar-letter-spacing`   | System `title-medium-tracking`, then `0.0125rem`.                                                                                    |
| `iconSize`       | `--md-comp-avatar-icon-size`        | `60%` inline/block size for the default silhouette and existing consumer SVG fallback content.                                       |
| `imageObjectFit` | `--md-comp-avatar-image-object-fit` | `cover` on the actual native image.                                                                                                  |

<!-- customization-contract:end -->
