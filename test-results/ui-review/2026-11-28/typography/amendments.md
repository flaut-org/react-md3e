# TYP-I1 append-only amendments / anomalies

2026-11-28T21:15:30Z, discovered after first UI run. Initial inventory and raw-results.json retained.

## TYP-A1 / TYP-06 oracle correction

Initial checks expected a ThemeProvider without theme nested inside the custom CSS scope to retain
custom metrics/colors. Actual: nested node had default 16/24 Roboto and default dark onSurface.
Competing explanations: typography inheritance defect, nested-scope reset contract, fixture mistake.
Independent public source docs/theming.md lines 40–43 explicitly says nested providers reset theme;
without theme the compiled default is used. Correction: assert default nested metrics/colors, and add
an explicitly reapplied `.audit-custom` nested scope to verify custom typography with dark colors.
This changes only an incorrect oracle, not product/tests/thresholds. Retain six initial failures,
rerun TYP-06 in all three engines. Named primary and all other independent metrics were already correct.

## TYP-A2 / TYP-12 fixture landmark

Axe found only `region` on #outside-provider. It was deliberately outside the provider and also
outside main/any landmark in harness-v1. Plain native p in the same location is subject to the same
landmark requirement; Typography must not automatically invent a landmark. Wrap that sample in a
named aside in unique harness-v2. Preserve initial axe findings; rerun whole fixture scan all engines.

## TYP-A3 / TYP-08 WebKit native Tab-policy control

WebKit Tab from input ended on BODY, whereas initial oracle allowed the next anchor or button.
The initial inventory already allowed native browser Tab policy. Need discriminating plain native
input/anchor/button chain and full active-element logs. Do not claim a Typography focus defect from
this assertion alone. Keyboard Enter/Space and direct-focus activation already forwarded correctly.

## TYP-A4 / TYP-12 WebKit forced-color support

WebKit computed forcedColorAdjust was absent, and colors remained ordinary dark/light rather than
Chromium/Firefox UA palette. Need CSS.supports, matchMedia and plain native reference. If unsupported,
report WebKit forced-colors emulation UNVERIFIED, not an authored Typography failure or PASS.

## TYP-13 / integration / hidden prop native control (new invariant)

Exposure after saved discovery: parent relayed another component review's native hidden-property lead.
No Typography behavior was disclosed. Add bounded own-prop check before observing that case.
Source: Typography native props public contract; WHATWG HTML hidden attribute accessed 2026-11-28.
Precondition: default Typography hidden=true, p variant hidden=true, and plain native span/p controls;
no consumer display override. Expected: hidden content has no layout rect/hit region/AX text. No need
to change display normally. Exception: hidden=until-found is a separate browser feature, not included.
Verify actual rect/computed display, AX snapshot/getByText accessibility query, point hit test and
native control in Chromium/Firefox/WebKit. Exact state/outcome, 0.5px geometry tolerance unchanged.
User impact protected: application-hidden text must remain unavailable. Checklist Functional,
Accessibility, Layout stability, Integration. Report observed behavior independently; no cross-component
inference. Preserve normal public-prop breadth beyond this external lead.

## Additional bounded coverage before rerun

All named ColorRole selectors in light/dark against generated theme values, LTR physical/logical
alignment, noWrap inline-block, zero-margin host comparison, and react-server root/subpath render.
These refine verification of existing TYP-02/04/05/06/07/11 criteria, not criteria changes.


## Source-access correction 2026-11-28T23:40:37.907Z

Exact official MD3 Typography articles now confirmed HTTP200/article-ready in real Chromium. Original
web shell was extractor-only. See source-access-control.json and appended report section. TYP-H14
hypothesis saved 2026-11-28T23:37:50.847Z; first bounded new component UI 2026-11-28T23:37:54.409Z.
Only Thai/Hindi native-host legibility control added; no auto-adaptation requirement and no finding delta.
Initial inventory unchanged; original library evidence reused; source reference copies marked local-only.
