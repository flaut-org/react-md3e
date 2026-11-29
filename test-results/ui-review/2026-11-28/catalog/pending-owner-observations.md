# Deferred owner checks — relay only AFTER their initial discovery is saved

## CalendarDay

Calendar root reviewer observed an immediate post-selection image in
`calendar/chromium-v3-nested-overlay.png`: new day25 has selected white text before its background
is visible, while old day18 circle persists. This is an observation, NOT a confirmed defect.
Inspect actual timing/native frames, source-supported allowed state transitions and coupled text/
container contrast before judging; do not invent a universal transient contrast threshold.
Calendar root report/raw `audit-v3-results.json` provide context. Record exposure timing.

## MenuItem / shared MenuItemContent

Menu root reviewer found unfiltered axe4.14 label-content-name-mismatch with supportingText and a
trailing shortcut. Public docs promise primary-only name, supporting description. Distinguish the
actual visible label from descriptive/shortcut content using official guidance and AX structure;
public implementation docs alone cannot establish a normative exception. Root is investigating and
will retain evidence in menu/report.md. Route the same shared mechanism across item variants only
when evidenced; do not create per-item duplicate Issues or assert a root Menu violation prematurely.

## FabMenuItem

FabMenu root confirmed Firefox/WebKit intrinsic item widths jump0→intrinsic when interpolate-size
is unsupported. This is documented support scope, recorded as low proposal FM-P01, consolidated with
ExtendedFab EF-F02 into shared intrinsic-size motion fallback research. Preserve component-specific
owner checks but reuse one architecture issue if same mechanism; do not claim a guaranteed-browser
regression. FabMenu entry-position drift/clipping is separate root/positioner behavior.

## Shared overlay focus guards

Dialog DLG-F03 + Tooltip TT-F02, with additional native integration observations in ExtendedFab and
Calendar, reproduce intentionally exposed Base UI1.9 WebKit guards. No actual VoiceOver tested.
The canonical group is upstream-webkit-focus-guards. Add only actually evidenced owner contexts;
avoid a confirmed AT defect claim or rule suppression. Calendar-only axe is clean; its nested
Dialog/Popover guard observation belongs to overlays, not Calendar.

## Popover — Shape integration handoff (relay only after Popover initial discovery)

Shape auditor observed WebKit nested Dialog/Popover smoke: after two Escapes focus is nested-trigger,
where Chromium/Firefox return open-dialog. Attribution unresolved (native macOS pointer-focus policy,
entry/exit settlement, input order and actual nested composition require controls). Shape owns only
its integration smoke; consult shape/report.md and raw retained diagnostics once final. Dialog's
independent accepted-close controls previously passed all three engines; neither that result nor
this observation alone settles this particular nested route. No confirmed Popover issue assigned.

## List — Avatar dark integration handoff (relay only after List initial discovery)

Avatar auditor observed dark ThemeProvider around a default List: apparent light list surface with
pale text, while Avatar colors remain correct. Evidence avatar/images/chromium-dark.png and the
owned Avatar harness (final report supplies paths). Attribution UNCONFIRMED: inspect caller-owned
backgrounds and whether List intentionally remains transparent before assigning a theme defect.
Do not use the visual observation as the initial correctness oracle. Avatar did not independently
audit List; no separate finding assigned yet.

Avatar followup context for List: exact consumer avatar/harness-v1.tsx; #scheme toggles surrounding
ThemeProvider light→dark. main background uses var(--md-sys-color-surface); enlarged wrapper renders
<List><ListItem leading={<Avatar/>} leadingKind="avatar" ... /></List>. Auditor reports no explicit
background on List/ListItem. Own colors/lifecycle unaffected; retain as unconfirmed until List
owner checks public background ownership and actual computed colors in a minimal control.

## Popover / overlays — Badge WebKit ResizeObserver handoff (after owner's initial discovery)

Badge-only attribution was excluded by bounded controls:3 resize/toggle cycles each bare, Badge-only
built-subpath and integrated shared-recorder produced zero errors.3 nested Dialog→Popover cycles
reproduced one "ResizeObserver loop completed with undelivered notifications" at overlay2-open.
See badge/final-controls.json (actual report may nest file under raw; verify final path) for phase/
timestamps/errors and badge/report.md. No Badge performance defect assigned. Similar text exists in
Tooltip TT-F04 but common cause is NOT established by matching text; independently discriminate
actual source/observer and user impact before broadening or merging any investigation.

