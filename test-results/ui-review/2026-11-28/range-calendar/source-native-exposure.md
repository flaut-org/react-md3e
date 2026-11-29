# RangeCalendar focused source/native closure — pre-check addendum

Saved mechanically by `closure-source-probe.mjs`/filesystem metadata; original `initial-inventory.md`
and completed audit remain unchanged. Head remains7d51532e4ab8785c9ccca063079a47de7272f435.

Exposure before this closure: parent reports that exact MD3 pages need an actual-JavaScript browser
read, not the earlier web-tool shell. Prior RangeCalendar source review therefore has an access gap,
not proof that MD3 DatePicker sources are unavailable. Parent also reports Calendar CAL-F05: nominal
360px week-number mode can compress effective date targets. Those are disclosed leads, not blind
discoveries or independent proof for RangeCalendar. Existing own uk-weeks geometry recorded its target
boxes but was not previously judged against the nominal48px contract.

Sources/contracts consulted before new component checks: original RangeCalendar inventory, public
RangeCalendarProps extends native div props, CalendarCommonProps displayWeekNumber, calendar.md ordinary
360px/12px padding/48px day targets/40px circles, current root/styles modules only for scope.

Accepted leads and predeclared criteria:

- **RC-NATIVE01 / integration+layout+state:** a normally hidden RangeCalendar root (`hidden=true`)
  under library defaults, with no consumer display override or widget-controlled keepMounted contract,
  should have no rendered hit/focus/accessibility subtree just like an equivalent bare div hidden root.
  Compare visible/hidden bare and library roots on a fresh fixture, actual display/client rects, default
  Tab route and `elementFromPoint`; no pass from attribute presence alone. 0.5px geometry tolerance;
  semantic outcome exact. Explicit accepted native attribute plus derived ordinary HTML meaning.
  Legitimate counterexample: a deliberate caller CSS display override or documented stateful visibility
  ownership could override hidden; neither is used here. No new form semantics imposed on a div.
- **RC-NATIVE02 / public API scope:** RangeCalendar has no action-root `component`/`render` prop;
  children are intentionally omitted. An arbitrary function rendering a div as the root is NOT
  APPLICABLE. Do not add casts or spread unknown attributes to invent this API. CalendarDay's day slot
  is a different already-audited contract, not a RangeCalendar action-root polymorphism promise.
- **RC-G03 / geometry+interaction+accessibility:** at nominal ordinary360px panel width, default
  typography, no width/style/target-size override, enabling supported displayWeekNumber must retain
  the public48px date-target contract. Numeric bound48×48 (±0.5px DOMRect uncertainty) protects a fixed
  date rather than just its circle paint; adding a metadata week column is not a documented exemption.
  Official DatePicker Accessibility touch-target guidance will be consulted before this affected run.
  Compare weekNumbers off/on in the same360px one-panel RangeCalendar fixture. Record actual panel,
  column/button/pseudo rectangles and hit ownership. Center±23px lies strictly inside a48px-wide target;
  mouse click there should select the intended enabled day, not a neighboring date. Choose a mid-row
  day with enabled neighbors and test each offset on a fresh empty range to avoid drag/endpoint
  ambiguity. Do not infer touch conformance or a shared defect from a small caller-authored parent.
  Legitimate counterexamples: caller explicitly narrows/overrides target sizes, disabled/outside dates,
  and overlap with another intentional overlay; excluded here. The40px circle is allowed but is not
  an extra hit boundary. Inspect actual pseudo geometry and activation to distinguish a smaller
  visual box from an effective target expanded outside it.
- **RC-NATIVE03 / integration+interaction:** follow-up lead disclosed before these checks: CalendarDay
  owner's supported Calendar composition reportedly leaves `slotProps.day.hidden` visible. RangeCalendar
  independently accepts `CalendarSlotProps.day`, whose native button props include hidden; test this
  supported route directly rather than infer the outcome. Set hidden=true only for2024-02-14 via the
  proper public slotProps.day callback and compare an equivalent bare hidden button (typebutton).
  Under defaults/no caller display override the hidden day must have no rendered hit/focus/activation;
  a neighboring normal day must still work. Record hidden attr, client rects, actual hit ownership,
  coordinate-click change log and native Tab/roving focus where meaningful. CSS visible-date target
  metrics do not by themselves decide hidden semantics. CalendarDay's active/disabled/slot forwarding
  beyond this RangeCalendar context is outside scope; no arbitrary polymorphic action root/casts.

Bounded plan: actual official DatePicker Specs/Guidelines/Accessibility links and article-ready reads;
source reconciliation saved before affected checks; then visible/hidden and nominal week-number
target/hit/activation controls in installed Chromium/Firefox/WebKit only. No broad matrix or old
regression reruns. Save versioned fresh consumer module; view useful official excerpt crops and
new component evidence. Any unexpectedly missing semantics or target size must be reproduced against
the bare/off controls; uncertain cases stay UNVERIFIED. No product fixes/baseline updates/Issues.
