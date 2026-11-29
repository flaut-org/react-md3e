# Focused native-contract discovery — append-only scope,2026-11-28 22:04UTC

This closure preserves initial-inventory.md and the completed audit. Parent supplied two EXPOSED shared leads: native hidden suppression and custom function-div action-root semantics. Prior results for SplitButton exist; this is not blind discovery. No sibling screenshots/results were read. Component HEAD remains7d51532e4ab8785c9ccca063079a47de7272f435.

## Source closure

Reuse successful2026-11-28 rendered Chromium exact-page evidence, already read and visually inspected in the original audit: official-overview/specs/guidelines/accessibility screenshots and body extracts, source-access.json, sources.mjs. It supports the anatomy, four color/five size variants, brief labels,48px targets, two native focus stops, standard inward180 rotation, mirrored RTL and final4dp collision-aware placement. No repeated matrix or new source-based UI constraint is needed. The original collector did not persist response status/finalURL, so these fields will be explicitly unavailable in the source-control record instead of invented. This closure publishes only brief facts/pointers, not wholesale source extracts. Figma/pinned AndroidX full-token/video parity limits remain.

## Accepted public paths

Public types were reread before native controls:

- SplitButtonProps extends native div props excluding children/onClick/role. Native `hidden` on the group is accepted.
- `buttonProps` is ButtonProps for default native button, omitting component and other owned props. `hidden` remains accepted on the primary action.
- `menuButtonProps` is native button props omitting owned content/type/naming/menu semantics. `hidden` remains accepted on the trailing button.
- A custom action root (`component={FunctionDiv}` or buttonProps.component) is NOT accepted: SplitButton has no component/render/as override and SplitButtonActionProps explicitly omits component. Passing a function-div through a cast would be an unsupported API path. The second exposed lead is NOT APPLICABLE here; do not test or infer it through Base UI internals. Native baseline button roles/keys/disabled/ref will be checked only as supported controls, not as custom-root evidence.

## Six bases and categories for this bounded extension

Official/web: WHATWG hidden attribute/rendering rule (requested for direct source access); product purpose: hidden actions must not appear or be accidentally reachable; public contract: native hidden forwarding above; spatial: hidden native roots have no rendered rectangle and visible counterpart keeps existing geometry; interaction: hidden controls are absent from normal Tab path and do not activate from ordinary keyboard navigation; quality: consumer state must correspond to visual/accessible availability. Geometry/layout/state/interaction/integration are applicable; visual inspection checks suppression. Motion is NOT APPLICABLE to the newly added static native-hidden scenarios, since no animated visibility contract is introduced (original motion audit remains unchanged).

## Pre-control invariants

SB-NC1 — state/layout/native integration, explicit native-prop contract plus derived usability rationale. Preconditions: default component styles, no author display override, root `hidden={true}` versus a bare `<div hidden>` and normal visible SplitButton. Expected: hidden attribute retained, computed display none,0 rendered client rects, no group/action in normal visible-role navigation. Primary and trailing remain available when root is visible. Exception: deliberately author-overridden display is out of scope. Verify three installed actual engines, DOM rectangles/computed display/ARIA role queries/real Tab plus viewed screenshot. Suppression requires0 rectangles (exact discrete condition, not observed numeric tolerance); visible element precision need only distinguish positive rectangles. No arbitrary wait/cadence criterion applies.

SB-NC2 — state/interaction/native integration, primary `buttonProps={{hidden:true}}` versus bare native button hidden. Under default styles the hidden primary must have0 rectangles and no visible-role/normal Tab activation; visible trailing remains a real button with proper name and can open its Menu. No implied layout-gap collapse is required: SplitButton may retain its2px composition gap. Native hidden must be honored without consumer CSS. Real Tab and Enter/Space event logs must not activate the hidden primary. No direct force click or programmatic focus is used as proof of ordinary operability.

SB-NC3 — same contract for `menuButtonProps={{hidden:true}}`: trailing root suppresses native hidden while primary remains independently operable; no visible trailing button/menu opening from ordinary Tab/keys. Compare same hidden native button; record actual tag/hidden/display/boxes and actual event outcomes. No author overrides.

SB-NC4 — integration/interaction, N/A for function-div custom action root. Rejection is established by actual public types without any-casts. Native Button actions used by this component still have implicit button role, receive real Enter/Space exactly once when enabled and reject activation when disabled; test this narrow supported control to distinguish the rejected path from default regressions. No suggestion that SplitButton promises polymorphic roots.

## Planned finite controls and decisions

One immutable built-public-package harness, three engines Chromium156/Firefox157/WebKit27.2, default light theme. Show visible/root-hidden/primary-hidden/trailing-hidden/default-disabled and bare hidden div/button controls with stable markers. First capture each native-hidden case before interaction, then Tab through from a known preceding native control while logging focus; use actual Enter/Space on visible default controls. Log attribute/ref target/native tags, computed display/rectangles, visible role state and events. Any accepted hidden native action that remains painted/focusable is FAIL if independently reproduced; shared Button attribution requires direct native/control and source evidence, not sibling claims. Unsupported custom-root path remains N/A. Preserve raw facts and viewed screenshots in native-contract-control.json. No product/test/baseline edits or broad rerun.
