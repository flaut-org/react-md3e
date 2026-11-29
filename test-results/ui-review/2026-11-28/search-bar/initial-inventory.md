# SearchBar — initial UI Invariant Discovery v1 (immutable)

Saved mechanically: 2026-11-29T18:00:19.527Z
Original request: ../orchestration/original-user-request.md. Execution scope: ../orchestration/agent-brief.md.
Worktree: /Users/abriginets/react-md3e; HEAD 7d51532e4ab8785c9ccca063079a47de7272f435.
Independent reviewer: /root/qa_search_bar. Own scope: public SearchBar only, bounded Dialog/theme/form integration.
Uncommitted items seen: orchestration issue template and checkpoint documents; not read for component results and not modified.
First library UI check: not yet executed. Reference-only Chromium consultation is not a library observation.

## Exposure and independence
Read AGENTS.md, README.md, docs/architecture.md, docs/testing/ui-quality.md, report template,
.codex/agents/ui-qa.toml, docs/components/search.md, SearchBar public types and family exports,
shared motion/spatial utilities, package/Playwright configuration. The required design and architecture
documents contain descriptions of implementation/motion and claims that existing tests cover certain
behaviors. Those claims were incidentally disclosed during mandatory reading; no component source,
component test body, existing result, screenshot or trace has been inspected. This is a pre-observation
independent contract derivation, not a claim of complete blindness to implementation descriptions.
No existing test outcome is an oracle. No Figma access has been attempted or parity promised.

## Six discovery bases
| Basis | Consulted sources and derived expectations / gaps |
| --- | --- |
| Official specification | Exact live MD3 Search specs, guidelines, accessibility URLs rendered successfully in real Chromium, HTTP200 on 2026-11-29. source-access-control.json records timestamps/headings/access; full text is local-only. Specs expose 56dp height, min360/max720 Android design reference, start alignment and full round contained bar. Guidelines identify surfaceContainerHigh, logical anchoring and optional clear/trailing controls. Accessibility covers name, focus, text entry, clear and Tab order. Pinned AndroidX SearchBar.kt at 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e accessed over HTTPS; InputField's query/readOnly/enabled/search callback is platform reference. No Android pixel parity claim. |
| Component purpose | Standalone freeform query entry and execution; user can edit, correct, clear and submit while preserving usable surrounding layout. Results/fetching/filtering/routing belong to consumers. No standalone popup required. |
| Public contract | docs/components/search.md Shared input API and Keyboard/forms, plus search-bar.types.ts at HEAD. Required label, native text searchbox, controlled/uncontrolled string, input/clear callback reasons, onSearch veto/IME, native form/reset, disabled/readOnly, native inputProps, div root props/ref and inputRef. Default360px, shrinkable56px round bar, optional slots, fullWidth. No polymorphic/render prop: non-native rendering tests N/A. |
| Spatial relationships | Input and intended <=2 action slots must occupy disjoint logical regions inside bar; default decorative leading icon cannot become an unintended tab stop. Constrained parent and fullWidth must not force horizontal page overflow. Placeholder may truncate and long text may scroll inside native input; full query must remain editable/available. |
| Expected interactions | Pointer-first and keyboard-first entry; actual Tab/Shift+Tab exit, typing, selection/deletion, clear, Enter, IME confirmation, repeated changes, native reset and fieldset disable. Enter callback cancellation and native owner semantics need actual outcomes, not attribute checks. |
| General quality | WAI-ARIA1.2 searchbox accessible name, no unsupported aria-expanded, no dialog semantics for standalone bar; WHATWG form reset/disabled/native association; WCAG2.2 keyboard/focus/contrast/reflow purpose. Native platform exceptions tested against bare inputs. Real screen readers, real mobile touch/IME and Figma remain unverified. |

Accessible primary references:
- https://m3.material.io/components/search/specs (live undated; actual access in metadata)
- https://m3.material.io/components/search/guidelines (live undated)
- https://m3.material.io/components/search/accessibility (live undated)
- https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SearchBar.kt
- https://www.w3.org/TR/wai-aria-1.2/#searchbox (Recommendation2023-06-06, web consulted2026-11-29)
- https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form (Living Standard2026-11-27, web consulted2026-11-29)
- https://www.w3.org/TR/WCAG22/ (quality rationale; no full conformance certification planned)

## Anatomy / ownership / state / inputs
Root div owns presentation, native root attrs and root ref. Leading slot defaults decorative search glyph.
One native query input owns focus/editing/name/form association through component state. Optional clear
action exists for nonempty editable query; trailing slot is independent consumer content. No owned results,
portal or modal. Consumer chooses controlled value or component owns defaultValue state. States:
empty/nonempty, focus/hover/press, enabled/disabled/readOnly, controlled freeze/update, valid/invalid native
constraint, native-hidden root/input, default/reset. Inputs: mouse, keyboard, emulated touch, native submit/
reset, consumer rerender, resize/theme/direction. Dynamic clear action and contained child feedback may
animate; standalone geometry is not an expanded Search morph.

