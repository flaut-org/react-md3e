# Avatar

An `Avatar` displays an image, initials, or an icon. Import it from the package root or `/avatar`.
For a 40px avatar in a [ListItem](list.md), set `leadingKind="avatar"` and pass an `Avatar` to `leading`.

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

## Accessible names and fallback content

The example leaves `alt` empty because the adjacent text already names the person.
For a standalone image, set `alt="Alex Morgan"`. The root keeps a single accessible name and
`role="img"` while the image loads, after it loads, and if it fails.
You can also name the root with `aria-label` or `aria-labelledby` in `slotProps.root`.
An unnamed avatar defaults to `aria-hidden="true"`. An explicit `aria-hidden` takes precedence.

| Prop             | Behavior                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `children`       | Initials or an icon to show while the image loads, if it fails, or if no source is set                                   |
| `src`, `srcSet`  | Image sources for Base UI Avatar                                                                                         |
| `alt`            | Accessible name for the root. Defaults to an empty string.                                                               |
| `size`           | `small` (32px), `medium` (40px, default), or `large` (56px)                                                              |
| `variant`        | `circular` (default), `rounded` (the theme's small corner), or `square`                                                  |
| `slotProps.img`  | Native image props such as `loading`, `sizes`, `ref`, `onLoad`, and `onError`. Set `src`, `srcSet`, and `alt` on Avatar. |
| `imgProps`       | Legacy image props. `slotProps.img` takes precedence and composes handlers, styles, and refs.                            |
| `slotProps.root` | Native attributes, styles, and ref for the outer `span`                                                                  |

Without children, the fallback is the first Unicode code point of the trimmed `alt` text, or a
person icon if that text is empty. See [Avatar slots](../slots/avatar.md) for custom fallbacks.

The default 40px circle fits the Material List avatar slot. The other sizes and shapes are library
extensions. Avatars use `primaryContainer`, `onPrimaryContainer`, and `titleMedium` from the nearest
theme. Forced colors preserve a visible boundary.

Initials stay on one line, both in a list and on their own. As the document font grows, the
initials scale up to half the preset avatar size: 16px for small, 20px for medium, and 28px for
large. This keeps short initials inside the fixed shape while the adjacent name can grow and wrap.
Use `avatarTokens.fontSize` to override the cap, for example with a custom `avatarTokens.containerSize`.

## Image loading

Avatars without an image need no hydration. For images, the server renders an `img` with
Base UI's `keepMounted` option. The browser can start loading before hydration and respects
`loading="lazy"` and `srcSet`. The fallback remains visible until the client resolves the load state.
Loading and failed images use `visibility: hidden` to preserve the layout and lazy-load intersection.

Native `onLoad` and `onError` handlers observe events after hydration. Base UI resolves completed
requests without replaying those events.

The **Components/Avatar** stories illustrate sizes, shapes, and list composition.
The `/selection-controls` fixture exercises loading, failures, source changes, and server-created themes.
Colocated tests also cover streaming, accessible names, and stable dimensions before hydration.

## References

- [Material List specifications](https://m3.material.io/components/lists/specs) and the List token
  research documented in [List](list.md), for the default 40px leading avatar. Material does not have
  a separate avatar component specification in this library's recorded component references.
- [Base UI Avatar](https://base-ui.com/react/components/avatar), including its keepMounted, stacking,
  server-rendering and loading/error guidance; documentation and version 1.9.0 source inspected on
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
| `fontSize`       | `--md-comp-avatar-font-size`        | System `title-medium-size`, then `1rem`, capped at half the preset size: `16px` small, `20px` medium, `28px` large.                  |
| `lineHeight`     | `--md-comp-avatar-line-height`      | System `title-medium-line-height`, then `1.5rem`.                                                                                    |
| `fontWeight`     | `--md-comp-avatar-font-weight`      | System `title-medium-weight`, then `500`.                                                                                            |
| `letterSpacing`  | `--md-comp-avatar-letter-spacing`   | System `title-medium-tracking`, then `0.0125rem`.                                                                                    |
| `iconSize`       | `--md-comp-avatar-icon-size`        | `60%` inline/block size for the default silhouette and existing consumer SVG fallback content.                                       |
| `imageObjectFit` | `--md-comp-avatar-image-object-fit` | `cover` on the actual native image.                                                                                                  |

<!-- customization-contract:end -->
