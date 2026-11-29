# ExtendedFab bounded native-contract supplement — initial criteria

Prepared at clock read **2026-11-28T21:51:48Z**, saved before the bounded native-contract browser run; actual file creation is recorded mechanically by the runner. The original initial-inventory.md is preserved. Scope: followup from parent only; do not repeat the completed component audit.

Exposure: parent reported that other component owners observed native hidden/style and polymorphic-function mechanisms. Those reports are leads, not evidence of ExtendedFab behavior. No other owner's artifacts were read. This supplement derives its own accepted API and decision criteria before checks.

Public API reviewed at HEAD7d51532: ExtendedFabProps extends native button ComponentPropsWithRef with Content/aria-pressed omissions; ExtendedFabLinkProps extends native anchor props with required href. Both accept ordinary native hidden=true. Neither exposes `component`, `render`, `as`, generic element type or a routing-component type parameter. Thus the proposed function-rendering-div versus component="div" path is **NOT APPLICABLE** to the intentionally native button/anchor public API; do not supply rejected props through any-casts. A ReactNode startIcon is composition content, not polymorphic root selection.

## Source bases and contract

- Official specification: already rendered official Extended FAB Specs/Guidelines remain reference for a primary action; they do not define HTML hidden or root polymorphism. [WHATWG HTML hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), Living Standard updated2026-11-27, actually read2026-11-28: hidden state means not rendered; a stylesheet can override the style-layer implementation and authors must preserve its intended styling.
- Purpose: a primary action declared irrelevant/hidden by its caller must not remain visibly available or accidentally activatable under the default component styles.
- Public contract: accepted native button/anchor props from exact source types plus docs/components/fab.md native forms/links/refs. Hidden is accepted; non-native root composition is not promised.
- Spatial relationships: an ordinary hidden=true control should have no rendered rectangle/flow footprint; adjacent visible controls and bare-native comparison remain visible. No universal layout/motion or explicit caller-style override claim.
- Interaction: sequential Tab should skip ordinary hidden=true controls; a hidden control must not become an additional clickable/keyboard action under default library styles. Programmatically invoking `.click()` on hidden content is legitimate HTML behavior and is excluded; only real pointer/keyboard input is judged.
- General UI quality: hidden actions cannot remain visually misleading or operable to pointer/keyboard users. Compare native controls in the same document to discriminate UA behavior from the library's author styles. Physical AT behavior is outside this supplement.

## EF-15 — native ordinary hidden semantics

Category: integration, related geometry/layout/visual/state/interaction. Scenario: native button ExtendedFab and native href ExtendedFab, hidden=true, default styles, no caller display/visibility override; equivalent bare button/a siblings with same hidden state. Both visible=false-state positive controls and consumer toggling to hidden=false are included.

Expected: accepted hidden=true reflected on the DOM control; both library and bare native controls have zero client rects and zero visual/flow size, are absent from ordinary sequential keyboard focus, and cannot be reached/activated by real pointer input as visible controls. Hidden=false reveals the same controls and allows activation. Geometry tolerance0.75CSSpx is retained for rounding, but expected zero rendering is additionally checked by getClientRects().length===0 and default visual absence. Any visible button/link with a nonzero56px surface and real click/Tab activation clearly violates this derived native-prop contract regardless of the exact pixel tolerance.

Exceptions: hidden="until-found" is a different state and is not tested; deliberate caller CSS display overrides can supersede HTML hidden and are excluded; disabled alone does not mean hidden; hidden content remains programmatically active under HTML and that is not a defect. The library can intentionally narrow an API only if it documents/types that restriction; no such exclusion is present for hidden.

Evidence criteria: unique immutable harness with version marker, actual Chromium/Firefox/WebKit, DOM properties/computed style/rectangles, bare native controls, real Tab and pointer events with exact event log, before/after hidden=false, console and actually viewed screenshot. An attribute-presence-only observation is insufficient. No source edit, style repair or display override is used to pass the check. Shared mechanisms are attributed only after this independent control reproduces.

Motion: NOT APPLICABLE to this static visibility-prop comparison; no entry/exit trajectory is promised for native hidden. Other six discovery categories apply to EF-15 as above. Existing full motion criteria are unchanged. No non-native-root invariant is accepted because the public ExtendedFab contract intentionally rejects that API.