Core tasks and boundaries: enter/query/clear/submit; cancel submit; preserve focus; reset and serialize;
discover via accessible name; use trailing action; operate at240px/320px container,390px viewport and
200% text scale, RTL long mixed content, dark/forced colors, Dialog parent; SSR/hydrate/streamed use.

## Counterexamples challenged
A universally360px minimum would violate the documented narrow-web adaptation; normal width360 is
asserted only with enough parent space. Native input clips/scrolls long text deliberately, so visible
whole-query text is not required. Consumer may deliberately supply custom slots/CSS; criteria cover
ordinary named40px action and no conflicting size override, not arbitrary unbounded React trees.
readOnly may remain focusable and submit its value; disabled is excluded from serialization.
Controlled reset remains app-owned; only uncontrolled defaults must reset automatically. Placeholder
can differ from label per explicit web contract. No results popup, focus transfer, roving keys or
Search's aria-haspopup is required of standalone SearchBar. Expressive child ripple/opacity may change;
the static bar/input hit geometry must remain usable. Ordinary macOS WebKit Tab preferences are compared
with equivalent bare controls and Option+Tab before attribution.

## Categories
| Category | IDs / scope |
| --- | --- |
| geometry | SB-G1,SB-G2: default dimensions and contained logical slots |
| layout | SB-L1: constrained/long/enlarged layout and neighbor stability |
| motion | SB-M1: static geometry plus meaningful clear/focus child-feedback integration; no required standalone expansion trajectory |
| visual | SB-V1: shape, roles, text, focus and perceivable state |
| state | SB-S1,SB-S2: ownership/reset and unavailable states |
| interaction | SB-I1,SB-I2,SB-I3: event semantics, keyboard, native input attributes |
| integration | SB-N1,SB-N2: forms/fieldset/hidden/native props and SSR/RSC/theme/overlay |

## Predeclared measurement and evidence rules
Geometry comparisons use0.5 CSSpx tolerance for subpixel layout precision at DPR1, except56/360 nominal
dimensions use1px for browser rounding. Numeric values are from docs/specs, never observed output.
For responsive relationships, no content overflow more than1CSSpx beyond ordinary parent bounds;
native input scroll of long query is permitted. Non-overlap means <=0.5px intersection between input
editing box and ordinary action hit rects. 200% text is stress, not an implied fixed56px exception:
core text/control operability must remain; growth is allowed and recorded.
A native event sequence must have exact counts with no unsolicited state change. Spatial recorder
uses tolerance0.5px,minSamples10,maxFrameGapMs50,not truncated. Gaps require native video inspection
and cannot silently PASS interpolation. Static geometry does not require intermediate spatial poses;
animated normal-motion feedback needs actual varying opacity/paint plus viewed native frames.
No speed/performance numeric SLA invented; log long tasks if observed, no blanket performance PASS.

## Invariants (each applies to explicit native web adaptation unless stated)
### SB-G1 — geometry; visual; default bar
Scenario: ample parent, empty/nonempty, default slots, light/dark, normal text.
Expected:56px height±1, default360px width±1, full-round silhouette; fullWidth matches available
parent inner width±1 without requiring default width. Exceptions: consumer dimensions, enlarged text
or constrained parent allowed to change width; fixed height after font scaling is not required.
Source: explicit public docs and MD3 specs live2026-11-29; dp-to-CSSpx is library adaptation.
Method: actual rectangles/computed typography+viewed images in all3 engines; nominal failure with
adequate loaded fonts/props is FAIL. Rows:Visual correctness,Responsive behavior,Browser compatibility.

### SB-G2 — geometry; layout; slot relationships
Scenario: default leading, omitted leading, nonempty clear and one named40px trailing action; LTR/RTL,
normal/constrained widths.
Expected: native input and action rects contained by root; no unintended editing-area/action overlap,
logical leading/trailing reorder with dir; decorative glyph untabbable. Exceptions: native query text
scroll/clipping, intentional focus outline outside root, consumer invalid oversized slots.
Source: MD3 anatomy/adaptive guidance + derived usable editing/hit-testing rationale.
Method: paired actual rects, center hit tests, viewed images and real actions; no invisible overlay
may steal input or action events. Rows:Layout stability,Responsive,RTL,Touch,Visual.

