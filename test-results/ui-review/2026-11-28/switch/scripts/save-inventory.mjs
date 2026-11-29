import { writeFile } from 'node:fs/promises';
const savedAt = new Date().toISOString();
const body = `# Independent Switch UI QA — initial invariant inventory

Saved mechanically: ${savedAt}. Version 1, immutable. Reviewer: independent /root/qa_switch.
Task: comprehensive audit/backlog only of public Switch; original requirements in orchestration/original-user-request.md. Own only this diagnostic directory. Worktree HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; git status showed untracked .github/ISSUE_TEMPLATE/ from concurrent parent. No product changes authorized.
First library-component UI check: not yet executed; timestamp will be in raw/run-start.json. Only official reference pages have been rendered.
Prior exposure: public docs/components/switch.md contains self-reported verification statements; these were read with the public contract, but no component code/styles, actual outcomes, screenshots, traces or existing tests have been examined. No self-report is used as correctness evidence. No cross-owner leads received before discovery.

## Sources and six discovery bases

| Basis | Sources consulted, expectations, uncertainty |
| --- | --- |
| Official specification | Rendered exact https://m3.material.io/components/switch/overview, /specs, /guidelines and /accessibility in real Chromium, HTTPS 200, 2026-11-28T22:48:05Z–22:48:28Z; metadata raw/official-access.json and local reference text (not for public wholesale attachment). Track/handle/icon anatomy, 52x32 track, 2 outline, 16/24/28 handle, 40 state layer, 48 target, binary immediate settings, stable adjacent label, sliding handle and press growth, Tab/Space/Enter. Web text tool gets JS shell; rendered sources accessible. Numeric source corroboration: AndroidX SwitchTokens.kt v0_210 and Switch.kt at 009564af4f3f92df06e213711cb5327ceabc4e47, direct HTTPS success, 2026-11-28; exact raw URLs below. Figma not opened and parity excluded. |
| Component purpose | Immediate independent on/off setting: one intentional activation produces one committed value, no ambiguous mixed state, unavailable setting cannot appear operable. App owns label/side effects. Official guidelines and README support scope. |
| Public contract | docs/components/switch.md, switch.types.ts, index.ts and README component support read from this HEAD. Controlled/uncontrolled, onChange(native Event,next) veto, disabled/readOnly, input/native props, label association, drag midpoint/cancel, themes/RTL/reduced/forced colors. No render/as API, no density or color aliases, no native automatic reset promise (explicit app reset/remount policy). Base UI 1.9.0 docs https://base-ui.com/react/components/switch read 2026-11-28 as underlying interaction reference; only wrapper's exposed subset promised. |
| Spatial relationships | Derived from MD3 track/handle model: circular thumb inside wider track; center 16→36 LTR and reverse RTL; center y16, pressed diameter28; state layer follows center and may extend track bounds. Target reserves 52x48 independent of state. Adjacent consumer labels may wrap; control must not compress or move its neighbors when toggled. Focus ring needs consumer-provided room. |
| Expected user interactions | Official MD3 accessibility, WAI APG https://www.w3.org/WAI/ARIA/apg/patterns/switch/ (accessed 2026-11-28): stable name, switch role/checked state, Space and documented Enter; pointer click, short/long drag, cancel, blur, rapid toggles and touch pan-y; public event veto must cover each supported path. |
| General UI quality | AGENTS.md, docs/testing/ui-quality.md/template and .codex/agents/ui-qa.toml read. HTML Living Standard updated 2026-11-27: https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element (effective inherited disabled with first-legend exception), https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute (accepted hidden means not rendered absent deliberate consumer CSS override). Derived: native accepted prop semantics must be effective, focused state must be perceivable, accessible icon must not duplicate name, responsive integration and hydration must preserve task. No universal pixel-diff threshold or unavailable Figma oracle. |

Exact AndroidX references:
- https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SwitchTokens.kt
- https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Switch.kt

## Anatomy, state and journeys

Visible role=switch span → fixed track, moving/resizing handle, optional decorative icon, state layer/ripple/focus frame; sibling native checkbox input supports forms and labels. Consumer owns label, optional controlled boolean, veto callback, effects/reset. States: off/on × enabled/disabled/readOnly × hovered/focused/pressed/dragging; normal/reduced, light/dark/nested schemes, LTR/RTL. Inputs: click/label click, Tab/Shift+Tab, Space/Enter, mouse horizontal drag/cancel, touch tap/horizontal drag/vertical scroll, external controlled prop update, form validation/submit/reset/remount, viewport/theme changes. Binary selection has no indeterminate state.

Core journeys: discover labelled setting → focus/activate once → immediately expose/submit state → repeat/reverse; cannot edit unavailable/readOnly value; drag and cancel without unintended double activation; submit associated forms with actual native values; place in constrained/RTL/themed/overlay setting screen without clipping or focus theft.
Counterexamples retained: expressive spatial overshoot is permitted, so no monotonic-motion rule; state layer/focus ring may exceed track and consumer clips can intentionally clip decorative ink; app may keep controlled prop unchanged; reset is explicitly app-owned; label length/wrapping belongs to app; minimum usable parent space is necessary (a 20px overflow:hidden parent cannot fit a 52px target); CSS consumer overrides can deliberately change presentation; Enter is optional in APG but explicit here. Native readonly checkbox differs from the documented wrapper readOnly contract. Polymorphism not exposed, so no unsupported render/as tests.

## Invariants (requirements registry has no Switch-specific entry; local IDs used)

Common numeric tolerance: 0.5 CSS px for DOM-rectangle subpixel precision, selected before observation; unscaled default theme geometry at DPR1. Color checks use role equality plus viewed light/dark/system images; no invented color-distance threshold. Event counts/booleans/exposed names exact. Motion real-clock rAF maximum gap50ms, min3 paired samples and at least one actual intermediate center/size for normal finite motion; recording must not truncate. Native frames/video must be viewed; gaps or absent intermediate poses limit claims even with endpoint correctness.

Each entry lists primary/related categories, preconditions, expected outcome, exceptions/source/type/consequence, method and adequacy/decision criteria.

### SW-01 — geometry (visual, interaction)
Default no consumer geometry override, at rest: target52x48; centered track52x32 with2px outline/full corners; off handle16, on24, icon handle24 and icons16; settled pressed/drag diameter28. Handle center y equals track center; off/on centers16/36 from track left in LTR, mirrored in RTL. No exception except documented press/icon variants and native subpixel tolerance. Explicit MD3 specs + public contract, dp→CSSpx adaptation. Measure actual rectangles and computed outline, compare endpoints after finite transitions, viewed image verifies shape/hit target. FAIL if outside stated tolerance; transform tokens alone insufficient.

### SW-02 — layout (geometry, integration)
Toggle/press/drag must keep root/track and neighboring label/control rectangles fixed within0.5px with unchanged viewport; responsive320/760/1280 and80px available parent + wrapping long consumer label must keep target uncompressed and actual activation possible.160–200% surrounding text may wrap without hiding switch/name. Exception: consumer flex/layout resizing or less than52px available width may require parent scrolling; no claim on arbitrary impossible clipped parents. Derived from stable setting-row task and fixed official target. Paired root/track/neighbor samples, constrained/scroll/transformed parent images/hit testing; actual overflow and text legibility inspected.

### SW-03 — motion (geometry, visual)
Normal toggle both directions, press/release, rapid reversals, LTR/RTL and expressive/standard: track/root remain fixed, handle slides and changes size with actual intermediate poses, settles to SW-01 state. Handle rectangle remains inside track rectangle (0.5px tolerance) while center stays on horizontal track midline; this allows elastic overshoot wherever full handle remains contained. M3 explicitly distinguishes its handle from protruding M2 handle. State layer/focus center follows thumb within0.5px and40px state layer may extend beyond track; no clipping/occlusion of handle/icons. Direct drag follows pointer without position interpolation, bounded to end centers16..36; release may spring within containment envelope. No globally monotonic x/width constraint. Explicit MD3 sliding, public fast-spatial motion + derived containment; protects readable correct setting and nearby elements. Shared recordMotion/analyzeSpatialConstraints on paired actual rects, real-clock native screenshots/video, normal intermediate center/size required, maxgap50ms/min3/nontruncated. Any violation FAIL; inadequate sampling UNVERIFIED, retain it and inspect native frames/control.

### SW-04 — visual (motion, state)
Light/dark/nested theme: off/on clearly distinct, color roles per MD3 primary/onPrimary selected, surfaceContainerHighest/outline unselected; disabled has separate Material roles not whole-root fading; icon decorative, centered and not clipped. Focus ring visibly follows handle, hover/press perceive state, disableRipple preserves focus/feedback. Reduced motion has no finite motion/ripple while same states reachable; forced colors supported engine exposes track, handle and focus boundary distinctly. Exceptions: browser system palette varies, disabled nontext contrast not subjected to active threshold; consumer supplies icon shape. Explicit MD3 specs/public contract. Capture/view relevant screenshots, computed roles/media/transitions, axe plus manual focus and real input. Human-looking pixel parity/Figma excluded.

### SW-05 — state (interaction)
Uncontrolled initial boolean toggles exactly once per click/Space/Enter/label activation; onChange gets native Event + requested next boolean. Controlled frozen consumer exposes unchanged checked/input state despite callback; controlled updating consumer reflects prop; programmatic update matches visible/native/ARIA state. Veto event.preventDefault leaves value unchanged including drag/keyboard/labels. Disabled prevents focus/change; readOnly remains focusable/visually current but cannot change. No exception except app may ignore controlled next value. Explicit public contract. Event logs, actual native .checked, aria-checked, screenshots/focus; exact expected event/state sequences.

### SW-06 — interaction (state, accessibility)
Fresh keyboard and pointer-first paths: Tab reaches one switch stop, Space and Enter each toggle once, Tab/Shift+Tab exit, label activation works for wrap and htmlFor/id. Name stable across value/icon changes, role switch/aria-checked accurate, decorative icon not duplicated, described/invalid forwarded. Disabled skipped; readOnly retained. Root/native refs give documented node types; ordinary span aria/data/title/style/event props apply visible span. Explicit MD3/APG/public contract. Real keyboard/pointer, accessible snapshots/axe, node refs and event logs. No unsupported polymorphic API imposed; physical AT speech is unverified.

### SW-07 — interaction (motion, state)
Mouse/touch horizontal drag from current handle across midpoint commits once on release, no second synthesized-click toggle; small drag can retain state; RTL reverses direction. Cancel and blur restore committed state, vertical touch scroll does not toggle setting or prevent scrolling. Rapid toggles do not lose/duplicate requests. Public documented drag adaptation (velocity fling intentionally absent). Measure pointer coordinates/actual pose during drag plus native state/callback logs; real mouse, emulated Chromium touch including native CDP touch dispatch as needed. Synthetic cancel/blur allowed only as cancellation probe and identified as such. Physical devices remain unverified.

### SW-08 — integration (state, accessibility)
Native form participation: checked enabled named inputs submit exact custom/default on value; unchecked/disabled omitted; readOnly checked submitted. required invalid off, valid on; form association outside form works. Disabled fieldset makes contained input effectively disabled, excludes it from data/validation and prevents user-visible value/callback changes while first-legend controls remain enabled; dynamic reenable recovers. Explicit native form promise + HTML fieldset rules; derived state consistency prevents a setting changing while form is disabled. Native .matches(':disabled'), willValidate/checkValidity, FormData, real click/keyboard and equivalent bare checkbox controls; presence of disabled attrs alone insufficient. Reset follows documented app-owned reset/remount policy, no native auto-reset claim.

### SW-09 — integration (visual, interaction)
Accepted hidden native span prop with no consumer CSS override should remove visible role control/target from rendering and sequential focus, like bare span/input hidden controls. Consumer intentional style display override is allowed; hiddenUntilFound not demanded. Explicit accepted native props + HTML hidden semantics, derived avoids invisible-setting leaks. Compare actual rect/render/focus/hit tests, bare controls and DOM prop, not attrs alone. If browser CSS cascade itself differs, discriminate default library CSS vs consumer override before attribution.

### SW-10 — integration (layout, interaction)
RTL mirrors handle endpoints and drag mapping; nested themes inherit colors/motion; constrained scroll/transformed setting rows, open Dialog/Popover integration, viewport resize preserve operable switch/name and do not move unrelated overlay/focus. Native click outside/overlay behavior belongs to owner, report only switch interference. Explicit public RTL/theme + derived integration purpose. Real actions in diagnostic harness built package only; paired rects, console, viewport and visual images. No focus clip claims where app fails to provide documented ring room.

### SW-11 — integration (state, visual)
Server/streamed HTML contains styled track, initial checked native input and explicit accessible name; hydration keeps that state and enables events without errors or duplicate style insertion. Switch is an intentional client boundary usable by server parents, not asserted to be hook-free itself. Explicit architecture/public SSR promise. Production Next/switches server-only JS-off and hydrated controls and stream response, source boundary read only after inventory; no new build/global test. Unavailable server route/state remains UNVERIFIED, never generic RSC PASS.

### SW-12 — integration (all)
Actual Chromium/Firefox/WebKit versions: finite core click/keyboard/form/geometry/theme/RTL scenarios remain operable; console/pageerrors attributable to Switch absent. Limited performance diagnostic: no uncontrolled perpetual motion after settling and no persistent native animation after idle. No bundle budget invented or Vite-root tree-shaking claim. Derived cross-engine users/task + architecture no runtime stylesheet foundation. Record actual browser capability and failures, real routes and raw results; unavailable browser/media scenario UNVERIFIED. Axe automated scope separate from full accessibility.

## Category map

geometry SW-01/02/03; layout SW-02/10; motion SW-03/04/07; visual SW-01/04/06; state SW-05/07/08; interaction SW-05/06/07/09; integration SW-08/09/10/11/12. All seven applicable; no category waived.

## Planned finite scenario matrix

1. Built Storybook Switch plain, selected-icon and both-icon public stories; independently inspect anatomy/states.
2. Immutable built-package harness: uncontrolled/controlled updating/frozen/veto, disabled/readOnly, refs/props, wrap/sibling labels, icon configurations, mouse/keyboard fresh entry/exit.
3. Forms: default/custom value, off/on/disabled/readOnly, required, external association, explicit controlled reset/uncontrolled remount, native controls. Boundary: disabled fieldset outside/inside first legend, dynamic disable/enable; actual input/form state.
4. Boundary: hidden prop against meaningful bare span/checkbox; long label,200% text,80px parent,320px viewport, transformed scroll parent. Native viewport meta and measured innerWidth for mobile.
5. Both motion schemes/directions: real-clock on/off, press/drag/release, cancel/blur, rapid reverse; shared spatial paired samples plus native intermediate viewed frames; reduced motion repeat. Theme generation allowed only in diagnostic server/build script, built public /theme entry.
6. Emulated touch taps/horizontal drag/vertical scroll; physical device excluded. Overlay integration and resize while setting focused.
7. Light/dark/nested/RTL and forced-colors where engine supports; axe static plus manual accessibility/focus/name.
8. Chromium full finite matrix; Firefox/WebKit core normal/reduced/RTL/form fieldset and native-prop controls with actual versions; production Next SSR/hydration JS-disabled/hydrated.

Open limits: Figma unavailable/unrequested parity; physical touch and AT; arbitrary consumer CSS; actual frame capture cadence; native engine media emulation support; production Next available controls/routes may constrain server checks. No Switch registry requirements were found; local IDs retain traceability. Initial inventory amendments go only in report.md with mechanical timing, reason and affected reruns.
`;
await writeFile('test-results/ui-review/2026-11-28/switch/initial-inventory.md', body);
await writeFile('test-results/ui-review/2026-11-28/switch/raw/discovery-saved.json', JSON.stringify({ savedAt, version: 1 }, null, 2));
console.log(savedAt);
