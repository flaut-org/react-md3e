# Toolbar slots

Toolbar exposes explicit own props and eight replacement parts from its existing docked/floating
anatomy. Native HTML props, generic events, id, dir, className, style and ref belong in the relevant
slot. No new host wrapper, CSS rule, state store or client entry point is introduced.

| Slot          | Default | Actual target                                                                    |
| ------------- | ------- | -------------------------------------------------------------------------------- |
| root          | div     | Existing outer placement/token scope; the usual native migration and ref target. |
| controls      | div     | Actual Base UI Toolbar root, or named group for passive keyboard behavior.       |
| surface       | div     | Existing main action surface.                                                    |
| leading       | div     | Leading content; also contains children when primaryAction is present.           |
| middle        | div     | Children region, only without primaryAction and when children are provided.      |
| primaryAction | div     | Persistent embedded action wrapper, only with primaryAction.                     |
| trailing      | div     | Trailing content wrapper, only when provided.                                    |
| fab           | div     | Existing separate persistent FAB wrapper, only with a FAB.                       |

`ToolbarSlots`, `ToolbarSlotProps`, `ToolbarRootSlotProps`, `ToolbarControlsSlotProps` and
`ToolbarOwnerState` describe the contract. `slotProps` is required with a named root object or
callback. Nonempty aria-label or aria-labelledby is supplied in **slotProps.root** and routed to
the actual controls toolbar/group. The outer placement frame remains semantically passive, as
before. Role and orientation belong to the actual controls primitive; arbitrary native roles,
controls tabIndex and separate controls accessible names cannot override them.

```tsx
<Toolbar
  variant="floating"
  primaryAction={<Button>Publish</Button>}
  slots={{ root: 'section', surface: 'section', trailing: 'aside' }}
  slotProps={{
    root: ({ color }) => ({ 'aria-label': 'Document commands', 'className': `tools-${color}`, 'dir': 'rtl' }),
    controls: { id: 'document-tools', ref: controlsRef },
    surface: { title: 'Editing commands' },
    trailing: { 'data-command-region': 'secondary' },
  }}
>
  <Button>Save</Button>
</Toolbar>
```

Every slot accepts native props or an owner-state callback. Each rendered part resolves its
callback once per parent render; callbacks for absent conditional parts do not run. Owner state
contains normalized variant/color/orientation/position/placement/alignment, docked fullWidth,
shape/dense/elevation, fabPosition, hasFab/hasPrimary, keyboardNavigation/loopFocus, scroll behavior
and threshold, plus **parent-configured expanded** (`expanded ?? defaultExpanded`). Toolbar remains
a passive/server composition wrapper: uncontrolled client scroll/focus updates do not rerender
server-created slot content or mirror state into the parent. Live expanded/hidden/inert data remain
owned by the existing behavior adapter and can be used by authored CSS. Controlled parent rerenders
provide new callback configuration normally. Live hidden/hover/focus state is not advertised.

Classes/styles merge with existing compiled defaults. Native event handlers and React 19 refs
reach their actual part; controls native handlers compose before internal focus/navigation work,
and preventing the controls key event vetoes navigation. Use controls.onKeyDown/onFocusCapture for
that group interaction. Root handlers/ref remain attached to the outer placement frame, so a
bubbling root event may observe work already handled by controls. The existing client ref hook
retains its private controls ref alongside the consumer ref. Owned role, orientation, current
expanded/hidden markers, layout selectors, persistent/collapsible markers and inert regions remain
coherent. Slot props cannot replace component-owned children or inject raw HTML.

Floating compositions retain each ordinary region's intrinsic size. Their existing surface is the
local scroll area when all actions cannot fit, including an expanded primary action and adjacent
FAB; focusing an offscreen command reveals its own native target in LTR and RTL. Transparent
forwarding replacements retain that behavior through the existing classes and markers. An existing
ToolbarOverflow host remains capped to the surface width for its automatic menu measurement.

Own props are children, variant, color, orientation, position, placement, leading, trailing,
primaryAction, align, keyboardNavigation, loopFocus, scrollTarget, scrollThreshold, fullWidth,
shape, dense, scrollBehavior, fab, fabPosition, expanded, defaultExpanded, onExpandedChange,
elevation, slots and slotProps. The existing docked/floating discriminated union still rejects
unsupported combinations. Selection/action state stays in authored controls. ToolbarOverflow is
an independently owned public child with its own slot contract.

