# ToolbarOverflow slots

ToolbarOverflow keeps explicit `actions`, `label`, `icon`, `slots` and `slotProps` props. Native
HTML attributes, generic DOM events, id, dir, className, style and ref belong in the relevant slot;
the usual migration target is **slotProps.root**. The root remains a passive layout/measurement
container within Toolbar; `label` names the existing overflow action button.

| Slot              | Default | Actual target                                                                         |
| ----------------- | ------- | ------------------------------------------------------------------------------------- |
| root              | div     | Existing available-space root; native/ref migration target.                           |
| action            | div     | Each existing measured control wrapper, including retained hidden controls.           |
| triggerContainer  | div     | Existing reserved overflow-button wrapper, inert when no actions overflow.            |
| trigger           | button  | Actual standard IconButton native button, still composed with Menu/Base UI.           |
| icon              | svg     | Existing default decorative more-icon host; only when the own icon prop is undefined. |
| menuItemContainer | div     | Existing presentation wrapper around each authored overflow menuItem.                 |
| portal            | div     | Menu's actual root/portal host.                                                       |
| backdrop          | div     | Optional actual Menu backdrop when configured.                                        |
| positioner        | div     | Existing Menu anchor/collision positioner.                                            |
| paper / list      | div     | Menu's two aliases for its actual popup/menu host.                                    |

`ToolbarOverflowSlots`, `ToolbarOverflowSlotProps`, `ToolbarOverflowOwnerState` and
`ToolbarOverflowActionOwnerState` describe these parts. Static objects and owner-state callbacks are
supported. Owner state contains actions, label, inherited normalized orientation, current inherited
expanded, actual effective Menu open, currently rendered overflowedActionIds/overflowCount and
hasCustomIcon. Existing resize/open/context state remains the only owner; no state mirror or effect
is introduced for customization. During a pending resize render, the existing measured distribution
remains authoritative until its observer updates it.

The action and menuItemContainer callbacks additionally receive the original action, its original
zero-based actionIndex, and overflowed. Action resolves once per authored action; menuItemContainer
resolves once per overflowed action. Other callbacks resolve once per ToolbarOverflow render. Icon
configuration is used only for the default SVG; an explicitly authored icon remains application-owned.
Popup configuration is forwarded to Menu's presence pipeline, so resolving a callback does not imply
that a portal is mounted in SSR or a closed browser state.

```tsx
<ToolbarOverflow
  label="More document commands"
  actions={commands}
  slots={{ root: 'section', action: 'section', menuItemContainer: 'section' }}
  slotProps={{
    root: { id: 'commands', dir: 'rtl', ref: commandsRef },
    action: ({ action, overflowed }) => ({ 'data-command': action.id, 'title': overflowed ? 'In menu' : 'Visible' }),
    trigger: { id: 'more-commands', onClick: observeOpening },
    icon: { className: 'more-icon' },
    paper: ({ open }) => ({ 'data-options-open': open }),
  }}
/>
```

Native classes/styles merge with compiled root defaults. Native root/action/trigger/popup refs and
handlers reach the intended element; consumer refs preserve React19 cleanup alongside existing
measurement/trigger refs. The native trigger is still rendered by IconButton's actual Base UI root,
and Menu still owns open/dismissal/focus behavior. Its type remains button and its accessible name
remains the required nonempty label; native aria-labelledby cannot erase that name. Slot-provided
trigger disabled state remains effective. Popup trigger IDs are registered through the shared native
bridge before association creation. Trigger native events compose through the existing primitive;
preventDefault retains the primitive cancellation convention.

Component-owned children, action IDs, orientation markers, overflowed/inert/hidden state, trigger
availability, presentation roles and default SVG viewBox/decorative semantics remain protected.
Native input raw HTML and children cannot replace authored controls/menu representations. Root and
action replacement hosts must retain the existing direct parent/child layout; the resize observer
continues querying those actual marked nodes. Custom roots must forward native props, children and
ref to compatible elements. Select button-compatible trigger roots. Registered own-prop library
components use the same-module native-slot bridge; ordinary adapters must forward their native props.
Default-element native typing does not infer arbitrary replacement-specific required props/ref types.