### SB-L1 — layout; state
Scenario: typing/clear, resize1000→390, parent240/320px, long200char query/long label,200% text, RTL.
Expected: no root-forced page/parent horizontal overflow>1px; meaningful input/clear/trailing remain
operable; adjacent sentinel block vertical position does not move on focus/type/clear at fixed font
and width (>0.5px violates). Query scroll and placeholder truncation allowed. Enlarged font may grow
bar; root must accommodate usable text rather than clipping it unreasonably.
Source: explicit shrinkable/fullWidth docs, MD3 adaptive anchoring, derived reflow/readability.
Method: rectangles/scroll dimensions + screenshots, edit/clear/hit test after resize. Rows:Layout,
Responsive,Visual,Accessibility,RTL.

### SB-M1 — motion; geometry; integration
Scenario: focus/blur, clear appearing/disappearing and pointer/keyboard clear activation, both
normal/reduced and standard/expressive schemes.
Expected spatial envelope: root stays in original parent rect (x/y/width/height±0.5px at fixed
width/font); query stays inside root; clear,when rendered, stays inside root and disjoint from query;
following sentinel y remains±0.5px. Clear can enter/exit instantly and input available width can reflow
to reserve it. No search-view expansion or translating root is required. Meaningful feedback opacity/
ripple may vary/overshoot within its clipping surface; this is not a global no-overshoot rule. Reduced
mode retains usability and suppresses nonessential motion per preference. No required animation
duration if static; inspect actual running animations before requiring interpolation.
Source: standalone native contract+MD3 contained shape; derived fixed-form-layout stability;
AGENTS motion policy. Method: shared recordMotion/analyzeSpatialConstraints on paired rects, native
video and viewed frame probes.10paired samples and50ms maxrAF gap required; meaningful animated
feedback needs actual intermediate paint states. Rows:Motion,Layout,Integration,Theme.

### SB-V1 — visual; accessibility
Scenario: light/dark/default+forest/expressive theme, focus/disabled/readOnly,forced colors,200% text.
Expected: round surface distinguishable from ordinary background; bodyLarge query readable;
surfaceContainerHigh/onSurface roles per default contract; native hint/value and focus indication
visible and not clipped by own root; disabled/readOnly does not obscure value. Standard text contrast
>=4.5:1 and actionable/focus essential boundaries>=3:1 where WCAG applies. Native UA forced-colors
support must be controlled against bare auto/none inputs before claiming compatibility.
Source: MD3 guidelines+docs explicit roles; WCAG22 derived perceivability. Exceptions: disabled contrast
exemption; consumer overrides; platform forced-color emulation limitations leave claims UNVERIFIED.
Method: computed colors with alpha composition/control samples,axe,manual viewed images. Rows:Visual,
Accessibility,Theme.

### SB-S1 — state; interaction
Scenario: uncontrolled(defaultValue),controlled updated and controlled frozen; user types/deletes/
clear; native reset after edits.
Expected: uncontrolled visible value equals query and current FormData; input callbacks carry native
event,next string,input reason; clear emits exactly one clear reason and empty query. Frozen controlled
value cannot change despite request callback; updated controlled follows prop. Uncontrolled native
reset restores initial default and clear state without synthetic input/change callbacks; controlled
reset app-owned (N/A auto reset).
Source: public types/docs and WHATWG reset. Exceptions:none for uncontrolled; native React/platform
reset event sequencing judged with equivalent input.
Method: real keys+mouse;value/callback log/native reset/FormData/native input controls;3engines.
Rows:Functional,Behavioral,Integration,Browser.

### SB-S2 — state; interaction
Scenario: disabled/readOnly props and fieldset-disabled inheritance incl first-legend native exception.
Expected: disabled query cannot focus/edit/search/clear or serialize; readOnly remains selectable/
focusable,serializes unchanged and has no clear action. Fieldset ordinary descendant matches bare input;
first legend exception stays operable. Consumer trailing controls retain their own native semantics
unless disabled through fieldset.
Source: docs native states+HTML disabled; derived query correction safety.
Method: real mouse/keys,FormData,focus,logs,child controls vs equivalent native; no attribute-only PASS.
Rows:Functional,Behavioral,Accessibility,Integration.

### SB-I1 — interaction; state; search events
Scenario: Enter in ordinary/externally owned form, no form, onSearch returnsfalse or preventDefault,
native key prevention, and composition Enter.
Expected: one onSearch with latest query and native event, one native submit if not cancelled, no
focus transfer introduced by SearchBar; cancellation suppresses native submission; composing confirmation
does not search. Repeated deliberate Enter may repeat once per key. Native constraint validation
and inputProps.onKeyDown preventDefault retain ordinary semantics.
Source: docs explicit onSearch/form/IME contract.
Method: real Enter/form event logs; synthetic composition is bounded contract probe, real OS IME
remains unverified; bare native form control. Rows:Functional,Behavioral,Keyboard,Integration.

