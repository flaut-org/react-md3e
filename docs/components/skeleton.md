# Skeleton

Use `Skeleton` to reserve space while content loads. Import it from the package root or `/skeleton`.
This server-compatible placeholder uses the theme's `onSurface` tint and corner roles.
Material 3 has no separate Skeleton specification.

```tsx
<Skeleton variant="rounded" width="100%" height={120} animation="wave" />
```

Choose `text` (default), `rectangular`, `rounded`, or `circular` for `variant`. Set `width` and `height`
to CSS sizes. Without explicit sizes, Skeleton reserves space for its hidden children, including
numbers and text that wraps across lines.
For native attributes and refs on the outer `span`, use [`slotProps.root`](../slots/skeleton.md).

`animation` accepts `pulse` (default), `wave`, or `false`. Reduced motion disables animation.
Forced colors preserve a visible boundary. Only the dimensions use inline styles.

The placeholder is `aria-hidden` and `inert`. Set `aria-busy` on the surrounding region and provide
an accessible loading message. The placeholder does not announce progress.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Skeleton

Export: `skeletonClasses`. [Authoritative slot and class contract](../slots/skeleton.md).

| Key            | Stable class                 | Target, state or fallback                                                 |
| -------------- | ---------------------------- | ------------------------------------------------------------------------- |
| `root`         | `md3e-Skeleton-root`         | Every native root.                                                        |
| `text`         | `md3e-Skeleton-text`         | Root with `variant="text"` (the default).                                 |
| `rectangular`  | `md3e-Skeleton-rectangular`  | Root with `variant="rectangular"`.                                        |
| `rounded`      | `md3e-Skeleton-rounded`      | Root with `variant="rounded"`.                                            |
| `circular`     | `md3e-Skeleton-circular`     | Root with `variant="circular"`.                                           |
| `pulse`        | `md3e-Skeleton-pulse`        | Root with `animation="pulse"` (the default).                              |
| `wave`         | `md3e-Skeleton-wave`         | Root with `animation="wave"`; its `::after` paints the wave.              |
| `withChildren` | `md3e-Skeleton-withChildren` | Root when `Boolean(children)` is true, matching `ownerState.hasChildren`. |

Export: `skeletonTokens`.

| Key                 | CSS custom property                     | Target, state or fallback                                                                                                                                                    |
| ------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`    | `--md-comp-skeleton-container-color`    | Root `background-color`; `onSurface` mixed at 12% with transparent.                                                                                                          |
| `borderRadius`      | `--md-comp-skeleton-border-radius`      | Root `border-radius` in every variant; rectangular `0px`, text `--md-sys-shape-corner-extra-small` / `4px`, rounded `--md-sys-shape-corner-medium` / `12px`, circular `50%`. |
| `blockSize`         | `--md-comp-skeleton-block-size`         | Root `block-size`; `1em` when empty, `auto` for text or element children.                                                                                                    |
| `waveColor`         | `--md-comp-skeleton-wave-color`         | The middle color stop of the wave pseudo-element gradient; `onSurface` mixed at 8% with transparent.                                                                         |
| `animationDuration` | `--md-comp-skeleton-animation-duration` | Pulse and wave cycle duration; `1.8s`, preserving their existing easing and trajectories.                                                                                    |

<!-- customization-contract:end -->