List lead update (owner initial discovery saved before relay): own settled minimal dark Avatar/List
composition passes with correct unselected rgb(15,13,18) and selected rgb(62,56,76), source image
list/images/chromium-theme-avatar-dark.png, raw/theme-comparison.json. Parent requested bounded
ORIGINAL avatar/harness-v1 comparison of actual ancestor/style/theme props and immediate-vs-settled
color poses. Caller background/custom theme, fixture state and coupled color timing are competing
explanations, not established causes. Await owner disposition; a settled control alone does not
explain or invalidate the original observation.

## ListItem — post-discovery List theme timing handoff (AFTER ListItem initial inventory)

List owner explained original Avatar dark observation: original-avatar-static and own static/
selectable controls update foreground to dark-theme pale immediately while ListItem backing animates
light→dark for~150ms. Early pale text/light background and intermediate rgb187,183,189 occur;
settled rgb15,13,18 is correct. Reduced motion switches both directly. raw/list/raw/theme-probe.json
(actual path is list/raw/theme-probe.json) plus list/images immediate/settled/native crops retain it.
Initial List LST-13 was appended as OPEN HYPOTHESIS before the probe, not fitted as a confirmed bug.
This is NOT a persistent theme or Avatar defect. Source/usability policy about stable text versus
legitimate whole-theme fades remains UNVERIFIED. Dedicated ListItem auditor must derive own initial
visual/motion/theming invariants first, then inspect sources/counterexamples/actual intermediate paint.
Do not automatically merge with CalendarDay selected-fill defect; trigger/intent and fix scope differ.

## Radio / ListItem — reduced SelectionIndicator handoff (AFTER each initial discovery)

List owner found one150ms native radio-indicator ::after opacity0→1 transition still running under
prefers-reduced-motion:reduce while ListItem row transitions/ripple stop. List LST-10 initial contract
and docs promise finite transitions disabled. Source explanation: generic reduced ::after selector
loses specificity to [data-indicator='radio']::after. Await list/findings.json final exact evidence.
Treat only List usage as established until each own public owner independently tests any shared
indicator branch. No general rule that every reduced-motion opacity fade is illegal is implied;
check the specific public/documented contract and legitimate exceptions. Root will consolidate
exact shared stylesheet mechanism if separately corroborated.

## Avatar — ListItem enlarged initials handoff (new followup for ORIGINAL Avatar owner)

ListItem's own independent early matrix saw AB fallback Avatar text clipped with root-font200%:
list-item/images/chromium-static-font200.png versus chromium-static-desktop.png. It did NOT assign
an Avatar defect or expand into an Avatar audit. Verify root vs inherited-wrapper enlargement and
actual computed Avatar font, caller/ListItem slot sizing, standalone same-size Avatar/bare controls,
and the graphic/initials contract (text-resize exceptions/legitimate fixed-size illustrations) before
classification. Prior Avatar200% wrapper might not have changed rem glyph size; that is a hypothesis,
not an established test fault. Resolve with original Avatar auditor when a slot is available; preserve
exposure/amendment chronology and source-supported legibility rationale. Do not manufacture a
parity issue if only unrelated cross-platform raster differences remain.

## Dialog — optional description prop integration (original owner source closure)

DialogContentText independently distinguishes omitted aria-describedby (auto-connected paragraph ID),
explicit string (caller alternate ID), and explicit undefined (attribute absent). This is not a
confirmed DCT defect; intentional native-prop override vs accidental optional-spread semantics is
unresolved. See dialog-content-text/raw/controls.json and report.md. All3 original-controls and
Chromium/WebKit targeted modes retained; BaseUI Popup merges caller props over generated attrs.
Use source/public-contract evidence, not an assumption that undefined must mean omission. A short
documentation clarification/investigation may be actionable if policy remains unspecified; do not
assert a universal missing accessible description or change own criteria after observing without
amendment. Existing DCT expected description works in normal Storybook/Next consumers.

## Slider — bounded original-owner text-only enlargement closure