Paper/list share one actual Menu host and its replacement-conflict rule; use one replacement or the
same type for both. New native paper/list properties follow the existing Menu alias precedence. The
portal name distinguishes Menu's root from this component's own measured root. There is no inert
transition slot and no independent Menu replacement that would discard its focus/presence ownership.
The default control/action/trigger/icon host order, measurement strategy, CSS and motion are retained.
ToolbarOverflow keeps its existing client boundary for ResizeObserver and state; styling introduces
no client boundary, runtime stylesheet or provider. RSC callers still provide serializable values
across this client boundary; callbacks/events/refs belong in an appropriate client consumer.

## Material UI comparison and sources

Reviewed2026-12-03 against official current Material UI9.6.0:

- [MUI Toolbar API](https://mui.com/material-ui/api/toolbar/) and
  [ButtonGroup API](https://mui.com/material-ui/api/button-group/): root/group composition conventions.
  Neither defines an automatic ToolbarOverflow component or these measured action wrappers.
- [MUI Menu API](https://mui.com/material-ui/api/menu/): paper/list/backdrop names and popup ownership.
- [Versioned Menu source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Menu/Menu.js):
  root/paper/list slot composition, shared owner state, and the distinct MUI transition implementation
  were accessible and inspected. This library keeps Base UI and extracted CSS instead.
- [MUI component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  existing-host replacements, native slot props, owner state and forwarding responsibilities.
- [WAI-ARIA Toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) and the existing
  [Toolbar design contract](../components/toolbar.md#overflow): grouped controls, keyboard/focus,
  explicit representations, responsive overflow and documented web adaptations.

Root and the forwarded Menu names use familiar conventions; action, triggerContainer, trigger,
icon, menuItemContainer, portal and positioner explicitly describe existing library anatomy. No MUI
standalone overflow API, arbitrary Menu DOM parity, sx/classes/theme overrides, MD2 variants, runtime
MUI dependency or unsupported transition interface is claimed. No MUI source was copied. The design
document records pinned MD3/Android references; fresh Figma/video conformance is UNVERIFIED.

## Verification boundaries

Dated discovery, initial failed source oracle and its justified amendment are retained under
`test-results/ui-review/all-slots-2026-12-02/toolbar-overflow/`. Strict local-source type checks and
six SSR/native-adapter probes cover own/native separation, eleven real slot paths, once-only
callbacks, normalized live/config state, deterministic empty/always/never modes, preserved hidden
control markers, registered roots, actual Menu/IconButton primitive SSR identities/ARIA, popup prop
transport and ref cleanup transport. The harness uses class stubs; a test-only Menu adapter exposes
otherwise unmounted authored wrappers for inspection, and actual Menu rendering remains its default.
Manual ref invocation proves transport, not actual DOM attachment. One initial assertion incorrectly
required root-handler function identity, while the documented merger composes handlers; unchanged
exact callback order/count and cleanup assertions pass after correcting that oracle.

Mounted keyboard/pointer/touch, focus/resize/removal, real refs, compiled CSS, fresh package declarations,
production RSC/hydration, real browser geometry/images, intermediate normal/reduced native frames,
independent QA, Figma parity and unexecuted engines remain UNVERIFIED in this worker task. The parent
coordinates aggregate verification; no visual baseline was modified or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `toolbarOverflowClasses` from the component's public entry or the package root.

| Key                 | Stable class                             | Target and purpose                                                                    |
| ------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------- |
| `root`              | `md3e-ToolbarOverflow-root`              | Existing available-space root; native/ref migration target.                           |
| `action`            | `md3e-ToolbarOverflow-action`            | Each existing measured control wrapper, including retained hidden controls.           |
| `triggerContainer`  | `md3e-ToolbarOverflow-triggerContainer`  | Existing reserved overflow-button wrapper, inert when no actions overflow.            |
| `trigger`           | `md3e-ToolbarOverflow-trigger`           | Actual standard IconButton native button, still composed with Menu/Base UI.           |
| `icon`              | `md3e-ToolbarOverflow-icon`              | Existing default decorative more-icon host; only when the own icon prop is undefined. |
| `menuItemContainer` | `md3e-ToolbarOverflow-menuItemContainer` | Existing presentation wrapper around each authored overflow menuItem.                 |
| `portal`            | `md3e-ToolbarOverflow-portal`            | Menu's actual root/portal host.                                                       |
| `backdrop`          | `md3e-ToolbarOverflow-backdrop`          | Optional actual Menu backdrop when configured.                                        |
| `positioner`        | `md3e-ToolbarOverflow-positioner`        | Existing Menu anchor/collision positioner.                                            |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
