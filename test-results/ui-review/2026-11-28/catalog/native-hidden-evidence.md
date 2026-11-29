# Native hidden — independently verified owner evidence

Audited source: [7d51532e4ab8785c9ccca063079a47de7272f435](https://github.com/flaut-org/react-md3e/commit/7d51532e4ab8785c9ccca063079a47de7272f435). 44 raw findings from 43 independent component audits are consolidated into one default-style cascade Issue, with 1 additional explicitly routed composition corroborations. This index preserves exact supported scopes, countercontrols, original findings, pre-test inventories and all corroborating diagnostics. Only actually inspected images appear inline. Ordinary hidden differs from until-found, deliberate caller display overrides and stateful open/invisible APIs. Passing roots/slots remain passing even where another element in the same component fails.

## Button — BTN-F04

Ordinary hidden=true is forwarded to the native Button/anchor DOM but the default authored display:inline-flex overrides the user-agent hidden styling. Hidden default, fullWidth and href Buttons remain painted, focusable, actionable and present in the ARIA snapshot. Bare native button/anchor controls with the same hidden attribute correctly disappear. No consumer display override is involved. This is independently established only for Button here; parent may consolidate the shared styling mechanism with separately verified components.

**Observed:** In Chromium156, Firefox157 and WebKit27.2, all three hidden library roots compute display:inline-flex, have one client rectangle and40px height, accept native focus and pointer callbacks, and appear in ARIA snapshots. Default/fullWidth hidden buttons appear in actual Tab navigation; Chromium/Firefox also include the hidden link (WebKit macOS tab policy differs for links). Bare hidden native button/anchor compute display:none, have zero rectangles, reject native focus and produce empty ARIA snapshots.

[Independent report](../button/report.md) · [Original finding](../button/findings.json) · [Pre-test inventory](../button/initial-inventory.md)

![Button independently viewed native visibility control](../button/chromium-native-hidden-v3.png)

**Additional independently viewed captures:**

- [chromium-native-hidden-v3.png](../button/chromium-native-hidden-v3.png)
- [firefox-native-hidden-v3.png](../button/firefox-native-hidden-v3.png)
- [webkit-native-hidden-v3.png](../button/webkit-native-hidden-v3.png)

**Raw observations and reproducible consumers:**

- [hidden-results.json](../button/hidden-results.json)
- [hidden-native-v3.tsx](../button/hidden-native-v3.tsx)
- [hidden-native-v3.html](../button/hidden-native-v3.html)
- [hidden-check.mjs](../button/hidden-check.mjs)

**Public contract / primary references:**

- [Living Standard updated2026-11-27, accessed2026-11-28: hidden state and author stylesheet responsibility; CSS can deliberately override hidden, which is an excluded consumer override case.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public ButtonProps inherits native DOM attributes.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/button/button.types.ts)
- [Unconditional root display:inline-flex with no default hidden preservation rule.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/button/button.styles.ts)

## Fab — FAB-QA-003

Fab accepts native hidden on both button and href overloads, but its default inline-flex styling overrides ordinary hidden rendering. With no caller display override, hidden Fab button/link remain56x56, visible, role-available, focusable and actionable in three engines. Equivalent bare hidden button/a controls disappear and cannot receive input.

**Observed:** Both Fab roots retain hidden attr but compute display:inline-flex with1clientRect and56x56 body. Both are role-available and receive trusted pointer and Enter activation; the hidden button also receives Space activation. Bare hidden controls compute display:none and zero rectangles/events. Chrome/Firefox Tab visits both hidden roots; WebKit default Tab visits hidden Fab button and has native platform traversal differences for anchors.

[Independent report](../fab/report.md) · [Original finding](../fab/findings.json) · [Pre-test inventory](../fab/initial-inventory.md)

![Fab independently viewed native visibility control](../fab/native-contract-chromium.png)

**Additional independently viewed captures:**

- [native-contract-chromium.png](../fab/native-contract-chromium.png)
- [native-contract-firefox.png](../fab/native-contract-firefox.png)
- [native-contract-webkit.png](../fab/native-contract-webkit.png)

**Raw observations and reproducible consumers:**

- [native-contract-raw.json](../fab/native-contract-raw.json)
- [native-contract-control.json](../fab/native-contract-control.json)

**Public contract / primary references:**

- [Both public overloads accept the native hidden prop.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/fab/fab.types.ts)
- [Ordinary hidden suppresses rendering; CSS author overrides are possible, so default component styles must preserve predictable native prop behavior without a caller override.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Inherited action root display:inline-flex overrides native hidden presentation; observation is independently verified on Fab.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/button/button.styles.ts#L25)

## ExtendedFab — EF-F03

Ordinary hidden=true is accepted through the native button and anchor public prop contracts, but default component display styles override the browser hidden presentation. Both ExtendedFab forms remain visible56px actions with a rendered box, browser ARIA snapshot entry and real pointer activation in Chromium, Firefox and WebKit; the hidden button is also reached and Enter-activated through sequential Tab. Equivalent bare controls in the same document remain display:none with zero rectangles.

**Observed:** All three engines retain hidden=true on the DOM nodes but compute display:inline-flex, one client rect and height56px for both library controls. Both are pointer-hit and clicked. Hidden library buttons occur in every engine Tab path and Enter invokes them; Chromium/Firefox also sequentially reach the hidden links. Bare hidden controls compute display:none/zero rects. No console errors or caller style override.

[Independent report](../extended-fab/report.md) · [Original finding](../extended-fab/findings.json) · [Pre-test inventory](../extended-fab/initial-inventory.md)

![ExtendedFab independently viewed native visibility control](../extended-fab/chromium-native-hidden-true.png)

**Additional independently viewed captures:**

- [chromium-native-hidden-true.png](../extended-fab/chromium-native-hidden-true.png)
- [firefox-native-hidden-true.png](../extended-fab/firefox-native-hidden-true.png)
- [webkit-native-hidden-true.png](../extended-fab/webkit-native-hidden-true.png)
- [chromium-native-hidden-false.png](../extended-fab/chromium-native-hidden-false.png)

**Raw observations and reproducible consumers:**

- [native-contract-control.json](../extended-fab/native-contract-control.json)
- [native-contract-observations.json](../extended-fab/native-contract-observations.json)

**Public contract / primary references:**

- [Living Standard updated2026-11-27, read2026-11-28: ordinary Hidden state is not rendered; CSS may override the style layer and authors must ensure it remains styled as intended. This finding applies the accepted native-prop promise with no deliberate caller override.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Button/anchor overloads inherit ComponentPropsWithRef and accept ordinary hidden.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/extended-fab/extended-fab.types.ts)

## SplitButton — SB-F03

Supported buttonProps.hidden and menuButtonProps.hidden retain hidden=true on native button roots, yet default component display styles keep both painted, in ordinary Tab navigation and activatable. In three independent engines the hidden primary invokes its action via Enter and Space, and the hidden trailing button opens its Menu via both keys. SplitButton hidden on the group and bare hidden div/button controls correctly suppress rendering. This is a demonstrated shared Button display/native-hidden mechanism, not a root SplitButton hidden failure.

**Observed:** Each affected native BUTTON has hidden=true and a positive rendered rectangle with computed display:flex (blockified inline-flex). The hidden primary is reached by Tab and activates once for each Enter/Space; the hidden trailing action is reached by Tab and opens a visible Menu with each key. Playwright visible-role queries still return both actions. Bare hidden controls and hidden group are display:none with0 rectangles.

[Independent report](../split-button/report.md) · [Original finding](../split-button/findings.json) · [Pre-test inventory](../split-button/initial-inventory.md)

![SplitButton independently viewed native visibility control](../split-button/chromium-native-contract.png)

**Additional independently viewed captures:**

- [chromium-native-contract.png](../split-button/chromium-native-contract.png)
- [firefox-native-contract.png](../split-button/firefox-native-contract.png)
- [webkit-native-contract.png](../split-button/webkit-native-contract.png)
- [chromium-hidden-trailing-open.png](../split-button/chromium-hidden-trailing-open.png)
- [firefox-hidden-trailing-open.png](../split-button/firefox-hidden-trailing-open.png)
- [webkit-hidden-trailing-open.png](../split-button/webkit-hidden-trailing-open.png)

**Raw observations and reproducible consumers:**

- [native-contract-control.json](../split-button/native-contract-control.json)
- [native-contract-key-control.json](../split-button/native-contract-key-control.json)
- [native-contract-source-inspection.json](../split-button/native-contract-source-inspection.json)
- [native-contract-types.ts](../split-button/native-contract-types.ts)
- [native-contract-v1.tsx](../split-button/native-contract-v1.tsx)

**Public contract / primary references:**

- [Living Standard updated2026-11-27, accessed2026-11-28UTC. Hidden suppresses rendering; warns authored display rules can override it and should preserve intended hidden styling.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Native hidden is accepted by both action prop types and group props; strict cast-free consumer type control confirms these paths.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/split-button/split-button.types.ts)

## CalendarDay — CD-F03

The supported native hidden prop is forwarded to the button but its effect is overridden by CalendarDay default display:inline-flex. In the documented Calendar slot composition, hidden=true leaves the date visible, hittable, focusable and activatable. Bare native day-slot and hidden=false controls isolate the library default style as the cause.

**Observed:** Chromium 156.0.8078.4, Firefox 157.0 and WebKit 27.2 all retain hidden=true but render the CalendarDay as inline-flex at 48×48 px. Its center hits the Day; physical click, Enter and Space each invoke its slot click and Calendar change. The bare native hidden button renders display:none with zero client rectangles and refuses focus; hidden=false Day remains usable.

[Independent report](../calendar-day/report.md) · [Original finding](../calendar-day/findings.json) · [Pre-test inventory](../calendar-day/initial-inventory.md)

![CalendarDay independently viewed native visibility control](../calendar-day/chromium-native-hidden-owner-v2.png)

**Additional independently viewed captures:**

- [chromium-native-hidden-owner-v2.png](../calendar-day/chromium-native-hidden-owner-v2.png)
- [firefox-native-hidden-owner-v2.png](../calendar-day/firefox-native-hidden-owner-v2.png)
- [webkit-native-hidden-owner-v2.png](../calendar-day/webkit-native-hidden-owner-v2.png)

**Raw observations and reproducible consumers:**

- [native-contract-control.json](../calendar-day/native-contract-control.json)
- [native-contract-raw-v2.json](../calendar-day/native-contract-raw-v2.json)
- [native-closure-v2.tsx](../calendar-day/native-closure-v2.tsx)
- [source-native-closure-plan.md](../calendar-day/source-native-closure-plan.md)

**Public contract / primary references:**

- [HTML Living Standard read 2026-11-28; ordinary hidden content is not rendered. The source explicitly notes CSS can override hidden and authors should preserve expected styling; intentional consumer overrides are excluded from this finding.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [CalendarDayProps includes native button hidden; Calendar slotProps.day accepts those native props.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/calendar/calendar.types.ts)
- [dayStyles sets display:inline-flex without an ordinary hidden-state exception.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/calendar/calendar.styles.ts)

## RangeCalendar — RC-F04

RangeCalendar accepts ordinary native div props, but hidden=true is overridden by its default display:flex styling. The whole range stays visible, takes space, accepts clicks and appears in fresh keyboard traversal, unlike an equivalent bare hidden div. No caller display override or keepMounted contract is involved.

**Observed:** All three engines retain hidden=true on a visible display:flex360x416 root. Real date click emits onChange and fresh Tab reaches its day. Bare hidden root is display:none/0rects and its Tab sequence skips its child.

[Independent report](../range-calendar/report.md) · [Original finding](../range-calendar/findings.json) · [Pre-test inventory](../range-calendar/initial-inventory.md)

![RangeCalendar independently viewed native visibility control](../range-calendar/chromium-hidden-root-closure.png)

**Additional independently viewed captures:**

- [chromium-hidden-root-closure.png](../range-calendar/chromium-hidden-root-closure.png)
- [firefox-hidden-root-closure.png](../range-calendar/firefox-hidden-root-closure.png)
- [webkit-hidden-root-closure.png](../range-calendar/webkit-hidden-root-closure.png)

**Raw observations and reproducible consumers:**

- [native-contract-control.json](../range-calendar/native-contract-control.json)
- [source-native-exposure.md](../range-calendar/source-native-exposure.md)

**Public contract / primary references:**

- [Public native div root props and inherited Calendar slotProps; no action-root polymorphism.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/range-calendar/range-calendar.types.ts)
- [Ordinary hidden rendering semantics and author-stylesheet override warning; post-control corroboration, unchanged predeclared criterion.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## RangeCalendar — RC-F05

The supported slotProps.day native hidden prop reaches the day button but default CalendarDay display styling leaves it visible, focusable and activatable in RangeCalendar. Root and day-slot outcomes are recorded separately; this is direct integration evidence for consolidation with the day owner.

**Observed:** All three engines retain hidden=true on an inline-flex48x48 day. Center hit and real click select February14 with one onChange; fresh Tab reaches it. Bare hidden button is display:none with0rects.

[Independent report](../range-calendar/report.md) · [Original finding](../range-calendar/findings.json) · [Pre-test inventory](../range-calendar/initial-inventory.md)

![RangeCalendar independently viewed native visibility control](../range-calendar/chromium-hidden-day-slot-closure.png)

**Additional independently viewed captures:**

- [chromium-hidden-day-slot-closure.png](../range-calendar/chromium-hidden-day-slot-closure.png)
- [firefox-hidden-day-slot-closure.png](../range-calendar/firefox-hidden-day-slot-closure.png)
- [webkit-hidden-day-slot-closure.png](../range-calendar/webkit-hidden-day-slot-closure.png)

**Raw observations and reproducible consumers:**

- [native-contract-control.json](../range-calendar/native-contract-control.json)
- [source-native-exposure.md](../range-calendar/source-native-exposure.md)

**Public contract / primary references:**

- [Public native div root props and inherited Calendar slotProps; no action-root polymorphism.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/range-calendar/range-calendar.types.ts)
- [Ordinary hidden rendering semantics and author-stylesheet override warning; post-control corroboration, unchanged predeclared criterion.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## IconButton — IB-D01

IconButton accepts the ordinary native hidden prop, but its default display:inline-flex overrides browser hiding. Direct and ref/DOM-forwarded hidden IconButtons remain rendered, accessible and operable. Equivalent bare and function-forwarded native buttons stay unrendered. This is independently reproduced in Chromium, Firefox and WebKit with no caller display override.

**Observed:** In all3 engines, hidden IconButton controls have display:inline-flex,1 client rectangle and48×48px bounds; they appear in the role snapshot/Tab order and each receives1 Enter,1 Space and1 mouse callback. Both native controls have display:none,0 rects,0×0 bounds, no focus and0 callbacks.

[Independent report](../icon-button/report.md) · [Original finding](../icon-button/findings.json) · [Pre-test inventory](../icon-button/initial-inventory.md)

![IconButton independently viewed native visibility control](../icon-button/native-contract/chromium/hidden-native-comparison.png)

**Additional independently viewed captures:**

- [hidden-native-comparison.png](../icon-button/native-contract/chromium/hidden-native-comparison.png)
- [hidden-native-comparison.png](../icon-button/native-contract/firefox/hidden-native-comparison.png)
- [hidden-native-comparison.png](../icon-button/native-contract/webkit/hidden-native-comparison.png)

**Raw observations and reproducible consumers:**

- [native-contract-control.json](../icon-button/native-contract-control.json)
- [native-contract-raw.json](../icon-button/native-contract-raw.json)

**Public contract / primary references:**

- [Ordinary Hidden state is unrendered; CSS authors must preserve intended hiding. Public IconButtonProps accepts hidden via native button props and docs promise native DOM behavior.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Audited public native-button prop contract accepts ordinary hidden; arbitrary component/render replacements are rejected.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/icon-button/icon-button.types.ts)
- [Audited IconButton native DOM/ref forwarding contract.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/icon-button.md)

## AppBar — AB-F001

AppBar accepts native header props, but hidden=true is overridden by its default display:flex. Both static and automatic-scroll headers remain painted and exposed in the accessibility tree. This reproduces with no consumer display override in all three engines; a plain hidden header in the same consumer has no rectangles and no accessible descendants.

**Observed:** Both AppBar headers compute display:flex, have one rendered 64px rectangle and checkVisibility=true in Chromium/Firefox/WebKit. Aria snapshots contain both titles and actions. Chromium/Firefox Tab visits static-action and auto-action; native hidden header has display:none, zero rects and absent content.

[Independent report](../app-bar/report.md) · [Original finding](../app-bar/findings.json) · [Pre-test inventory](../app-bar/initial-inventory.md)

![AppBar independently viewed native visibility control](../app-bar/images/chromium-native-hidden-contract.png)

**Additional independently viewed captures:**

- [chromium-native-hidden-contract.png](../app-bar/images/chromium-native-hidden-contract.png)
- [firefox-native-hidden-contract.png](../app-bar/images/firefox-native-hidden-contract.png)
- [webkit-native-hidden-contract.png](../app-bar/images/webkit-native-hidden-contract.png)

**Raw observations and reproducible consumers:**

- [final-probes.json](../app-bar/raw/final-probes.json)
- [hidden-v1.tsx](../app-bar/hidden-v1.tsx)
- [report.md](../app-bar/report.md)
- [source-access-control.json](../app-bar/source-access-control.json)

**Public contract / primary references:**

- [Read locally at the audit HEAD; ref/DOM props inherit native header attributes.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/app-bar.md)
- [Living Standard updated2026-11-27, accessed2026-11-28. Hidden presentation applies across presentations; author CSS must preserve it.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## DialogTitle — DT-F01

A public DialogTitle with hidden=true is visible in a fullScreen Dialog, occupies a56px row and exposes its heading/close child. The same title in a basic Dialog and a bare hidden h2 inside the same full-screen dialog are correctly absent from layout. Consumers cannot reliably hide or conditionally replace a title using the accepted native prop.

**Observed:** Chromium, Firefox and WebKit all compute display:flex and a320×56 rectangle for the hidden title; bare control has display:none/zero client rects. Header child is hit-testable and pointer-activatable.

[Independent report](../dialog-title/report.md) · [Original finding](../dialog-title/findings.json) · [Pre-test inventory](../dialog-title/initial-inventory.md)

![DialogTitle independently viewed native visibility control](../dialog-title/images/chromium-mode-full-hidden.png)

**Additional independently viewed captures:**

- [chromium-mode-full-hidden.png](../dialog-title/images/chromium-mode-full-hidden.png)
- [webkit-mode-full-hidden.png](../dialog-title/images/webkit-mode-full-hidden.png)

**Raw observations and reproducible consumers:**

- [audit-v1.json](../dialog-title/raw/audit-v1.json)
- [investigate-v1.json](../dialog-title/raw/investigate-v1.json)
- [name-source-control-v1.json](../dialog-title/raw/name-source-control-v1.json)
- [harness-v1.tsx](../dialog-title/harness-v1.tsx)

**Public contract / primary references:**

- [Parts accept native DOM props; DialogTitle is native H2.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/dialog.md)
- [WHATWG hidden state should not render. Living Standard accessed2026-11-28; no deliberate consumer display override in reproduction.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## DialogActions — DA-F01

The public native-div props accept ordinary hidden=true, but the default compiled flex display overrides native hidden presentation. The action region remains visible and occupies layout space; its child can receive focus and activate. Equivalent bare div hidden controls do not render. This is reproduced in all three engines without consumer display overrides.

**Observed:** Chromium156, Firefox157 and WebKit27.2 retain display:flex and a968×66px root in the native fixture, while the bare div has display:none/zero rect. Chromium/Firefox Tab reaches the hidden child; real clicks in all engines and a360px Chromium touch tap fire its callback. The clean comparison shows a934×45px root and activation count1.

[Independent report](../dialog-actions/report.md) · [Original finding](../dialog-actions/findings.json) · [Pre-test inventory](../dialog-actions/initial-inventory.md)

![DialogActions independently viewed native visibility control](../dialog-actions/hidden-equivalent-controls.png)

**Additional independently viewed captures:**

- [hidden-equivalent-controls.png](../dialog-actions/hidden-equivalent-controls.png)
- [chromium-native-hidden.png](../dialog-actions/chromium-native-hidden.png)
- [webkit-native-hidden.png](../dialog-actions/webkit-native-hidden.png)

**Raw observations and reproducible consumers:**

- [audit-results.json](../dialog-actions/audit-results.json)
- [chromium-native.json](../dialog-actions/chromium-native.json)
- [firefox-native.json](../dialog-actions/firefox-native.json)
- [webkit-native.json](../dialog-actions/webkit-native.json)
- [addendum-results.json](../dialog-actions/addendum-results.json)
- [completion-probes-results.json](../dialog-actions/completion-probes-results.json)
- [hidden-comparison-v1.tsx](../dialog-actions/hidden-comparison-v1.tsx)

**Public contract / primary references:**

- [Living Standard2026-11-27, accessed2026-11-28: ordinary hidden should suppress rendering; author styles must preserve intended native semantics unless deliberately overriding them.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public DialogActionsProps extends native ComponentPropsWithRef<div>.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/dialog/dialog-actions/dialog-actions.types.ts)
- [Parts accept native DOM props, className/style and React19 refs.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/dialog.md)

## List — LIST-001

Both static and selectable List roots accept and forward hidden=true, but their default flex styling overrides the browser hidden presentation. The roots have rendered boxes, appear in accessibility snapshots, and allow real keyboard/click interaction. An equivalent bare ul hidden has no rendered box. No consumer display override is present.

**Observed:** Bare ul display:none/0 client rects; both List roots display:flex/1 client rect. Tab enters the static hidden action, a real click emits its callback, and the hidden selection alternative becomes aria-selected=true.

[Independent report](../list/report.md) · [Original finding](../list/findings.json) · [Pre-test inventory](../list/initial-inventory.md)

![List independently viewed native visibility control](../list/images/chromium-hidden-isolated.png)

**Additional independently viewed captures:**

- [chromium-hidden-isolated.png](../list/images/chromium-hidden-isolated.png)
- [firefox-hidden-isolated.png](../list/images/firefox-hidden-isolated.png)
- [webkit-hidden-isolated.png](../list/images/webkit-hidden-isolated.png)

**Raw observations and reproducible consumers:**

- [followup-results.json](../list/raw/followup-results.json)
- [behavior-results.json](../list/raw/behavior-results.json)
- [harness-v2.tsx](../list/harness-v2.tsx)

**Public contract / primary references:**

- [Local audited HEAD: native ul props apply to root; static and selectable modes both accepted.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/list.md)
- [Accessible Living Standard updated 2026-11-27; ordinary hidden state should not render; author CSS must preserve it.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## ListItem — LI-001

The accepted native hidden prop reaches the li but default ListItem CSS overrides its hidden presentation. Static, action and selectable rows render in all three engines. Hidden primary actions invoke handlers and hidden options change the selected value; a bare hidden li in the same fixture does not render. Chromium also confirms the expandable row remains visible and opens. This can expose content a consumer intentionally hid and creates extra keyboard stops for hidden actions.

**Observed:** hidden=true is present, but computed display is flex for static and block for interactive rows. Actual hidden action callbacks fire; selecting the hidden option produces value="hidden". Bare li has display:none and no client rectangles.

[Independent report](../list-item/report.md) · [Original finding](../list-item/findings.json) · [Pre-test inventory](../list-item/initial-inventory.md)

![ListItem independently viewed native visibility control](../list-item/images/chromium-static-desktop.png)

**Additional independently viewed captures:**

- [chromium-static-desktop.png](../list-item/images/chromium-static-desktop.png)
- [chromium-hidden-action.png](../list-item/images/chromium-hidden-action.png)
- [chromium-hidden-option.png](../list-item/images/chromium-hidden-option.png)
- [native-contracts.png](../list-item/images/native-contracts.png)

**Raw observations and reproducible consumers:**

- [investigate-v3.json](../list-item/raw/investigate-v3.json)
- [native-contract-check.json](../list-item/raw/native-contract-check.json)
- [audit-v2.json](../list-item/raw/audit-v2.json)

**Public contract / primary references:**

- [Public contract consulted from the local checkout at the exact HEAD; native li props, sibling native controls, keyboard group and reduced-motion promises.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/list.md)
- [Living Standard last updated2026-11-27, accessed2026-11-28; hidden state should not render, authors must preserve its expected styling.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## Checkbox — CB-FIND-01

The public native span props accept hidden, but library display styling overrides its normal presentation. The hidden Checkbox renders a48×48px target, appears in the accessibility snapshot and sequential Tab order, and changes state through real mouse and Space. A bare hidden span and native input disappear under the same consumer CSS.

**Observed:** All three engines retain display:flex,48×48px geometry, an accessible checkbox and a Tab stop; pointer togglesfalse→true and Space togglestrue→false.

[Independent report](../checkbox/report.md) · [Original finding](../checkbox/findings.json) · [Pre-test inventory](../checkbox/initial-inventory.md)

![Checkbox independently viewed native visibility control](../checkbox/chromium-hidden-prop.png)

**Additional independently viewed captures:**

- [chromium-hidden-prop.png](../checkbox/chromium-hidden-prop.png)

**Raw observations and reproducible consumers:**

- [investigation-v1-results.json](../checkbox/investigation-v1-results.json)
- [audit-v3-results.json](../checkbox/audit-v3-results.json)
- [last-evidence.json](../checkbox/last-evidence.json)

**Public contract / primary references:**

- [Living standard2026-11-27: hidden rendering and author CSS responsibility; directly consulted.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public native span props include hidden.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/checkbox/checkbox.types.ts)

## Switch — SW-FIND-02

SwitchProps accepts ordinary span attributes, including hidden, but default component CSS overrides the hidden rendering state. A hidden Switch occupies its normal target and enters sequential focus; equivalent bare hidden span and checkbox controls render no box.

**Observed:** Chromium, Firefox and WebKit report hidden=true, computed display:inline-flex, one 52x48 rectangle, tabIndex0; actual Tab enters the hidden Switch. Bare hidden span/input display:none and have zero rectangles. The hidden Switch is visibly shown.

[Independent report](../switch/report.md) · [Original finding](../switch/findings.json) · [Pre-test inventory](../switch/initial-inventory.md)

![Switch independently viewed native visibility control](../switch/images/chromium-hidden-control.png)

**Additional independently viewed captures:**

- [chromium-hidden-control.png](../switch/images/chromium-hidden-control.png)

**Raw observations and reproducible consumers:**

- [results.json](../switch/raw/results.json)
- [final-controls.json](../switch/raw/final-controls.json)
- [harness-v1.tsx](../switch/harness-v1.tsx)

**Public contract / primary references:**

- [HTML hidden state and CSS override caveat. No consumer override is present in the reproducer.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public native span props apply to visible role=switch.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/switch.md)

## Radio — RADIO-002

RadioProps accepts native span hidden. With no consumer display override, the forwarded hidden root still renders48×48 and accepts selection. Equivalent bare hidden span and input have no bounding box.

**Observed:** All three engines retain hidden=true on a displayed flex root48×48; direct pointer activation selects it and emits callback. Bare span and bare input bounding boxes are null.

[Independent report](../radio/report.md) · [Original finding](../radio/findings.json) · [Pre-test inventory](../radio/initial-inventory.md)

![Radio independently viewed native visibility control](../radio/images/hidden-native-comparison.png)

**Additional independently viewed captures:**

- [hidden-native-comparison.png](../radio/images/hidden-native-comparison.png)

**Raw observations and reproducible consumers:**

- [results-v1.json](../radio/raw/results-v1.json)
- [harness-v1.tsx](../radio/harness-v1.tsx)

**Public contract / primary references:**

- [RadioProps extends native span props; hidden is accepted.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/radio/radio.types.ts)
- [Hidden state presentation; authors must preserve expected hidden styling. CSS override capability does not justify an accidental default override.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## RadioGroup — RG-F004

RadioGroup accepts native div hidden, but its default display:flex rule leaves a hidden group rendered and keyboard reachable. No consumer display override is present; an equivalent native hidden div is not rendered.

**Observed:** All 3 engines show display:flex, one rendered rectangle, and Tab reaches main-a. The bare native hidden div has display:none and zero rectangles.

[Independent report](../radio-group/report.md) · [Original finding](../radio-group/findings.json) · [Pre-test inventory](../radio-group/initial-inventory.md)

![RadioGroup independently viewed native visibility control](../radio-group/proof-hidden.png)

**Additional independently viewed captures:**

- [proof-hidden.png](../radio-group/proof-hidden.png)
- [chromium-hidden.png](../radio-group/chromium-hidden.png)

**Raw observations and reproducible consumers:**

- [results-all.json](../radio-group/results-all.json)
- [harness-v3.tsx](../radio-group/harness-v3.tsx)

**Public contract / primary references:**

- [Loaded 2026-11-28; ordinary hidden means not rendered. Explicit warning that author display CSS can cancel hidden supports preserving accepted semantics in component default CSS. Deliberate consumer display override not used.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Audit HEAD public contract: group state ownership, real native forms, one tab stop, restrictions and controlled/uncontrolled values.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/radio.md)

## Avatar — AV-F01

Avatar accepts native span props, but hidden=true leaves both initials and image avatars visible, allocated at 40×40 CSS px, and exposed by the browser accessibility snapshot. The equivalent native span has no rendered box. Reproduced with built root imports and a minimal subpath-import consumer without consumer display overrides in Chromium, Firefox, and WebKit.

**Observed:** Both Avatar branches retain hidden=true but paint and reserve 40×40px; elementFromPoint hits the initials avatar, and both names occur in the browser ARIA snapshot. The hidden bare span measures 0×0px. imgProps.hidden correctly suppresses the inner image and is a separate passing control.

[Independent report](../avatar/report.md) · [Original finding](../avatar/findings.json) · [Pre-test inventory](../avatar/initial-inventory.md)

![Avatar independently viewed native visibility control](../avatar/images/chromium-minimal-hidden.png)

**Additional independently viewed captures:**

- [chromium-minimal-hidden.png](../avatar/images/chromium-minimal-hidden.png)
- [webkit-minimal-hidden.png](../avatar/images/webkit-minimal-hidden.png)
- [chromium-no-preference-native-hidden.png](../avatar/images/chromium-no-preference-native-hidden.png)

**Raw observations and reproducible consumers:**

- [supplemental-results.json](../avatar/raw/supplemental-results.json)
- [native-v2.tsx](../avatar/native-v2.tsx)

**Public contract / primary references:**

- [HTML hidden means ordinarily not rendered; author display declarations can override the UA rule. Accessed2026-11-28; standard updated2026-11-27.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public contract accepts native span props on the outer HTMLSpanElement.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/avatar.md)

## Badge — BD-F01

Badge advertises native span props on the root and indicator slot, but hidden=true leaves both visibly rendered. Equivalent plain spans disappear. This breaks consumers using ordinary native visibility and differs from the distinct invisible prop, which only hides the indicator.

**Observed:** All three engines render the hidden Badge root at24x24px and indicator at16x16px. Both attributes are present; computed author display is inline-flex/flex. Plain hidden spans have display:none and zero rectangles.

[Independent report](../badge/report.md) · [Original finding](../badge/findings.json) · [Pre-test inventory](../badge/initial-inventory.md)

![Badge independently viewed native visibility control](../badge/chromium-native-hidden.png)

**Additional independently viewed captures:**

- [chromium-native-hidden.png](../badge/chromium-native-hidden.png)
- [firefox-native-hidden.png](../badge/firefox-native-hidden.png)
- [webkit-native-hidden.png](../badge/webkit-native-hidden.png)

**Raw observations and reproducible consumers:**

- [raw-results-v1.json](../badge/raw-results-v1.json)
- [harness-v1.tsx](../badge/harness-v1.tsx)
- [followup-v4.json](../badge/followup-v4.json)

**Public contract / primary references:**

- [Hidden state should not render; author CSS must preserve native behavior. Living Standard accessed2026-11-28.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public API documents native span props for root and slotProps.badge; passive component, no native-hidden exception.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/badge.md)
- [Both span ownership scopes accept native hidden.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/badge/badge.types.ts)

## TextField — TF-F05

Ordinary accepted hidden=true reaches the native input/textarea, but default library display:block overrides the browser hidden presentation. In all3 engines the native leaf is visibly rendered, receives Tab/pointer focus, accepts real keyboard edits and fires onChange. Equivalent bare input/textarea hidden=true are display:none, have no rendered rectangles and cannot receive focus/edit callbacks. This is a leaf-level native contract failure; the decorated root remaining visible is not the asserted defect. No consumer display override is involved.

**Observed:** TextField native leaves are hidden=true but display:block with positive rectangles. Tab/pointer typing changes the value and invokes onChange. Bare receivers are display:none and uneditable; successful hidden form values remain submitted in both controls, as native semantics require.

[Independent report](../text-field/report.md) · [Original finding](../text-field/findings.json) · [Pre-test inventory](../text-field/initial-inventory.md)

![TextField independently viewed native visibility control](../text-field/chromium-native-hidden.png)

**Additional independently viewed captures:**

- [chromium-native-hidden.png](../text-field/chromium-native-hidden.png)
- [firefox-native-hidden.png](../text-field/firefox-native-hidden.png)
- [webkit-native-hidden.png](../text-field/webkit-native-hidden.png)

**Raw observations and reproducible consumers:**

- [native-contract-control.json](../text-field/native-contract-control.json)
- [native-contract-control-raw.json](../text-field/native-contract-control-raw.json)
- [native-contract-run.ts](../text-field/native-contract-run.ts)
- [native-contract-20261129.tsx](../text-field/native-contract-20261129.tsx)

**Public contract / primary references:**

- [Native input attributes are passed to actual control; no hidden-specific override documented.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/text-field.md)
- [TextFieldProps accepts native InputHTMLAttributes including hidden.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/text-field/text-field.types.ts)
- [Ordinary hidden content is not rendered; intentional CSS overrides are possible but no caller override is present here.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## Autocomplete — ACQ-F02

Autocomplete accepts native div props and forwards hidden, but its default inline-flex author rule overrides the browser hidden presentation. The field remains visible and Tab reaches its input. An equivalent bare hidden div has no client rectangles. No consumer display override was used.

**Observed:** Root has hidden=true, display:inline-flex and a nonzero client rectangle; Tab focuses the visible combobox. Bare hidden control has zero rectangles.

[Independent report](../autocomplete/report.md) · [Original finding](../autocomplete/findings.json) · [Pre-test inventory](../autocomplete/initial-inventory.md)

![Autocomplete independently viewed native visibility control](../autocomplete/images/hidden-native-control.png)

**Additional independently viewed captures:**

- [hidden-native-control.png](../autocomplete/images/hidden-native-control.png)

**Raw observations and reproducible consumers:**

- [investigation.json](../autocomplete/raw/investigation.json)
- [core-v2-results.json](../autocomplete/raw/core-v2-results.json)

**Public contract / primary references:**

- [Public contract at audited HEAD; selected-value combobox, independent query, form/name/defaultValue, disabled/readOnly and native div props.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/autocomplete.md)
- [HTML hidden state should not be rendered; authors must preserve hidden when setting display. Native form values may still submit; this finding concerns presentation/focus.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## PopoverClose — PC-002

An accepted native hidden=true prop renders PopoverClose as inline-flex. The clean fixture also reproduces this on ordinary Button; an equivalent bare native button is display:none with no rendered rectangle. There is no consumer CSS override of button display. The hidden Close remains in actual Tab order, appears as a named button in the browser accessibility snapshot, and pointer activation emits its close request in all three engines.

**Observed:** PopoverClose and Button compute display:inline-flex and have nonzero40px-high rendered rectangles; the bare button computes display:none and a zero rectangle. Tab focuses hidden-close; its accessibility snapshot contains button Hidden close; clicking it invokes onClose(closeButtonClick).

[Independent report](../popover-close/report.md) · [Original finding](../popover-close/findings.json) · [Pre-test inventory](../popover-close/initial-inventory.md)

![PopoverClose independently viewed native visibility control](../popover-close/chromium-isolated-hidden.png)

**Additional independently viewed captures:**

- [chromium-isolated-hidden.png](../popover-close/chromium-isolated-hidden.png)
- [firefox-isolated-hidden.png](../popover-close/firefox-isolated-hidden.png)
- [webkit-isolated-hidden.png](../popover-close/webkit-isolated-hidden.png)

**Raw observations and reproducible consumers:**

- [initial-inventory.md](../popover-close/initial-inventory.md)
- [isolated-results.json](../popover-close/isolated-results.json)
- [final-input-controls.json](../popover-close/final-input-controls.json)
- [isolation-v2.tsx](../popover-close/isolation-v2.tsx)

**Public contract / primary references:**

- [Public props alias native-button ButtonProps.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/popover/popover-close/popover-close.types.ts)
- [Native props/behavior are public.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/button.md#api)
- [Hidden-state rendering contract and author stylesheet responsibility; exact page confirmed in real Chromium after observation as reinforcement.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## Surface — SF-F01

A Surface with hidden=true remains painted and its child button can be focused and Enter-activated in Chromium, Firefox and WebKit. An identical hidden native div has no rendered box. This violates the native-attribute contract and exposes content that the consumer declared hidden. The minimal control imports only the built Surface and ThemeProvider and has no harness stylesheet.

**Observed:** Minimal Surface has hidden=true, display:block, one936×24px rectangle; the hidden child focuses and activates in all three engines. The native control is0×0 with no rectangles.

[Independent report](../surface/report.md) · [Original finding](../surface/findings.json) · [Pre-test inventory](../surface/initial-inventory.md)

![Surface independently viewed native visibility control](../surface/evidence/chromium-minimal-hidden.png)

**Additional independently viewed captures:**

- [chromium-minimal-hidden.png](../surface/evidence/chromium-minimal-hidden.png)
- [webkit-minimal-hidden.png](../surface/evidence/webkit-minimal-hidden.png)

**Raw observations and reproducible consumers:**

- [investigation-results.json](../surface/evidence/investigation-results.json)
- [assertion-results.json](../surface/evidence/assertion-results.json)
- [native-repro-v1.tsx](../surface/native-repro-v1.tsx)

**Public contract / primary references:**

- [Living Standard updated2026-11-27, accessed2026-11-28: hidden should not render; authors must avoid CSS overriding it.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Local copy read at audit HEAD; API promises native prop forwarding and native structural tags.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/surface.md)

## Card — CARD-001

Card accepts ordinary native root props, but its default Surface display:block styling overrides the browser hidden presentation. A hidden Card remains visible, takes layout space, exposes its descendant button to role lookup and sequential keyboard focus, and is hit-testable. A bare native hidden div under the same theme is absent from rendering.

**Observed:** All3 engines render display:block for Card with hidden=true. Chromium example1026x64px; bare div0x0/display:none. Its button is returned by getByRole, receives actual sequential focus, and passes center-point hit testing. Toggling hidden=false restores both controls normally.

[Independent report](../card/report.md) · [Original finding](../card/findings.json) · [Pre-test inventory](../card/initial-inventory.md)

![Card independently viewed native visibility control](../card/images/chromium-hidden-v2.png)

**Additional independently viewed captures:**

- [chromium-hidden-v2.png](../card/images/chromium-hidden-v2.png)
- [firefox-hidden-v2.png](../card/images/firefox-hidden-v2.png)
- [webkit-hidden-v2.png](../card/images/webkit-hidden-v2.png)

**Raw observations and reproducible consumers:**

- [raw-results.json](../card/raw-results.json)
- [discrimination-results.json](../card/discrimination-results.json)
- [final-controls.json](../card/final-controls.json)

**Public contract / primary references:**

- [HTML Living Standard, updated2026-11-27; ordinary hidden state removes content from rendering. Browsed2026-11-29.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Native props are accepted/forwarded; root is a passive container.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/card.md)

## CardActions — CA-F01

CardActions accepts native div props, but hidden=true leaves its action row visible, focusable and operable. An equivalent native div is hidden. This reproduces without Card, custom classes, or consumer display styles in Chromium, Firefox and WebKit.

**Observed:** All three engines report HTMLElement.hidden=true with computed display:flex and a nonzero row. Bare hidden div reports display:none and no client rectangles. Real keyboard focus/click activation occurs; Chromium mobile tap increments the handler once and its full accessibility tree exposes the hidden action as an unignored focusable button.

[Independent report](../card-actions/report.md) · [Original finding](../card-actions/findings.json) · [Pre-test inventory](../card-actions/initial-inventory.md)

![CardActions independently viewed native visibility control](../card-actions/images/contact-hidden-minimal.png)

**Additional independently viewed captures:**

- [contact-hidden-minimal.png](../card-actions/images/contact-hidden-minimal.png)

**Raw observations and reproducible consumers:**

- [hidden-discrimination.json](../card-actions/raw/hidden-discrimination.json)
- [boundary-v2.json](../card-actions/raw/boundary-v2.json)
- [hidden-repro-v1.tsx](../card-actions/hidden-repro-v1.tsx)

**Public contract / primary references:**

- [Living Standard accessed 2026-11-29: hidden content should not render; author display rules can cancel native hiding and authors must preserve the intended semantics.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [CardActions native div props/ref public web contract.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/card.md)
- [Nonactionable Card is a container; actions receive appropriate focus. It does not authorize exposing actions deliberately hidden by the consumer.](https://m3.material.io/components/cards/accessibility)

## CardMedia — CM-F01

CardMedia accepts native img attributes, but its unconditional display:block CSS overrides the native hidden presentation. A caller using hidden={true} still gets a painted image, occupied layout space and an img in the accessibility tree. This is independently reproduced in Chromium, Firefox and WebKit.

**Observed:** CardMedia hidden=true has display:block, a 244 × 122 CSS-pixel rendered box and an exposed Hidden library image name. Bare img hidden=true has display:none, zero geometry and no image name. Removing only the generated class restores hiding; deliberately applying display:block to a native control reproduces the override.

[Independent report](../card-media/report.md) · [Original finding](../card-media/findings.json) · [Pre-test inventory](../card-media/initial-inventory.md)

![CardMedia independently viewed native visibility control](../card-media/images/chromium-hidden-confirmation.png)

**Additional independently viewed captures:**

- [chromium-hidden-confirmation.png](../card-media/images/chromium-hidden-confirmation.png)
- [firefox-hidden-confirmation.png](../card-media/images/firefox-hidden-confirmation.png)
- [webkit-hidden-confirmation.png](../card-media/images/webkit-hidden-confirmation.png)

**Raw observations and reproducible consumers:**

- [chromium-followup.json](../card-media/raw/chromium-followup.json)
- [firefox-followup.json](../card-media/raw/firefox-followup.json)
- [webkit-followup.json](../card-media/raw/webkit-followup.json)
- [distribution-boundary.json](../card-media/raw/distribution-boundary.json)

**Public contract / primary references:**

- [Ordinary hidden state is not rendered; accessed 2026-11-29.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [CardMedia native img attributes/ref contract, Container and parts.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/card.md)

## CardActionArea — CAA001

The public CardActionAreaProps accepts native button/anchor hidden. With hidden=true and no consumer display override, both branches remain rendered, can receive focus, and execute real pointer click callbacks. Equivalent bare hidden controls and a hidden parent suppress rendering. Reproduced independently in all three actual engines.

**Observed:** Both library nodes keep hidden=true but compute display:block, have one desktop952x48px rectangle, receive focus and real click events; the hidden anchor navigates. Bare native hidden button/anchor compute display:none with0rectangles and cannot focus. Hidden parent still suppresses its action.

[Independent report](../card-action-area/report.md) · [Original finding](../card-action-area/findings.json) · [Pre-test inventory](../card-action-area/initial-inventory.md)

![CardActionArea independently viewed native visibility control](../card-action-area/chromium/hidden-native-control.png)

**Additional independently viewed captures:**

- [hidden-native-control.png](../card-action-area/chromium/hidden-native-control.png)
- [hidden-v3.png](../card-action-area/firefox/followup/hidden-v3.png)
- [hidden-v3.png](../card-action-area/webkit/followup/hidden-v3.png)

**Raw observations and reproducible consumers:**

- [results.json](../card-action-area/chromium/results.json)
- [results.json](../card-action-area/firefox/results.json)
- [results.json](../card-action-area/webkit/results.json)
- [results.json](../card-action-area/chromium/followup/results.json)

**Public contract / primary references:**

- [HTML native hidden contract; read before UI, Living Standard updated2026-11-27. Public native-prop acceptance independently read in local card-action-area.types.ts and docs/components/card.md.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## Shape — SH-F01

Shape accepts native div props, but hidden={true} remains painted, occupies an 80×80 box and remains hit-testable in all three tested engines. Chromium also exposes the named hidden Shape in its actual accessibility tree. An equivalent bare hidden div is not rendered. Removing only the generated Shape class restores hiding.

**Observed:** Shape computes to grid, remains 80×80 and is visible/hit-testable. Bare hidden div computes to none with zero dimensions. Removing the generated class makes the hidden Shape display:none. Chromium CDP reports the hidden named Shape as ignored:false, role image.

[Independent report](../shape/report.md) · [Original finding](../shape/findings.json) · [Pre-test inventory](../shape/initial-inventory.md)

![Shape independently viewed native visibility control](../shape/images/hidden-native-control.png)

**Additional independently viewed captures:**

- [hidden-native-control.png](../shape/images/hidden-native-control.png)
- [chromium-no-preference-catalog.png](../shape/images/chromium-no-preference-catalog.png)
- [firefox-no-preference-catalog.png](../shape/images/firefox-no-preference-catalog.png)
- [webkit-no-preference-catalog.png](../shape/images/webkit-no-preference-catalog.png)

**Raw observations and reproducible consumers:**

- [supplement-v2.json](../shape/raw/supplement-v2.json)
- [chromium.json](../shape/raw/chromium.json)
- [firefox.json](../shape/raw/firefox.json)
- [webkit.json](../shape/raw/webkit.json)
- [ax-control.json](../shape/raw/ax-control.json)

**Public contract / primary references:**

- [HTML Living Standard, accessed 2026-11-28; ordinary hidden semantics.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public contract accepts native div props. Native hidden behavior is a derived interoperability expectation; the HTML standard permits author CSS overrides, but the consumer did not request a display override.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/shape.md)

## SearchBar — SB-001

SearchBarProps accepts ordinary div attributes, including hidden. With no consumer display override, hidden=true is forwarded but the compiled display:flex keeps the entire bar rendered. Its input can be edited by pointer and is the first real Tab stop; the equivalent hidden native div is not rendered. This can expose a query interface the application has explicitly hidden.

**Observed:** All3 engines compute display:flex on the hidden root with360×56px bounds. The equivalent hidden div computes display:none with zero bounds. Pointer typing changes the query and actual Tab focuses Hidden root query. The input remains exposed as a searchbox in the browser accessibility snapshot.

[Independent report](../search-bar/report.md) · [Original finding](../search-bar/findings.json) · [Pre-test inventory](../search-bar/initial-inventory.md)

![SearchBar independently viewed native visibility control](../search-bar/artifacts/chromium-hidden.png)

**Additional independently viewed captures:**

- [chromium-hidden.png](../search-bar/artifacts/chromium-hidden.png)
- [webkit-hidden-confirmed.png](../search-bar/artifacts/webkit-hidden-confirmed.png)

**Raw observations and reproducible consumers:**

- [audit-v1.json](../search-bar/artifacts/audit-v1.json)
- [followup-v1.json](../search-bar/artifacts/followup-v1.json)
- [final-controls-v1.json](../search-bar/artifacts/final-controls-v1.json)

**Public contract / primary references:**

- [Living Standard2026-11-27 accessed2026-11-29; the hidden state suppresses presentation, and author CSS must preserve it.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [SearchBarProps extends native div props; no hidden exclusion.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/search/search-bar/search-bar.types.ts)

## Skeleton — SK-F02

Skeleton accepts ordinary native span attributes, but hidden=true leaves its surface visible and occupying layout space. A bare hidden span with equal dimensions has no rendered box. Consumers using the native attribute to stop showing loading placeholders retain stale decoration and a 40px flow gap.

**Observed:** Skeleton has hidden=true, display:block and a visible 160x40px box in all three engines; the equal-sized bare span is display:none with zero client rectangles.

[Independent report](../skeleton/report.md) · [Original finding](../skeleton/findings.json) · [Pre-test inventory](../skeleton/initial-inventory.md)

![Skeleton independently viewed native visibility control](../skeleton/images/cross-browser-defect-contact.png)

**Additional independently viewed captures:**

- [cross-browser-defect-contact.png](../skeleton/images/cross-browser-defect-contact.png)

**Raw observations and reproducible consumers:**

- [investigation-v2.json](../skeleton/raw/investigation-v2.json)
- [harness-v2.tsx](../skeleton/harness-v2.tsx)
- [initial-inventory.md](../skeleton/initial-inventory.md)

**Public contract / primary references:**

- [Accessed local equivalent at audited HEAD; native span attributes supported.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/skeleton.md)
- [Public props inherit native span attributes including hidden.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/skeleton/skeleton.types.ts)
- [Actually accessed2026-11-28, Living Standard updated2026-11-27; hidden-state rendering and author-CSS display override caveat. Default component CSS supplies the override here, not deliberate consumer CSS.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## ButtonGroup — BG-QA-001

The accepted native div hidden prop is forwarded but the group display rule makes the group visible. A fresh Tab path reaches its child and the child can change selection. Equivalent bare hidden div content remains unrendered. Reproduced independently in all three engines and both visibility and actual interaction were examined.

**Observed:** Group hidden=true, computed display=inline-flex, one client rectangle; bare hidden div display=none with zero rectangles. Focus becomes hidden-child and aria-pressed changes false→true.

[Independent report](../button-group/report.md) · [Original finding](../button-group/findings.json) · [Pre-test inventory](../button-group/initial-inventory.md)

![ButtonGroup independently viewed native visibility control](../button-group/artifacts/chromium-native-hidden-form.png)

**Additional independently viewed captures:**

- [chromium-native-hidden-form.png](../button-group/artifacts/chromium-native-hidden-form.png)

**Raw observations and reproducible consumers:**

- [browser-results.json](../button-group/browser-results.json)
- [investigation-results.json](../button-group/investigation-results.json)

**Public contract / primary references:**

- [HTML hidden state; accessed2026-11-29.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Local checkout read at audited HEAD; remote permalink not separately fetched. Native div props/ref are supported.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/button-group.md)

## ButtonGroupButton — BGB-F001

A ButtonGroupButton with hidden={true} remains visibly rendered and appears in the accessibility tree. Actual Tab focuses it and an ordinary mouse click invokes its callback in all three engines. An equivalent native hidden button has no rendered rectangle. This corroborates the shared Button hidden-style mechanism and should be consolidated with that finding.

**Observed:** The product renders a 40px-high button with computed display:flex; Tab focuses product-hidden, center hit testing succeeds and the click callback runs. The bare hidden control is absent. Chromium, Firefox and WebKit agree.

[Independent report](../button-group-button/report.md) · [Original finding](../button-group-button/findings.json) · [Pre-test inventory](../button-group-button/initial-inventory.md)

![ButtonGroupButton independently viewed native visibility control](../button-group-button/artifacts/native-repro-chromium.png)

**Additional independently viewed captures:**

- [native-repro-chromium.png](../button-group-button/artifacts/native-repro-chromium.png)
- [native-repro-firefox.png](../button-group-button/artifacts/native-repro-firefox.png)
- [native-repro-webkit.png](../button-group-button/artifacts/native-repro-webkit.png)

**Raw observations and reproducible consumers:**

- [discrimination-results.json](../button-group-button/discrimination-results.json)
- [audit-results.json](../button-group-button/audit-results.json)
- [repro-v1.tsx](../button-group-button/repro-v1.tsx)

**Public contract / primary references:**

- [Official HTML Living Standard updated2026-11-27, accessed2026-11-29; ordinary hidden elements should not render.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public native Button props inherited by ButtonGroupButton; source read locally at exact audited HEAD.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/button-group/button-group.types.ts)

## SegmentedButton — SB-F01

The root accepts native div attributes, but compiled display:inline-grid overrides ordinary hidden presentation. An unstyled native hidden div disappears; the group still renders all choices, exposes its named radio tree and allows real selection. Reproduced in all three actual engines without consumer display overrides.

**Observed:** hidden is present but root display is inline-grid with approximately276×48px geometry and three visible controls; real Week activation changes aria-checked and fires onChange. Bare hidden div display=none, rect0×0 and no rendered button.

[Independent report](../segmented-button/report.md) · [Original finding](../segmented-button/findings.json) · [Pre-test inventory](../segmented-button/initial-inventory.md)

![SegmentedButton independently viewed native visibility control](../segmented-button/finding-hidden-stable-contact.png)

**Additional independently viewed captures:**

- [finding-hidden-stable-contact.png](../segmented-button/finding-hidden-stable-contact.png)

**Raw observations and reproducible consumers:**

- [investigation.json](../segmented-button/investigation.json)
- [settled-controls.json](../segmented-button/settled-controls.json)
- [harness-v3.tsx](../segmented-button/harness-v3.tsx)

**Public contract / primary references:**

- [Native div attributes/ref are public. Read at the exact local audited revision; separate remote availability was not used as an oracle.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/segmented-button.md)
- [Ordinary hidden intent and native comparator. HTML permits author CSS to override the UA implementation; this is the library native-attribute contract issue, not a UA standards violation.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## ButtonSegment — BS-001

ButtonSegment publicly accepts native button attributes, including hidden. With hidden={true}, its author display style overrides the UA hidden presentation: the option still occupies its grid cell, is drawn, receives pointer hits and arrow focus, remains in the accessible radio list, and can become selected. Equivalent bare hidden buttons have no box. This makes consumers unable to hide a segment through the accepted native API.

**Observed:** All three engines render the hidden segment with computed display:flex and a nonzero48px-tall box. Real pointer click selects it. Real ArrowRight focuses hidden-b and Enter changes aria-checked to true;the accessibility snapshot includes radio Hidden [checked]. The hidden attribute remains true. Bare control display:none/zero box.

[Independent report](../button-segment/report.md) · [Original finding](../button-segment/findings.json) · [Pre-test inventory](../button-segment/initial-inventory.md)

![ButtonSegment independently viewed native visibility control](../button-segment/images/hidden-contact.png)

**Additional independently viewed captures:**

- [hidden-contact.png](../button-segment/images/hidden-contact.png)

**Raw observations and reproducible consumers:**

- [chromium-hidden-minimal.json](../button-segment/raw/chromium-hidden-minimal.json)
- [firefox-hidden-minimal.json](../button-segment/raw/firefox-hidden-minimal.json)
- [webkit-hidden-minimal.json](../button-segment/raw/webkit-hidden-minimal.json)
- [hidden-keyboard.json](../button-segment/raw/hidden-keyboard.json)
- [controls-v2.tsx](../button-segment/controls-v2.tsx)
- [hidden-keyboard.mjs](../button-segment/hidden-keyboard.mjs)

**Public contract / primary references:**

- [Living HTML standard updated27November2026;hidden state indicates element not rendered. Accessed29November2026.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [HEAD7d51532: native button attributes/ref belong to ButtonSegment,with explicit exceptions that do not include hidden.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/segmented-button.md)
- [ButtonSegmentProps derives from native button props and accepts hidden;value/roles/form/type are customized or omitted.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/segmented-button/segmented-button.types.ts)

## Snackbar — SNACKBAR-004

Snackbar accepts native div props and forwards hidden to the root, but its authored display:flex overrides the native hidden presentation. A hidden open notification remains visible, exposed in the accessibility snapshot, focusable and actionable. The equivalent bare div with hidden is absent.

**Observed:** All three engines render the root despite hidden=""; bare hidden div is not visible. Notification and buttons appear in the accessibility snapshot; real click invokes the action callback.

[Independent report](../snackbar/report.md) · [Original finding](../snackbar/findings.json) · [Pre-test inventory](../snackbar/initial-inventory.md)

![Snackbar independently viewed native visibility control](../snackbar/native-hidden.png)

**Additional independently viewed captures:**

- [native-hidden.png](../snackbar/native-hidden.png)

**Raw observations and reproducible consumers:**

- [core-results.json](../snackbar/core-results.json)
- [investigation-results.json](../snackbar/investigation-results.json)

**Public contract / primary references:**

- [Snackbar extends native div props and does not omit hidden.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/snackbar/snackbar.types.ts)
- [Native div props/ref apply to the message container.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/snackbar.md)
- [Living Standard2026-11-27: hidden presentation and author responsibility not to cancel it through display styles.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## LoadingIndicator — LI-F01

The public component forwards native span props, but its compiled inline-grid display overrides the UA hidden style. hidden=true leaves the progressbar visibly painted, occupying48×48 layout space, and present in the browser accessibility snapshot. A bare hidden span in the same layout is display:none with no client rects. Unhide/re-hide does not suppress LoadingIndicator. This can leave completed or inactive loading status visible and announced.

**Observed:** All three engines report hidden=true plus display:grid,48×48 bounds; the shape remains visible and ariaSnapshot includes progressbar "Hidden component". The bare hidden span has display:none and0×0 bounds. Explicit style display:none does hide the indicator.

[Independent report](../loading-indicator/report.md) · [Original finding](../loading-indicator/findings.json) · [Pre-test inventory](../loading-indicator/initial-inventory.md)

![LoadingIndicator independently viewed native visibility control](../loading-indicator/chromium-isolated-boundaries.png)

**Additional independently viewed captures:**

- [chromium-isolated-boundaries.png](../loading-indicator/chromium-isolated-boundaries.png)
- [firefox-isolated-boundaries.png](../loading-indicator/firefox-isolated-boundaries.png)
- [webkit-isolated-boundaries.png](../loading-indicator/webkit-isolated-boundaries.png)

**Raw observations and reproducible consumers:**

- [isolation-results.json](../loading-indicator/isolation-results.json)
- [audit-results.json](../loading-indicator/audit-results.json)
- [repro-v1.tsx](../loading-indicator/repro-v1.tsx)

**Public contract / primary references:**

- [Public DOM attributes/events forward to root span; public types extend ComponentPropsWithRef<span>.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/loading-indicator.md#props)
- [A progressbar communicates ongoing application activity; stale hidden presentation miscommunicates state.](https://www.w3.org/TR/wai-aria-1.2/#progressbar)

## ProgressIndicator — PI-F01

The accepted native hidden prop is forwarded, but the component remains visibly rendered and takes layout space. The equivalent unstyled native span is display:none in all three engines. Applications cannot hide inactive progress with the ordinary native prop.

**Observed:** ProgressIndicator computes display: inline-block with a nonzero 910 × 4px rectangle in the 1000px viewport comparison zone. The native span computes display: none and 0 × 0. Reproduced in Chromium 156, Firefox 157 and WebKit 27.2.

[Independent report](../progress-indicator/report.md) · [Original finding](../progress-indicator/findings.json) · [Pre-test inventory](../progress-indicator/initial-inventory.md)

![ProgressIndicator independently viewed native visibility control](../progress-indicator/chromium-hidden-and-range.png)

**Additional independently viewed captures:**

- [chromium-hidden-and-range.png](../progress-indicator/chromium-hidden-and-range.png)

**Raw observations and reproducible consumers:**

- [complete-results.json](../progress-indicator/complete-results.json)
- [cross-browser-results.json](../progress-indicator/cross-browser-results.json)

**Public contract / primary references:**

- [Root span forwards native DOM props.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/progress-indicator.md)
- [Native hidden presentation semantics; actual bare-span control also executed.](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden)

## MenuRadioGroup — MRG-F01

The public native div prop hidden is accepted and forwarded, but the default group class sets display:flex and leaves the hidden group painted, accessible and operable. This can expose settings a consumer intentionally hides. Reproduced in all three engines, against an equivalent bare hidden div, and through actual keyboard, mouse and emulated-touch input.

**Observed:** All three engines retain hidden=true with computed display:flex and an approximately 209×90 CSS px group box. The named hidden group/item appears in the accessibility snapshot; End focuses secret and center hit testing reaches it. Actual emulated touch produces a trusted click with pointerType=touch. The bare hidden div is display:none and 0×0.

[Independent report](../menu-radio-group/report.md) · [Original finding](../menu-radio-group/findings.json) · [Pre-test inventory](../menu-radio-group/initial-inventory.md)

![MenuRadioGroup independently viewed native visibility control](../menu-radio-group/images/hidden-three-engines-contact.png)

**Additional independently viewed captures:**

- [hidden-three-engines-contact.png](../menu-radio-group/images/hidden-three-engines-contact.png)
- [chromium-touch-hidden.png](../menu-radio-group/images/chromium-touch-hidden.png)

**Raw observations and reproducible consumers:**

- [controls-v2.json](../menu-radio-group/controls-v2.json)
- [audit-v1.json](../menu-radio-group/audit-v1.json)
- [final-controls.json](../menu-radio-group/final-controls.json)
- [harness-v1.tsx](../menu-radio-group/harness-v1.tsx)

**Public contract / primary references:**

- [Living Standard updated27Nov2026, read29Nov2026; Hidden state and the author stylesheet responsibility to preserve it.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [MenuRadioGroup inherits native div props through MenuGroupProps.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/menu/menu.types.ts#L91)

## MenuGroup — MG-F01

The accepted native hidden prop is forwarded to the group div, but the component display:flex rule overrides the UA hiding rule. Both grouped and standard Menu layouts still show the group, expose it in the browser accessibility tree, focus its child command with Home, and invoke its command. An equivalent bare div hidden has display:none and zero geometry. Confirmed in all three engines; Chromium emulated touch also activates the hidden command.

**Observed:** The hidden group is display:flex with a240×140px rendered rectangle in grouped layout (232×132px in standard), is named Document actions in ariaSnapshot, receives child focus item-1, and logs one Alpha command action. Bare hidden div is display:none with0×0 geometry.

[Independent report](../menu-group/report.md) · [Original finding](../menu-group/findings.json) · [Pre-test inventory](../menu-group/initial-inventory.md)

![MenuGroup independently viewed native visibility control](../menu-group/artifacts/contact-hidden.png)

**Additional independently viewed captures:**

- [contact-hidden.png](../menu-group/artifacts/contact-hidden.png)
- [chromium-hidden.png](../menu-group/artifacts/chromium-hidden.png)

**Raw observations and reproducible consumers:**

- [audit.json](../menu-group/artifacts/audit.json)
- [followups.json](../menu-group/artifacts/followups.json)
- [validation.json](../menu-group/artifacts/validation.json)

**Public contract / primary references:**

- [Ordinary native hidden presentation semantics; public MenuGroupProps accepts native div attributes except role.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [MenuGroupProps extends native div props and ref.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/menu/menu.types.ts#L87)

## TabList — TABLIST-001

TabList accepts native div attributes, but hidden=true leaves its entire row rendered, exposed in the accessibility snapshot and interactive. Consumers using native hidden to remove a tab row retain visible choices and unexpected keyboard stops.

**Observed:** All three engines retain a 600×48px display:flex row with hidden=true. Keyboard entry focuses tab0, ArrowRight changes the selection, the third tab is hit-testable and clickable, and the named tablist remains in the accessibility snapshot. The bare hidden div has display:none and zero client rectangles. Showing TabList again works.

[Independent report](../tab-list/report.md) · [Original finding](../tab-list/findings.json) · [Pre-test inventory](../tab-list/initial-inventory.md)

![TabList independently viewed native visibility control](../tab-list/images/hidden-cross-browser-contact.png)

**Additional independently viewed captures:**

- [hidden-cross-browser-contact.png](../tab-list/images/hidden-cross-browser-contact.png)
- [chromium-hidden-native-comparison.png](../tab-list/images/chromium-hidden-native-comparison.png)

**Raw observations and reproducible consumers:**

- [controls-v2-results.json](../tab-list/raw/controls-v2-results.json)
- [audit-results.json](../tab-list/raw/audit-results.json)
- [controls-v2.tsx](../tab-list/controls-v2.tsx)

**Public contract / primary references:**

- [Hidden state suppresses ordinary rendering; living standard accessed2026-11-29.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [All parts accept native attributes and refs to their div/button elements.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/tabs.md)
- [TabListProps extends native div props; hidden is accepted.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/tabs/tabs.types.ts)

## Tab — TAB-F01

Tab accepts native button attributes, but hidden=true does not hide the choice. Its default display rule overrides the native hidden presentation. The Tab remains visible, occupies layout, appears in the accessibility tree, receives arrow-key focus and can be selected by actual mouse or Space input. A bare native button with hidden=true has display:none and no layout box. Reproduced independently in Chromium, Firefox and WebKit.

**Observed:** All3 engines: hidden attribute true, visible340x48px Tab, computed display:flex, hit-test succeeds, AX contains tab "Hidden Tab". Real mouse and ArrowLeft/Space select it; bare hidden native button display:none, rect0x0.

[Independent report](../tab/report.md) · [Original finding](../tab/findings.json) · [Pre-test inventory](../tab/initial-inventory.md)

![Tab independently viewed native visibility control](../tab/chromium-interop-inherited-disabled-press.png)

**Additional independently viewed captures:**

- [chromium-interop-inherited-disabled-press.png](../tab/chromium-interop-inherited-disabled-press.png)
- [chromium-interop-hidden-confirmation.png](../tab/chromium-interop-hidden-confirmation.png)

**Raw observations and reproducible consumers:**

- [chromium-interop-investigation.json](../tab/chromium-interop-investigation.json)
- [firefox-interop-investigation.json](../tab/firefox-interop-investigation.json)
- [webkit-interop-investigation.json](../tab/webkit-interop-investigation.json)
- [chromium-extra-geometry.json](../tab/chromium-extra-geometry.json)
- [firefox-extra-geometry.json](../tab/firefox-extra-geometry.json)
- [webkit-extra-geometry.json](../tab/webkit-extra-geometry.json)
- [harness-v3.tsx](../tab/harness-v3.tsx)

**Public contract / primary references:**

- [All parts accept native attributes; Tab always renders a type=button.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/tabs.md)
- [Ordinary hidden state is intended not to render; evaluated against an equivalent native control, without consumer CSS overrides.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## Chip — CH-QA-001

Chip accepts native div attributes, but both interactive and passive hidden roots retain display:flex and 32px layout height without any consumer display override. The interactive hidden chip remains in the accessibility tree and is reached by actual Tab, mouse and Space in Chromium, Firefox and WebKit. An equivalent hidden native div remains absent.

**Observed:** Both Chip roots render at 32px height. Hidden chip has AX button name, is the next Tab target, and fires the handler on real mouse/Space; native hidden div renders no box.

[Independent report](../chip/report.md) · [Original finding](../chip/findings.json) · [Pre-test inventory](../chip/initial-inventory.md)

![Chip independently viewed native visibility control](../chip/images/firefox-hidden-proof-v2.png)

**Additional independently viewed captures:**

- [firefox-hidden-proof-v2.png](../chip/images/firefox-hidden-proof-v2.png)
- [chromium-overview.png](../chip/images/chromium-overview.png)

**Raw observations and reproducible consumers:**

- [investigation-v2-results.json](../chip/raw/investigation-v2-results.json)
- [final-support-v2-results.json](../chip/raw/final-support-v2-results.json)
- [chromium-initial-ax.json](../chip/raw/chromium-initial-ax.json)

**Public contract / primary references:**

- [Living Standard last updated27 November2026, accessed29 November2026. Authors must preserve expected hidden styling even though author CSS can override UA rules.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Public native div-attribute contract read locally at audit HEAD; remote page availability is not asserted.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/chip.md)

## ChipSet — CS-F01

The accepted native div hidden prop reaches the toolbar, but the default extracted display:flex rule overrides the browser hidden presentation. With no consumer display override, the set and its action remain rendered, exposed in the accessibility tree and focusable. The equivalent bare hidden div is absent from layout.

**Observed:** All three engines render the hidden toolbar with display:flex and height48px; the native control is display:none. The Hidden action is exposed as a button and receives focus from a real click.

[Independent report](../chip-set/report.md) · [Original finding](../chip-set/findings.json) · [Pre-test inventory](../chip-set/initial-inventory.md)

![ChipSet independently viewed native visibility control](../chip-set/artifacts/chromium-hidden.png)

**Additional independently viewed captures:**

- [chromium-hidden.png](../chip-set/artifacts/chromium-hidden.png)

**Raw observations and reproducible consumers:**

- [results-v1.json](../chip-set/results-v1.json)
- [results-v2.json](../chip-set/results-v2.json)
- [harness-v2.tsx](../chip-set/harness-v2.tsx)

**Public contract / primary references:**

- [Native div public attributes and ChipSet grouping contract at audited HEAD.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/chip.md)
- [Living Standard updated2026-11-27; authors must avoid canceling hidden presentation through component CSS.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)

## ToolbarOverflow — TO-F01

ToolbarOverflow accepts native div props but its extracted display:flex overrides the browser hidden presentation. Hidden content remains rendered in all three engines, can be clicked, and is also reached by ordinary Tab in Chromium and Firefox.

**Observed:** The component remains a visible250x48 flex region and Pin invokes its handler in Chromium, Firefox and WebKit. Chromium/Firefox Tab enters the hidden Pin. Bare hidden div has display:none and zero rectangles. WebKit skips the hidden controls on Tab but still invokes their pointer action.

[Independent report](../toolbar-overflow/report.md) · [Original finding](../toolbar-overflow/findings.json) · [Pre-test inventory](../toolbar-overflow/initial-inventory.md)

![ToolbarOverflow independently viewed native visibility control](../toolbar-overflow/chromium-hidden.png)

**Additional independently viewed captures:**

- [chromium-hidden.png](../toolbar-overflow/chromium-hidden.png)

**Raw observations and reproducible consumers:**

- [cross-browser-results.json](../toolbar-overflow/cross-browser-results.json)
- [hidden-keyboard-results.json](../toolbar-overflow/hidden-keyboard-results.json)
- [harness-v2.tsx](../toolbar-overflow/harness-v2.tsx)

**Public contract / primary references:**

- [HTML Living Standard; actual browser/web access; authors must preserve hidden presentation when specifying display.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [Read locally at audited revision: ToolbarOverflowProps accepts native div props.](https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/toolbar/toolbar.types.ts)

## DateField — independently recorded composition corroboration

&lt;DateField hidden label="Hidden date" /> (inherited native input attribute; this evidence concerns the actual textbox, not root-widget visibility)

**Observed:** hidden=true textbox remains display:block236x56, renders and receives pointer and actual Tab focus; equivalent native hidden input is display:none0x0 and cannot receive focus. Tab from legend-native enters hidden-date.

**Review scope:** Chromium-only additional DateField textbox control. Accepted hidden is a native INPUT attribute; the claim is the rendered/focusable textbox, not disappearance of its surrounding wrapper or label. The same TextField display rule is independently evidenced; exact DateField Firefox/WebKit hidden controls were not executed. This is routed composition evidence without another raw finding.

This is explicitly routed integration evidence, not an invented additional raw finding.

[Independent report](../date-field/report.md) · [Pre-test inventory](../date-field/initial-inventory.md)

![DateField independently viewed native visibility control](../date-field/native-hidden-rendered.png)

- [shared-presentation-controls.json](../date-field/shared-presentation-controls.json)
- [amendment-verification.json](../date-field/amendment-verification.json)
- [hidden-tab-control.json](../date-field/hidden-tab-control.json)