Replacements must forward native props, children and ref to compatible actual nodes. All default
slot types are div-typed; selecting a custom element does not infer its additional required props
or ref type. Registered own-prop-only library components use the shared native-slot bridge in the
same module graph, including the actual Base UI render path. Keep replacement identities stable
outside render. RSC consumers use serializable intrinsic tags or suitable client forwarding
components; event/callback/ref values obey ordinary React serialization constraints. Static
keyboardNavigation=false/no-scroll/no-controlled-behavior mode retains no ToolbarBehavior instance.
Styling remains extracted and introduces no mandatory provider.

## Material UI comparison and provenance

Reviewed 2026-12-03 against the official [MUI Toolbar API](https://mui.com/material-ui/api/toolbar/)
(v9.6.0), [component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
(v9.6.0), [Base UI Toolbar](https://base-ui.com/react/components/toolbar) (installed 1.9.0), and
[WAI-ARIA Toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/).
The MUI API's root is the closest naming counterpart. Its dense/gutters/regular CSS rules do not
represent independent hosts. The other seven names explicitly expose this library's existing MD3
layout; they are not a promise that MUI Toolbar publishes those interior slots. Native top-level
forwarding, sx/classes/theme overrides, disableGutters and MUI regular/dense variant aliases are
not introduced. This library retains docked/floating variants and its existing dense boolean.

The API-linked [versioned Toolbar source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Toolbar/Toolbar.js)
returned a web-tool error during this task; its contents were not inspected or copied. The current
[MD3 specs](https://m3.material.io/components/toolbars/specs) returned JavaScript-required text.
The [design document](../components/toolbar.md) records previously accessed numerical sources,
versioned Android references, geometry and motion adaptations. Fresh Figma/video conformance is not
established by this API migration. No MUI implementation code was copied.

## Verification boundaries

Dated initial discovery, retained first failures, justified harness amendments and source evidence
live under `test-results/ui-review/all-slots-2026-12-02/toolbar/`. Strict local-source type checks and
seven source SSR/native-adapter probes cover all real parts, own/native separation, conditional
callbacks, normalized configuration, named root routing, collapsed markers, primitive role/orientation,
registered replacements, static children, native event/ref/cleanup transport and configuration errors.
The harness stubs only class strings and does not establish compiled CSS or pixels. Calling a
Base UI stable callback from unmounted SSR is invalid; event order/veto probes therefore exercise
the actual private native-prop merger before the primitive lifecycle, while SSR verifies primitive
handler/ref transport. Real mounted events/refs/focus and dynamic expansion remain browser checks.
Full declarations/builds, CSS extraction, production RSC/hydration, actual browser images/geometry,
normal/reduced intermediate motion, touch, independent QA and unexecuted engines remain UNVERIFIED
in this component task and are coordinated by the parent.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import readonly `toolbarClasses` / `ToolbarClassKey` and
`toolbarTokens` / `ToolbarTokenKey` from the component's public entry or the package root.
Classes merge with each slot's consumer class on its actual native target, including forwarding
replacements and both passive and Base UI controls. No host wrapper or client boundary is added.

| Key             | Stable class                 | Target and purpose                                                               |
| --------------- | ---------------------------- | -------------------------------------------------------------------------------- |
| `root`          | `md3e-Toolbar-root`          | Existing outer placement/token scope; the usual native migration and ref target. |
| `controls`      | `md3e-Toolbar-controls`      | Actual Base UI Toolbar root, or named group for passive keyboard behavior.       |
| `surface`       | `md3e-Toolbar-surface`       | Existing main action surface.                                                    |
| `leading`       | `md3e-Toolbar-leading`       | Leading content; also contains children when primaryAction is present.           |
| `middle`        | `md3e-Toolbar-middle`        | Children region, only without primaryAction and when children are provided.      |
| `primaryAction` | `md3e-Toolbar-primaryAction` | Persistent embedded action wrapper, only with primaryAction.                     |
| `trailing`      | `md3e-Toolbar-trailing`      | Trailing content wrapper, only when provided.                                    |
| `fab`           | `md3e-Toolbar-fab`           | Existing separate persistent FAB wrapper, only with a FAB.                       |

All additional classes below are on the outer root and use `md3e-Toolbar-<key>`:

| Keys                                                                            | Condition                                                        |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `docked`, `floating`                                                            | Normalized variant.                                              |
| `standard`, `vibrant`                                                           | Color-role scheme.                                               |
| `horizontal`, `vertical`                                                        | Normalized orientation; vertical remains floating-only.          |
| `static`, `sticky`, `fixed`, `absolute`                                         | Native positioning mode.                                         |
| `placementTop`, `placementBottom`, `placementStart`, `placementEnd`             | Logical panel placement.                                         |
| `alignStart`, `alignCenter`, `alignEnd`, `alignSpaceBetween`, `alignResponsive` | Normalized alignment.                                            |
| `fullWidth`                                                                     | Full-width docked layout only.                                   |
| `square`, `rounded`, `dense`                                                    | Docked shape and optional dense geometry.                        |
| `elevation0`, `elevation1`, `elevation2`, `elevation3`                          | Normalized floating elevation; docked is level 0.                |
| `withPrimary`, `withFab`                                                        | A persistent embedded primary action or separate FAB is present. |
| `fabPositionStart`, `fabPositionEnd`                                            | Logical placement, emitted only with a separate FAB.             |

Live `data-expanded` / `data-hidden`, inert state and browser/primitive inputs stay owned by the
existing behavior adapter and CSS. They are not mirrored into new parent styling state.

### Tokens and scope

Every token uses the `--md-comp-toolbar-` prefix. Declare tokens on the outer root or any physical
ancestor. Defaults are consumed through private effective values, never public default declarations.

| Token key                  | Suffix                       | Existing fallback and target                                                                         |
| -------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| `containerColor`           | `container-color`            | Main surface: surfaceContainer standard, primaryContainer vibrant.                                   |
| `contentColor`             | `content-color`              | Inherited/control content: primary standard, onPrimaryContainer vibrant.                             |
| `selectedContainerColor`   | `selected-container-color`   | Selected tonal control: secondaryContainer standard, surfaceContainer vibrant.                       |
| `selectedContentColor`     | `selected-content-color`     | Selected tonal content: onSecondaryContainer standard, onSurface vibrant.                            |
| `fabContainerColor`        | `fab-container-color`        | Enabled adjacent FAB: secondaryContainer standard, tertiaryContainer vibrant.                        |
| `fabContentColor`          | `fab-content-color`          | Enabled adjacent FAB: onSecondaryContainer standard, onTertiaryContainer vibrant.                    |
| `containerSize`            | `container-size`             | Surface cross-axis size: 64px normally, 48px dense; padding preserves existing 48px control targets. |
| `dockedContainerPadding`   | `docked-container-padding`   | Docked inline padding, 16px.                                                                         |
| `floatingContainerPadding` | `floating-container-padding` | Floating inline padding; both axes vertically, 8px.                                                  |
| `itemSpacing`              | `item-spacing`               | Surface/region spacing, 4px; general fallback for docked region/wrap spacing.                        |
| `dockedItemSpacing`        | `docked-item-spacing`        | Docked region/wrap spacing: this token, then itemSpacing, then 8px.                                  |
| `externalMargin`           | `external-margin`            | Floating outer margin and available-size bounds, 16px horizontal or 24px vertical.                   |
| `verticalExternalMargin`   | `vertical-external-margin`   | Vertical floating margin: this token, then externalMargin, then 24px.                                |
| `floatingFabBetweenSpace`  | `floating-fab-between-space` | Expanded controls/FAB gap, 8px; collapse removes the absent region's gap.                            |
| `dockedContainerShape`     | `docked-container-shape`     | Docked surface corners: 0px square, large/16px rounded.                                              |
| `floatingContainerShape`   | `floating-container-shape`   | Floating surface corners, full/9999px.                                                               |
| `containerShadow`          | `container-shadow`           | Surface shadow at every elevation: none docked/level 0; shared level 1–3 shadows floating.           |

Toolbar supplies private contextual defaults for the existing Button/IconButton roles and the
adjacent shared FabButton. An application's explicit child-specific token wins first, then its
general child token, then Toolbar's contextual value, then the child component's standalone default.
This applies equally to child tokens declared on an ancestor, the Toolbar root or the native child.
Button/IconButton retain their own disabled presentation. Divider needs no Toolbar default because
its standalone outlineVariant color already matches the toolbar role.

Adjacent FAB context preserves the original consumption boundaries: size/shape apply only to the
regular size (56px/large while expanded; 80px/large-increased while collapsed), colors apply only to
enabled FABs, and level 2 resting / level 3 hover shadows apply only to enabled nonlowered FABs.
Small/medium/large, lowered and disabled defaults therefore remain the shared FabButton defaults.
Public Fab tokens still override every relevant state. These private contexts are not exported
tokens. The existing 80px frame reservation, native controls and motion are unchanged.

Ordinary slot classes override the library's named `md3e` layer. ToolbarOverflow keeps its separate
public contract; portaled Menu content follows physical DOM inheritance and is not a Toolbar slot.
<!-- customization-contract:end -->