Slider final summary explicitly leaves actual browser text-only200% enlargement UNVERIFIED;
CSS zoom200% was only a layout control. After existing source closures, use the SAME Slider auditor
for a small root/inherited-font enlargement comparison with actual computed caption/pill/input font
sizes and equivalent native controls. Preserve exposure/new criteria chronology; no whole matrix
repeat. Existing caption/indicator policy is a low proposal, not a proven failure, and supported
native hidden root already passes. This is feasible coverage closure, not permission to infer a
new bug from zoom differences or rewrite initial tolerances.

## RadioGroup — native reset and readOnly entry integration (AFTER own initial inventory)

Radio owner independently reports all3-engine actual uncontrolled form reset: hidden native inputs
restore defaulta but visible Radiob remains aria-checked=true at350ms; FormData submitsa while UI
showsb, bare native reset control passes. Source repair boundary belongs to Group model but is not
assumed. Also readonly-arrow→Tab→ShiftTab reenters unselected readOnlyro whileb is checked; own
documented selected-item-entry policy is oracle. Await radio/findings.json/report for exact IDs and
paths. Relay only after RadioGroup independent initial is saved, then bounded independent controls
and dedupe into one issue per confirmed mechanism; don't merge with List's different pointer-first
stale-entry mechanism merely because both involve roving focus.

## MenuGroup — live token anatomy/version reconciliation (AFTER own initial discovery)

During Menu original-owner source closure, expanded current official Menus–Common token table
shows group padding2dp; public Menu docs and retained grouped surfaces use4px. Exact token
path/source URL and image/access facts will be in menu/source-access-control.json/report. Living
page has no immutable publication revision; HTTP Last-Modified1980 is a server placeholder, not
credible design version. Do not infer a numerical defect from differing labels or waive mismatch
as adaptation without examining equivalent anatomy (per-side vs total/row vs container), pinned
source and documented4px policy. MenuGroup independent owner still must derive initial invariants
first, then inspect this lead and classify confirmed deviation, justified web adaptation, proposal
or unresolved investigation. No duplicate Menu-root padding Issue yet.

MenuGroup exact source followup detail (Menu owner): official path Menus → Specs → Menus–Common
→ Layout → Default → Menu group padding=2dp, https://m3.material.io/components/menus/specs.
Retained menu/edge-checks.json case layout='grouped' records geometry.groups[].padding='4px'; public
docs also4px. Preserve numeric/adaptation uncertainty until own MenuGroup anatomy/version controls.

## MenuCheckboxItem / MenuRadioItem — after own discovery only
MenuItem independent owner observed a narrow180px popup with leading icon and Ctrl+Shift+Alt+N shortcut collapsing primary/supporting width to0 and row≈2228px; default-width and ordinary-shortcut discriminating controls pending. Same at280px with200% theme text. Do not assume a normative universal fit or shared defect; own API/overflow/allocation contract and actual scenarios required. Keep guards parent-owned and full-label AX rule attribution separate. Await MenuItem final finding/disposition for exact IDs and evidence.

## Tabs / navigation — relay only after each owner initial discovery
Independent SideSheet SS-F4 confirms inherited ancestor HTMLdir change while mounted remains stale on next open (static initialRTL and explicitdir pass), all3 nativeRTL comparator. Source useInheritedDirection has mount-only effect; this is a lead about one shared hook, not evidence that Tabs/navigation use it or fail. If an assigned owner public contract supports inherited direction, include one bounded live inheritedltr→rtl update versus explicit/static nativecontrol; reject inapplicable APIs with rationale. Only actual owners/paths are added to inherited-direction-stale group.

## TabPanel — AFTER owninitialdiscovery
TabList integration consumer nativeid props onTab/TabPanel: selectedTab aria-controls generatedbase-ui id missingwhileactualPanel consumerid main-panel-0. Unfilteredaxe aria-valid-attr-value. Generated-ID control pending; TabowneralreadyinitialcompleteandreceivedboundedcustomTab/customPanel/omittedcontrols; Tabsrootownerinformedavoidduplicatechildaudit. NoTabListownfinding, directTabPanelownershipneedssourcediscriminationbeforeconfirmedIDREFdefect. Note inactiveunmountedpanelreferencesdifferfromthisactive-panelcase.
