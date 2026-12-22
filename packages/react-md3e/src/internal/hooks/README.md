# Internal hooks

Name private hooks `useSomething` and their files `use-something.hook.ts`. Keep hooks out of package exports.
Put tests in [tests](tests/) and extracted CSS in the owning `*.styles.ts` module.

Keep browser state and subscriptions inside the client boundary. Separate calculations and DOM creation
from the interaction lifecycle. For example, [useRipple](use-ripple.hook.ts) calls
[measureRipple](../ripple/ripple-geometry.ts) for geometry and `createRippleInk` for node creation.
It imports [compiled classes](../ripple/ripple.styles.ts) rather than generating CSS.

## Integration details

- [usePortalContainer](use-portal-container.hook.ts) resolves the host after hydration.
  A supplied container takes precedence over the nearest theme or Base UI portal and the document body.
  A hidden anchor supplies the DOM ancestry and nearest explicit `dir`. No hook copies theme values.
- [useListTypeahead](use-list-typeahead.hook.ts) matches label prefixes without accent marks.
  Base UI retains arrow-key navigation and roving focus.
- [useListEntryFocus](use-list-entry-focus.hook.ts) keeps the tab stop on the focused option.
  When focus leaves, it restores the selected option as the entry point.
  It observes option and selection changes, forwards the root ref, and disconnects on unmount.
- [useMergedRefs](use-merged-refs.hook.ts) combines callback and object refs with React 19 cleanup.
  For components without hooks, use [mergeSlotRefs](../slots/merge-slot-refs.ts).
- [usePickerMedia](use-picker-media.hook.ts) selects picker behavior and checks panel fit.
  Use [CSS media queries](../../../../../docs/breakpoints.md) for layout alone.
