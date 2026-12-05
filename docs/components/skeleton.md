# Skeleton

Native DOM props belong in the relevant `slotProps` entry. See the
[slot API and Material UI compatibility notes](../slots/skeleton.md) for replacement parts,
owner-state callbacks, native routing and the explicit own-prop contract.

A decorative loading placeholder, available from the root or `/skeleton`. It is a Server Component:
no hooks, hydration, or style calculation. MD3 does not specify a separate Skeleton catalog; this is
a web loading utility using the theme's `onSurface` tint and corner roles.

```tsx
<Skeleton variant="rounded" width="100%" height={120} animation="wave" />
```

`variant`: `text` (default), `rectangular`, `rounded`, `circular`. `animation`: `pulse` (default),
`wave`, or `false`. `width`/`height` accept native CSS sizing values. Native span attributes and ref in `slotProps.root`
are supported. Sizing uses ordinary inline width/height, with no generated rules. Other styling is
precompiled; reduced motion disables animation and forced colors preserves the boundary.

Skeleton is `aria-hidden` and `inert`; optional children are hidden while supplying intrinsic size.
Put `aria-busy` and an accessible loading message on the surrounding application region. A placeholder
never supplies loading status by itself. See `/essentials`, Storybook, and colocated tests.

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
| `blockSize`         | `--md-comp-skeleton-block-size`         | Root `block-size`; `1em`, or `auto` when an actual direct element child supplies size.                                                                                       |
| `waveColor`         | `--md-comp-skeleton-wave-color`         | The middle color stop of the wave pseudo-element gradient; `onSurface` mixed at 8% with transparent.                                                                         |
| `animationDuration` | `--md-comp-skeleton-animation-duration` | Pulse and wave cycle duration; `1.8s`, preserving their existing easing and trajectories.                                                                                    |

<!-- customization-contract:end -->
