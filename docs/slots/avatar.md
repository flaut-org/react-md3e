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

Contract recorded before implementation, 2026-12-05. The [customization contract](../customization.md)
defines the `md3e` layer, physical DOM inheritance and ordinary consumer-class overrides. Import
readonly `avatarClasses` / `AvatarClassKey` and `avatarTokens` / `AvatarTokenKey` from
`@flaut-travel/react-md3e/avatar` or the package root. Classes attach to actual native slots,
including replacements, and merge with consumer classes without adding wrappers.

| Key          | Stable class             | Target and purpose                                                                                                                                                                                                                                         |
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

The direct no-image fallback remains unwrapped, so no `fallback` class is emitted in that branch.
Configuring its slot still creates the documented fallback container. The built-in icon receives
its class in either branch. Base UI's `data-loading` / `data-error` remain CSS-driven lifecycle
inputs; no public loading/success classes, hooks or style-only state are added. Compatibility
`data-md3-avatar`, size and variant markers remain, while library structure uses stable classes.
Arbitrary consumer SVG fallback content retains its existing 60% sizing through a narrow native SVG
content selector; consumer nodes are not cloned, and that compatibility selector is not a library
structural hook. The built-in silhouette has its precise semantic class.

### Component tokens

All names start with `--md-comp-avatar-`. Set tokens on the native root or a physical DOM ancestor;
the library consumes them through CSS `var()` fallbacks without assigning public defaults inline or
on descendants. Image/fallback inherit physically from the same root; Avatar owns no portal.

| Key              | CSS custom property                 | Exact fallback / scope                                                                                                               |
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

Typography is consumed once on the root and inherited by the fallback, including its Base UI branch.
Forced colors deliberately retain Canvas/CanvasText colors and the `1px` visible boundary rather
than custom colors. Consumer slot CSS can override individual parts, but root tokens are the coupled
way to change the whole avatar. For example:

```tsx
<Avatar
  src="/alex.jpg"
  alt="Alex Morgan"
  slotProps={{
    root: {
      className: 'profile-avatar',
      style: { [avatarTokens.containerSize]: '48px', [avatarTokens.fontSize]: '18px' },
    },
    img: { className: 'profile-avatar-photo', style: { [avatarTokens.imageObjectFit]: 'contain' } },
  }}
>
  AM
</Avatar>
```

Ordinary unlayered consumer classes, or classes in an `app` layer declared after `md3e` with
`@layer reset, md3e, app`, override library presentation without repeated selectors or `!important`.
<!-- customization-contract:end -->