### SB-I2 — interaction; accessibility
Scenario: pointer-first and fresh keyboard-first entry, clear by pointer/keyboard/emulated touch,
Tab/Shift+Tab through input/clear/trailing and out.
Expected: named searchbox,label-derived placeholder unless overridden; no standalone dialog/combobox
claim; no unsupported aria-expanded; decorated glyph not focusable; clear localized name and native
button activation; clear returns editing focus to input. Tab follows native document order without
trap; Escape does not unexpectedly clear native type=text value.
Source: MD3 accessibility,WAI-ARIA searchbox,public docs; clear focus is derived uninterrupted editing.
Exceptions: WebKit ordinaryTab preference controlled against bare fields/buttons+OptionTab.
Method: accessible locators,axe,activeElement logs,real keys/pointer/touch and actual exit. Rows:
Accessibility,Keyboard,Touch,Behavioral.

### SB-I3 — interaction; integration; native props and refs
Scenario: root div props/id/title/hidden/inert; inputProps required/maxLength/minLength/autoComplete/
aria-describedby/hidden/onBlur/onKeyDown; root/input refs.
Expected: supported native props reach intended DOM and ordinary behavior matches equivalent div/input,
including native hidden controls not displayed and constraints/maxLength/events honored. Owned type/
role/name/value/states remain component-owned. refs resolve actual correct tag. No polymorphic API.
Source: SearchBarProps/SearchInputProps explicit accepted attributes; HTML native control contract.
Exceptions: intentional consumer CSS overriding hidden is excluded; hidden input does not prevent
FormData serialization by itself (bare control oracle). Method: real edit/validation/focus/visibility,
native matched controls,DOM refs and logs. Rows:Functional,Behavioral,Accessibility,Integration.

### SB-N1 — integration; forms
Scenario: internal form,external form owner,name absent,punctuation/Unicode query,clear,reset,fieldset.
Expected: one ordinary named input entry (or none if unnamed/disabled); no duplicate successful named
controls; native submit/reset ownership follows form. Clear action is typebutton and never submits.
Source: docs explicit standalone named input+WHATWG form association/reset.
Method: real actions/native submission/FormData and equivalent input;3engines. Rows:Functional,
Integration,Browser.

### SB-N2 — integration; SSR/RSC/theme/overlay
Scenario: built Storybook; independent built-package Vite consumer; SearchBar inside Dialog; production
Next/search and streaming server-authored fixture; hydrate and edit.
Expected: CSS loads automatically;ThemeProvider scope/direction honored; no hydration/runtime/console
error attributable to SearchBar; server HTML has named labeled bar and initial query; actual Next
RSC route/streaming includes intentional client boundary and continues server-owned content. Static
Node react-server import alone is not an RSC oracle. Dialog inner query/clear operable and focus
remains in parent until parent dismissal.
Source: README,architecture,docs native bar SSR contract; interactive state justifies client entry.
Method: real page/hydration/events,HTTP HTML/text-x-component,emitted boundary inspection and console;
production proof required for production claims;no generic bundle size SLA.
Rows:Integration,SSR/hydration,RSC,Theme,Browser.

## Planned finite matrix / open criteria
1. Built Storybook standalone default/editable/readOnly/disabled and API story inspection after save.
2. Own unique built-public harness: normal/default/fullWidth/omitted-leading+trailing/nativeform/reset;
controlled freeze/update; outside owner;cancellation+IME;native props,hidden+inert,fieldset+legend.
3. Fresh pointer/keyboard-first control paths and native comparison; Chromium emulated touch390x700
with viewport meta and asserted actual innerWidth/clientWidth; dark/RTL,narrow240/320,long labels/
query,200% text,resize; dialog integration.
4. Normal/reduced and standard/expressive bounded own motion recording using utilities, video/native
frames, feedback states; rapid input/clear/retype repetitions.
5. Chromium/Firefox/WebKit behavior/geometry/axe; light/dark/forced colors controls and3scheme values.
6. Production Next server HTML,actual RSC and streaming/hydration plus bare Node ordinary SSR import.
Existing tests will be read only after independent scenarios and audited for gaps; no global suite/build.
At least boundaries2(narrow+large/long) and3(fieldset/default reset/hidden) go beyond happy-path story.
Open:no Figma pixel parity,physical devices/realIME/AT not available. MD3 native platform dimensions
are adapted via explicit docs. Bare native semantics will resolve platform ambiguity; unresolved
observations stay UNVERIFIED. Results/parent Search popup independent audit excluded.

## Amendments
None at save time. Append changes only in report.md with observation timing and retained original.

